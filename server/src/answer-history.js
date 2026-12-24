const { neon } = require('@neondatabase/serverless');
const { absent } = require('./absent.json');

const MAX_ACTIVE_MS = 86_400_000;

/**
QUIZ-1244. The time that the browser says a question was on the screen, or null
when it says nothing that can be true.
*/
function activeMsOf(value) {
    // Number('') is 0, and an empty value is no time.
    const time = Math.trunc(Number(value === '' ? NaN : value ?? NaN));
    return time >= 0 && time <= MAX_ACTIVE_MS ? time : absent;
}

/**
Every answer a player gave, oldest first. QUIZ-1170. ADR 0005 says why it
exists beside `answered-questions.js`.

Unlike the other stores, this one does not fall back to memory. A read or a
write that fails throws, and each caller decides: a quiz goes on, and practice
tells the player to try again. A copy in one process would answer a later
question with half a history and look right.
*/
class InMemoryAnswerHistory {
    #events = [];
    #displays = [];

    /**
    Adds one answer. A second answer to the same question of the same sitting
    adds nothing. Answers the row that is kept.
    */
    async record(playerId, event) {
        const kept = this.#events.find(row => row.playerId === playerId && row.sessionId === event.sessionId && row.questionKey === event.questionKey);
        if (kept) {return kept.event;}
        const stamped = { answeredAt: new Date().toISOString(), ...event };
        this.#events.push({ playerId, sessionId: event.sessionId, questionKey: event.questionKey, event: stamped });
        return stamped;
    }

    /**
    QUIZ-1244. Remembers that the player saw a question, once for each sitting.
    */
    async display(playerId, { sessionId, questionerType, questionKey }) {
        const isKnown = this.#displays.some(row => row.playerId === playerId && row.sessionId === sessionId && row.questionKey === questionKey);
        if (!isKnown) {this.#displays.push({ playerId, sessionId, questionerType, questionKey });}
    }

    /**
    The questions the player saw and did not answer. The one that is on the
    screen now is one of them until the player answers it.
    */
    async abandonedFor(playerId) {
        const isAnswered = display => this.#events.some(row => row.playerId === playerId && row.sessionId === display.sessionId && row.questionKey === display.questionKey);
        const open = this.#displays.filter(row => row.playerId === playerId && !isAnswered(row));
        return open.map(({ sessionId, questionerType, questionKey }) => ({ sessionId, questionerType, questionKey }));
    }

    /**
    QUIZ-1245. Each answer and each display of all players, for the metrics of the
    questions. No route reads it, because it names the players.
    */
    async everyone() {
        return {
            answers: this.#events.map(row => ({ ...row.event, playerId: row.playerId })),
            displays: this.#displays.map(row => ({ ...row }))
        };
    }

    /**
    QUIZ-1249. How often each question was shown, by its key. An answer from
    before the displays were kept is a display too.
    */
    async displayCounts() {
        const sittings = new Map([...this.#displays, ...this.#events].map(row => [JSON.stringify([row.playerId, row.sessionId, row.questionKey]), row.questionKey]));
        const counts = {};
        for (const key of sittings.values()) {counts[key] = (counts[key] ?? 0) + 1;}
        return counts;
    }

    async eventsFor(playerId) {
        const own = this.#events.filter(row => row.playerId === playerId).map(row => row.event);
        return own.toSorted((first, second) => Date.parse(first.answeredAt) - Date.parse(second.answeredAt));
    }

    async forget(playerId) {
        this.#events = this.#events.filter(row => row.playerId !== playerId);
        this.#displays = this.#displays.filter(row => row.playerId !== playerId);
    }

    /**
    Moves the answers of a browser onto an account. Where both hold the same
    question of the same sitting, the account keeps its own.
    */
    async reassign(fromPlayerId, toPlayerId) {
        const moving = this.#events.filter(row => row.playerId === fromPlayerId);
        this.#events = this.#events.filter(row => row.playerId !== fromPlayerId);
        for (const row of moving) {await this.record(toPlayerId, row.event);}
        const shown = this.#displays.filter(row => row.playerId === fromPlayerId);
        this.#displays = this.#displays.filter(row => row.playerId !== fromPlayerId);
        for (const row of shown) {await this.display(toPlayerId, row);}
    }
}

const COLUMNS = `session_id, questioner_type, question_key, claim_id, topic, question_text, setup,
    chosen_answer, correct_answer, is_correct, source, answered_at, answer_order, active_ms`;

const eventOf = row => ({
    sessionId: row.session_id,
    questionerType: row.questioner_type,
    questionKey: row.question_key,
    claimId: row.claim_id,
    topic: row.topic,
    questionText: row.question_text,
    setup: row.setup,
    chosenAnswer: row.chosen_answer,
    correctAnswer: row.correct_answer,
    isCorrect: row.is_correct,
    source: row.source,
    answeredAt: new Date(row.answered_at).toISOString(),
    answerOrder: row.answer_order,
    activeMs: row.active_ms
});

class PostgresAnswerHistory {
    #sql;

    constructor({ connectionString, sql } = {}) {
        this.#sql = sql ?? neon(connectionString ?? process.env.DATABASE_URL);
    }

    async record(playerId, event) {
        const values = [
            playerId, event.sessionId, event.questionerType, event.questionKey, event.claimId, event.topic, event.questionText,
            event.setup, event.chosenAnswer, event.correctAnswer, event.isCorrect, event.source,
            event.answerOrder ?? absent, event.activeMs ?? absent
        ];
        const added = await this.#sql.query(
            `INSERT INTO answer_event (player_id, session_id, questioner_type, question_key, claim_id, topic, question_text,
                setup, chosen_answer, correct_answer, is_correct, source, answer_order, active_ms)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
             ON CONFLICT DO NOTHING RETURNING ${COLUMNS}`,
            values
        );
        if (added.length > 0) {return eventOf(added[0]);}
        const kept = await this.#sql.query(
            `SELECT ${COLUMNS} FROM answer_event WHERE player_id = $1 AND session_id = $2 AND question_key = $3`,
            [playerId, event.sessionId, event.questionKey]
        );
        return eventOf(kept[0]);
    }

    async display(playerId, { sessionId, questionerType, questionKey }) {
        await this.#sql.query(
            `INSERT INTO question_display (player_id, session_id, questioner_type, question_key)
             VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING`,
            [playerId, sessionId, questionerType, questionKey]
        );
    }

    async abandonedFor(playerId) {
        const rows = await this.#sql.query(
            `SELECT shown.session_id, shown.questioner_type, shown.question_key FROM question_display shown
             WHERE shown.player_id = $1 AND NOT EXISTS (
                 SELECT 1 FROM answer_event answered
                 WHERE answered.player_id = shown.player_id AND answered.session_id = shown.session_id AND answered.question_key = shown.question_key
             )
             ORDER BY shown.displayed_at`,
            [playerId]
        );
        return rows.map(row => ({ sessionId: row.session_id, questionerType: row.questioner_type, questionKey: row.question_key }));
    }

    // ponytail: reads both tables whole. Read by quiz when that is too large for one reply.
    async everyone() {
        const [answers, displays] = await Promise.all([
            this.#sql.query(`SELECT player_id, ${COLUMNS} FROM answer_event ORDER BY answered_at, id`),
            this.#sql.query('SELECT player_id, session_id, questioner_type, question_key FROM question_display')
        ]);
        return {
            answers: answers.map(row => ({ ...eventOf(row), playerId: row.player_id })),
            displays: displays.map(row => ({ playerId: row.player_id, sessionId: row.session_id, questionerType: row.questioner_type, questionKey: row.question_key }))
        };
    }

    async displayCounts() {
        const rows = await this.#sql.query(
            `SELECT question_key, count(*)::int AS displays FROM (
                 SELECT player_id, session_id, question_key FROM question_display
                 UNION
                 SELECT player_id, session_id, question_key FROM answer_event
             ) shown GROUP BY question_key`
        );
        return Object.fromEntries(rows.map(row => [row.question_key, row.displays]));
    }

    // ponytail: reads the whole history of a player for each page. One player
    // answers a few thousand questions at most. Read by claim when that grows.
    async eventsFor(playerId) {
        const rows = await this.#sql.query(`SELECT ${COLUMNS} FROM answer_event WHERE player_id = $1 ORDER BY answered_at, id`, [playerId]);
        return rows.map(row => eventOf(row));
    }

    async forget(playerId) {
        await this.#sql.query('DELETE FROM answer_event WHERE player_id = $1', [playerId]);
        await this.#sql.query('DELETE FROM question_display WHERE player_id = $1', [playerId]);
    }

    async reassign(fromPlayerId, toPlayerId) {
        await this.#sql.query(
            `UPDATE answer_event SET player_id = $2
             WHERE player_id = $1 AND NOT EXISTS (
                 SELECT 1 FROM answer_event mine
                 WHERE mine.player_id = $2 AND mine.session_id = answer_event.session_id AND mine.question_key = answer_event.question_key
             )`,
            [fromPlayerId, toPlayerId]
        );
        await this.#sql.query('DELETE FROM answer_event WHERE player_id = $1', [fromPlayerId]);
        await this.#sql.query(
            `INSERT INTO question_display (player_id, session_id, questioner_type, question_key, displayed_at)
             SELECT $2, session_id, questioner_type, question_key, displayed_at FROM question_display WHERE player_id = $1
             ON CONFLICT DO NOTHING`,
            [fromPlayerId, toPlayerId]
        );
        await this.#sql.query('DELETE FROM question_display WHERE player_id = $1', [fromPlayerId]);
    }
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryAnswerHistory();

/**
Postgres when DATABASE_URL names one, memory otherwise.
*/
function createAnswerHistory() {
    return process.env.DATABASE_URL ? new PostgresAnswerHistory() : sharedMemory;
}

module.exports = { InMemoryAnswerHistory, PostgresAnswerHistory, createAnswerHistory, activeMsOf };
