const { neon } = require('@neondatabase/serverless');
const { absent } = require('./absent.json');

/**
The store for a session that is still being played, behind one interface so
the durable implementation can replace the in-memory one without touching
app.js. A snapshot is the opaque string that session-codec.js produces.

QUIZ-099. The in-memory SessionStore is per process, and a serverless host
serves two consecutive requests from different processes, so a session that
lives only in a Map disappears between picking a quiz and submitting a name.
*/
class InMemorySessionSnapshots {
    #snapshots = new Map();

    async save(sessionId, snapshot) {
        this.#snapshots.set(sessionId, snapshot);
    }

    async load(sessionId) {
        const snapshot = this.#snapshots.get(sessionId) ?? absent;
        return snapshot;
    }

    async delete(sessionId) {
        this.#snapshots.delete(sessionId);
    }
}

/**
The durable store. It falls back to memory the same way the results
repository does: a suspended Neon project must cost durability across
processes, never the sitting the player is in the middle of.
*/
class PostgresSessionSnapshots {
    #sql;
    #fallback = new InMemorySessionSnapshots();
    #logger;

    constructor({ connectionString, logger } = {}) {
        const databaseUrl = connectionString ?? process.env.DATABASE_URL;
        this.#sql = neon(databaseUrl);
        this.#logger = logger ?? console;
    }

    async save(sessionId, snapshot) {
        await this.#fallback.save(sessionId, snapshot);
        try {
            await this.#sql`
                INSERT INTO sessions (session_id, snapshot, updated_at)
                VALUES (${sessionId}, ${snapshot}, now())
                ON CONFLICT (session_id) DO UPDATE
                    SET snapshot = EXCLUDED.snapshot, updated_at = EXCLUDED.updated_at
            `;
        } catch (error) {
            const failure = `[sessions] save fell back to memory: ${error.message}`;
            this.#logger.error(failure);
        }
    }

    async load(sessionId) {
        try {
            const rows = await this.#sql`SELECT snapshot FROM sessions WHERE session_id = ${sessionId}`;
            if (rows.length > 0) {return rows[0].snapshot;}
        } catch (error) {
            const failure = `[sessions] read fell back to memory: ${error.message}`;
            this.#logger.error(failure);
        }
        const fallbackSnapshot = this.#fallback.load(sessionId);
        return fallbackSnapshot;
    }

    async delete(sessionId) {
        await this.#fallback.delete(sessionId);
        try {
            await this.#sql`DELETE FROM sessions WHERE session_id = ${sessionId}`;
        } catch (error) {
            const failure = `[sessions] delete failed: ${error.message}`;
            this.#logger.error(failure);
        }
    }
}

// One per process, not one per app. A test builds a second app to stand for a
// second serverless instance, and the two must disagree about the Map in
// SessionStore while agreeing about the snapshots, which is the whole point.
const sharedMemorySnapshots = new InMemorySessionSnapshots();

/**
Postgres when DATABASE_URL names one, memory otherwise.
*/
function createSessionSnapshots({ logger } = {}) {
    if (!process.env.DATABASE_URL) {
        return sharedMemorySnapshots;
    }
    const postgresSnapshots = new PostgresSessionSnapshots({ logger });
    return postgresSnapshots;
}

module.exports = { InMemorySessionSnapshots, PostgresSessionSnapshots, createSessionSnapshots };
