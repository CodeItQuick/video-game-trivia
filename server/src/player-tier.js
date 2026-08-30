const { neon } = require('@neondatabase/serverless');

/**
 * The tier each player reached, behind the same interface as
 * `answered-questions.js`, so the durable implementation can replace the
 * in-memory one without touching app.js.
 *
 * QUIZ-075. `TieredQuestioner.onAnswerResult` climbs on two consecutive
 * correct and drops on three consecutive wrong. The adaptation was finished
 * and only the memory was missing, so every sitting re-derived a level the app
 * already knew.
 */
class InMemoryPlayerTier {
    #tiers = new Map();

    async record(playerId, questionerType, tier) {
        this.#tiers.set(`${playerId} ${questionerType}`, tier);
    }

    async tierFor(playerId, questionerType) {
        return this.#tiers.get(`${playerId} ${questionerType}`) ?? null;
    }

    async forget(playerId) {
        for (const key of [...this.#tiers.keys()]) {
            if (key.startsWith(`${playerId} `)) this.#tiers.delete(key);
        }
    }
}

/**
 * The durable store. A read that fails answers null rather than the fallback's
 * copy: null starts the player at easy, which is the behaviour before this
 * ticket, while a stale tier would put a player somewhere they never reached.
 */
class PostgresPlayerTier {
    #sql;
    #fallback = new InMemoryPlayerTier();
    #logger;

    constructor({ connectionString, logger } = {}) {
        this.#sql = neon(connectionString ?? process.env.DATABASE_URL);
        this.#logger = logger ?? console;
    }

    async record(playerId, questionerType, tier) {
        await this.#fallback.record(playerId, questionerType, tier);
        try {
            await this.#sql`
                INSERT INTO player_tier (player_id, questioner_type, tier)
                VALUES (${playerId}, ${questionerType}, ${tier})
                ON CONFLICT (player_id, questioner_type)
                DO UPDATE SET tier = EXCLUDED.tier, reached_at = now()
            `;
        } catch (error) {
            this.#logger.error(`[tier] record fell back to memory: ${error.message}`);
        }
    }

    async tierFor(playerId, questionerType) {
        try {
            const rows = await this.#sql`
                SELECT tier FROM player_tier
                WHERE player_id = ${playerId} AND questioner_type = ${questionerType}
            `;
            return rows[0]?.tier ?? null;
        } catch (error) {
            this.#logger.error(`[tier] read fell back to memory: ${error.message}`);
            return this.#fallback.tierFor(playerId, questionerType);
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM player_tier WHERE player_id = ${playerId}`;
        } catch (error) {
            this.#logger.error(`[tier] forget failed: ${error.message}`);
        }
    }
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryPlayerTier();

/** Postgres when DATABASE_URL names one, memory otherwise. */
function createPlayerTier({ logger } = {}) {
    if (!process.env.DATABASE_URL) return sharedMemory;
    return new PostgresPlayerTier({ logger });
}

module.exports = { InMemoryPlayerTier, PostgresPlayerTier, createPlayerTier };
