const { neon } = require('@neondatabase/serverless');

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

    async eventsFor(playerId) {
        const own = this.#events.filter(row => row.playerId === playerId).map(row => row.event);
        return own.toSorted((first, second) => Date.parse(first.answeredAt) - Date.parse(second.answeredAt));
    }

    async forget(playerId) {
        this.#events = this.#events.filter(row => row.playerId !== playerId);
    }

    /**
    Moves the answers of a browser onto an account. Where both hold the same
    question of the same sitting, the account keeps its own.
    */
    async reassign(fromPlayerId, toPlayerId) {
        const moving = this.#events.filter(row => row.playerId === fromPlayerId);
        this.#events = this.#events.filter(row => row.playerId !== fromPlayerId);
        for (const row of moving) {await this.record(toPlayerId, row.event);}
    }
}

const COLUMNS = `session_id, questioner_type, question_key, claim_id, topic, question_text, setup,
    chosen_answer, correct_answer, is_correct, source, answered_at`;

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
    answeredAt: new Date(row.answered_at).toISOString()
});

class PostgresAnswerHistory {
    #sql;

    constructor({ connectionString, sql } = {}) {
        this.#sql = sql ?? neon(connectionString ?? process.env.DATABASE_URL);
    }

    async record(playerId, event) {
        const values = [
            playerId, event.sessionId, event.questionerType, event.questionKey, event.claimId, event.topic, event.questionText,
            event.setup, event.chosenAnswer, event.correctAnswer, event.isCorrect, event.source
        ];
        const added = await this.#sql.query(
            `INSERT INTO answer_event (player_id, session_id, questioner_type, question_key, claim_id, topic, question_text,
                setup, chosen_answer, correct_answer, is_correct, source)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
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

    // ponytail: reads the whole history of a player for each page. One player
    // answers a few thousand questions at most. Read by claim when that grows.
    async eventsFor(playerId) {
        const rows = await this.#sql.query(`SELECT ${COLUMNS} FROM answer_event WHERE player_id = $1 ORDER BY answered_at, id`, [playerId]);
        return rows.map(row => eventOf(row));
    }

    async forget(playerId) {
        await this.#sql.query('DELETE FROM answer_event WHERE player_id = $1', [playerId]);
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

module.exports = { InMemoryAnswerHistory, PostgresAnswerHistory, createAnswerHistory };
