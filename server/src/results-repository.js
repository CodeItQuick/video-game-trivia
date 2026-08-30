const { neon } = require('@neondatabase/serverless');

/**
 * The store for a finished session, behind one interface so the durable
 * implementation can replace the in-memory one without touching app.js.
 *
 * A record is: { sessionId, questionerType, playerName, completedAt, statistics }.
 */
class InMemoryResultsRepository {
    #records = new Map();

    async save(record) {
        this.#records.set(record.sessionId, record);
    }

    async findById(sessionId) {
        return this.#records.get(sessionId) ?? null;
    }
}

/** Maps one row of the `results` table back to the record shape above. */
function toRecord(row) {
    return {
        sessionId: row.session_id,
        questionerType: row.questioner_type,
        playerName: row.player_name,
        completedAt: row.completed_at.toISOString(),
        statistics: row.statistics
    };
}

/**
 * The durable store. Neon suspends compute when a free-tier project exhausts
 * its monthly hours, and DATABASE_URL stays present through that, so every
 * query fails while the app still selected this implementation. Each call
 * therefore falls back to memory rather than throwing: a player finishes the
 * quiz and reads the result back, and only the durability is lost.
 */
class PostgresResultsRepository {
    #sql;
    #fallback = new InMemoryResultsRepository();
    #logger;

    constructor({ connectionString, logger } = {}) {
        this.#sql = neon(connectionString ?? process.env.DATABASE_URL);
        this.#logger = logger ?? console;
    }

    async save(record) {
        await this.#fallback.save(record);
        try {
            await this.#sql`
                INSERT INTO results (session_id, questioner_type, player_name, completed_at, statistics)
                VALUES (${record.sessionId}, ${record.questionerType}, ${record.playerName},
                        ${record.completedAt}, ${JSON.stringify(record.statistics)})
                ON CONFLICT (session_id) DO UPDATE
                    SET completed_at = EXCLUDED.completed_at, statistics = EXCLUDED.statistics
            `;
        } catch (error) {
            this.#logger.error(`[results] save fell back to memory: ${error.message}`);
        }
    }

    async findById(sessionId) {
        try {
            const rows = await this.#sql`SELECT * FROM results WHERE session_id = ${sessionId}`;
            return rows.length ? toRecord(rows[0]) : null;
        } catch (error) {
            this.#logger.error(`[results] read fell back to memory: ${error.message}`);
            return this.#fallback.findById(sessionId);
        }
    }
}

/** Postgres when DATABASE_URL names one, memory otherwise. */
function createResultsRepository({ logger } = {}) {
    if (!process.env.DATABASE_URL) return new InMemoryResultsRepository();
    return new PostgresResultsRepository({ logger });
}

module.exports = { InMemoryResultsRepository, PostgresResultsRepository, createResultsRepository };
