const { neon } = require('@neondatabase/serverless');
const { absent } = require('./absent.json');

/**
What the learning loop keeps beside the answer history: the questions of each
practice session, the choices of a player, and the reported questions.
QUIZ-1173, QUIZ-1185, QUIZ-1178. A call that fails throws, as in
`answer-history.js`.
*/
class InMemoryLearnerStore {
    #sessions = new Map();
    #settings = new Map();
    #reports = new Map();

    async saveSession(session) {
        this.#sessions.set(session.id, { createdAt: new Date().toISOString(), ...session });
    }

    async sessionById(id) {
        return this.#sessions.get(id) ?? absent;
    }

    /**
    The newest session of this player in one mode, or null.
    */
    async latestSession(playerId, mode) {
        return this.#sessions.values().filter(session => session.playerId === playerId && session.mode === mode).toArray().at(-1) ?? absent;
    }

    async settingsFor(playerId) {
        return { ...this.#settings.get(playerId) };
    }

    async changeSettings(playerId, changes) {
        this.#settings.set(playerId, { ...this.#settings.get(playerId), ...changes });
    }

    async report(playerId, report) {
        const key = JSON.stringify([playerId, report.questionerType, report.questionKey]);
        this.#reports.set(key, { playerId, reportedAt: new Date().toISOString(), ...report });
    }

    async reports() {
        return this.#reports.values().toArray();
    }

    /**
    Forgets the practice sessions, for a reset of progress. The choices stay.
    */
    async forgetSessions(playerId) {
        for (const [id, session] of this.#sessions) {
            if (session.playerId === playerId) {this.#sessions.delete(id);}
        }
    }

    async forget(playerId) {
        await this.forgetSessions(playerId);
        this.#settings.delete(playerId);
        for (const [key, report] of this.#reports) {
            if (report.playerId === playerId) {this.#reports.delete(key);}
        }
    }

    /**
    Moves everything of a browser onto an account. A choice the account made
    wins, and so does a report the account sent.
    */
    async reassign(fromPlayerId, toPlayerId) {
        for (const [id, session] of this.#sessions) {
            if (session.playerId === fromPlayerId) {this.#sessions.set(id, { ...session, playerId: toPlayerId });}
        }
        const moved = this.#settings.get(fromPlayerId);
        if (moved) {this.#settings.set(toPlayerId, { ...moved, ...this.#settings.get(toPlayerId) });}
        this.#settings.delete(fromPlayerId);
        const moving = this.#reports.entries().filter(([, report]) => report.playerId === fromPlayerId).toArray();
        for (const [key, report] of moving) {
            this.#reports.delete(key);
            const destination = JSON.stringify([toPlayerId, report.questionerType, report.questionKey]);
            if (!this.#reports.has(destination)) {this.#reports.set(destination, { ...report, playerId: toPlayerId });}
        }
    }
}

const sessionOf = row => ({
    id: row.session_id,
    playerId: row.player_id,
    mode: row.mode,
    items: row.items,
    createdAt: new Date(row.created_at).toISOString()
});

class PostgresLearnerStore {
    #sql;

    constructor({ connectionString, sql } = {}) {
        this.#sql = sql ?? neon(connectionString ?? process.env.DATABASE_URL);
    }

    async saveSession({ id, playerId, mode, items }) {
        await this.#sql.query(
            'INSERT INTO practice_session (session_id, player_id, mode, items) VALUES ($1, $2, $3, $4::jsonb)',
            [id, playerId, mode, JSON.stringify(items)]
        );
    }

    async sessionById(id) {
        const rows = await this.#sql.query('SELECT * FROM practice_session WHERE session_id = $1', [id]);
        return rows.length > 0 ? sessionOf(rows[0]) : absent;
    }

    async latestSession(playerId, mode) {
        const rows = await this.#sql.query(
            'SELECT * FROM practice_session WHERE player_id = $1 AND mode = $2 ORDER BY created_at DESC LIMIT 1',
            [playerId, mode]
        );
        return rows.length > 0 ? sessionOf(rows[0]) : absent;
    }

    async settingsFor(playerId) {
        const rows = await this.#sql.query('SELECT settings FROM learner_settings WHERE player_id = $1', [playerId]);
        return rows[0]?.settings ?? {};
    }

    async changeSettings(playerId, changes) {
        await this.#sql.query(
            `INSERT INTO learner_settings (player_id, settings) VALUES ($1, $2::jsonb)
             ON CONFLICT (player_id) DO UPDATE SET settings = learner_settings.settings || EXCLUDED.settings, updated_at = now()`,
            [playerId, JSON.stringify(changes)]
        );
    }

    async report(playerId, { questionerType, questionKey, topic, questionText, reason, comment }) {
        await this.#sql.query(
            `INSERT INTO question_report (player_id, questioner_type, question_key, question_text, reason, comment, topic)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             ON CONFLICT (player_id, questioner_type, question_key) DO UPDATE
                 SET reason = EXCLUDED.reason, comment = EXCLUDED.comment, topic = EXCLUDED.topic, reported_at = now()`,
            [playerId, questionerType, questionKey, questionText, reason, comment, topic]
        );
    }

    async reports() {
        const rows = await this.#sql.query('SELECT * FROM question_report ORDER BY reported_at DESC');
        return rows.map(row => ({
            playerId: row.player_id,
            questionerType: row.questioner_type,
            questionKey: row.question_key,
            topic: row.topic,
            questionText: row.question_text,
            reason: row.reason,
            comment: row.comment,
            reportedAt: new Date(row.reported_at).toISOString()
        }));
    }

    async forgetSessions(playerId) {
        await this.#sql.query('DELETE FROM practice_session WHERE player_id = $1', [playerId]);
    }

    async forget(playerId) {
        await this.forgetSessions(playerId);
        await this.#sql.query('DELETE FROM learner_settings WHERE player_id = $1', [playerId]);
        await this.#sql.query('DELETE FROM question_report WHERE player_id = $1', [playerId]);
    }

    async reassign(fromPlayerId, toPlayerId) {
        await this.#sql.query('UPDATE practice_session SET player_id = $2 WHERE player_id = $1', [fromPlayerId, toPlayerId]);
        await this.#sql.query(
            `INSERT INTO learner_settings (player_id, settings)
             SELECT $2, settings FROM learner_settings WHERE player_id = $1
             ON CONFLICT (player_id) DO UPDATE SET settings = EXCLUDED.settings || learner_settings.settings`,
            [fromPlayerId, toPlayerId]
        );
        await this.#sql.query('DELETE FROM learner_settings WHERE player_id = $1', [fromPlayerId]);
        await this.#sql.query(
            `INSERT INTO question_report (player_id, questioner_type, question_key, question_text, reason, comment, reported_at, topic)
             SELECT $2, questioner_type, question_key, question_text, reason, comment, reported_at, topic
             FROM question_report WHERE player_id = $1
             ON CONFLICT DO NOTHING`,
            [fromPlayerId, toPlayerId]
        );
        await this.#sql.query('DELETE FROM question_report WHERE player_id = $1', [fromPlayerId]);
    }
}

const sharedMemory = new InMemoryLearnerStore();

/**
Postgres when DATABASE_URL names one, memory otherwise.
*/
function createLearnerStore() {
    return process.env.DATABASE_URL ? new PostgresLearnerStore() : sharedMemory;
}

// QUIZ-1243. A player can also say that nothing is wrong.
const isDefect = report => report.reason !== 'clear';
const defectCount = question => question.reports.filter(report => isDefect(report)).length;

/**
The reported questions, the one with the most reported defects first. QUIZ-1178.
*/
function rankedReports(reports) {
    const byQuestion = new Map();
    for (const report of reports) {
        const key = JSON.stringify([report.questionerType, report.questionKey]);
        const ranked = byQuestion.get(key) ?? { questionerType: report.questionerType, topic: report.topic, questionText: report.questionText, reports: [] };
        ranked.reports.push({ reason: report.reason, comment: report.comment, reportedAt: report.reportedAt });
        byQuestion.set(key, ranked);
    }
    return byQuestion.values().toArray().toSorted((first, second) => defectCount(second) - defectCount(first));
}

/**
How many defects the players reported on each question, by its key. QUIZ-1249.
*/
function defectCounts(reports) {
    const defects = reports.filter(report => isDefect(report));
    const byKey = Map.groupBy(defects, report => report.questionKey);
    return Object.fromEntries([...byKey].map(([key, own]) => [key, own.length]));
}

module.exports = { InMemoryLearnerStore, PostgresLearnerStore, createLearnerStore, defectCounts, rankedReports };
