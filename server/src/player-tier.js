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
 *
 * **It no longer rates anything.** QUIZ-147 rates a branch on the share of its
 * bank a player has answered correctly, and QUIZ-151 ranks the cohort against
 * the same counts, so the batch read and the tier distribution both went with
 * them. What is left is the resume, and only the role test still climbs.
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

    /**
     * Moves a browser's tiers onto an account. QUIZ-136.
     *
     * A tier the account already holds wins: it was reached while logged in, on
     * a history the account already owns, so the anonymous one is the older
     * claim and is dropped rather than allowed to lower the account.
     */
    async reassign(fromPlayerId, toPlayerId) {
        for (const [key, tier] of [...this.#tiers]) {
            if (!key.startsWith(`${fromPlayerId} `)) continue;
            const questionerType = key.slice(fromPlayerId.length + 1);
            const destination = `${toPlayerId} ${questionerType}`;
            if (!this.#tiers.has(destination)) this.#tiers.set(destination, tier);
            this.#tiers.delete(key);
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

    /** Moves a browser's tiers onto an account. QUIZ-136. */
    async reassign(fromPlayerId, toPlayerId) {
        await this.#fallback.reassign(fromPlayerId, toPlayerId);
        try {
            // The primary key is (player_id, questioner_type), so a row the
            // account already has blocks the move. It keeps its own and the
            // anonymous row is deleted below.
            await this.#sql`
                UPDATE player_tier SET player_id = ${toPlayerId}
                WHERE player_id = ${fromPlayerId}
                  AND questioner_type NOT IN (
                      SELECT questioner_type FROM player_tier WHERE player_id = ${toPlayerId}
                  )
            `;
            await this.#sql`DELETE FROM player_tier WHERE player_id = ${fromPlayerId}`;
        } catch (error) {
            this.#logger.error(`[tier] reassign failed: ${error.message}`);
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
