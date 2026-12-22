const { neon } = require('@neondatabase/serverless');
const { absent } = require('./absent.json');

/**
The tier each player reached, behind the same interface as
`answered-questions.js`, so the durable implementation can replace the
in-memory one without touching app.js.

QUIZ-075. `TieredQuestioner.onAnswerResult` climbs on two consecutive
correct and drops on three consecutive wrong. The adaptation was finished
and only the memory was missing, so every sitting re-derived a level the app
already knew.
*/
class InMemoryPlayerTier {
    #tiers = new Map();

    async record(playerId, questionerType, tier) {
        const key = `${playerId} ${questionerType}`;
        this.#tiers.set(key, tier);
    }

    async tierFor(playerId, questionerType) {
        const key = `${playerId} ${questionerType}`;
        const tier = this.#tiers.get(key) ?? absent;
        return tier;
    }

    async tiersFor(playerId, questionerTypes) {
        const tiers = {};
        for (const questionerType of questionerTypes) {
            const key = `${playerId} ${questionerType}`;
            tiers[questionerType] = this.#tiers.get(key) ?? absent;
        }
        return tiers;
    }

    async distributionsFor(questionerTypes) {
        const emptyEntries = questionerTypes.map(type => [type, {}]);
        const counts = Object.fromEntries(emptyEntries);
        for (const [key, tier] of this.#tiers) {
            for (const questionerType of questionerTypes) {
                const typeSuffix = ` ${questionerType}`;
                const isTypeKey = key.endsWith(typeSuffix);
                if (!isTypeKey) {continue;}
                counts[questionerType][tier] = (counts[questionerType][tier] ?? 0) + 1;
            }
        }
        return counts;
    }

    async forget(playerId) {
        const keys = this.#tiers.keys();
        const prefix = `${playerId} `;
        for (const key of keys) {
            const isPlayerKey = key.startsWith(prefix);
            if (isPlayerKey) {this.#tiers.delete(key);}
        }
    }

    /**
    Moves a browser's tiers onto an account. QUIZ-136.

    A tier the account already holds wins: it was reached while logged in, on
    a history the account already owns, so the anonymous one is the older
    claim and is dropped rather than allowed to lower the account.
    */
    async reassign(fromPlayerId, toPlayerId) {
        const tiers = new Map(this.#tiers);
        const prefix = `${fromPlayerId} `;
        const typeStart = fromPlayerId.length + 1;
        for (const [key, tier] of tiers) {
            const isFromKey = key.startsWith(prefix);
            if (!isFromKey) {continue;}
            const questionerType = key.slice(typeStart);
            const destination = `${toPlayerId} ${questionerType}`;
            if (!this.#tiers.has(destination)) {this.#tiers.set(destination, tier);}
            this.#tiers.delete(key);
        }
    }
}

/**
The durable store. A read that fails answers null rather than the fallback's
copy: null starts the player at easy, which is the behaviour before this
ticket, while a stale tier would put a player somewhere they never reached.
*/
class PostgresPlayerTier {
    #sql;
    #fallback = new InMemoryPlayerTier();
    #logger;

    constructor({ connectionString, logger } = {}) {
        const databaseUrl = connectionString ?? process.env.DATABASE_URL;
        this.#sql = neon(databaseUrl);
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
            const failure = `[tier] record fell back to memory: ${error.message}`;
            this.#logger.error(failure);
        }
    }

    async tierFor(playerId, questionerType) {
        try {
            const rows = await this.#sql`
                SELECT tier FROM player_tier
                WHERE player_id = ${playerId} AND questioner_type = ${questionerType}
            `;
            return rows[0]?.tier ?? absent;
        } catch (error) {
            const failure = `[tier] read fell back to memory: ${error.message}`;
            this.#logger.error(failure);
            const rememberedTier = this.#fallback.tierFor(playerId, questionerType);
            return rememberedTier;
        }
    }

    /**
    Every tier this player holds across a set of quizzes, in one query.
    QUIZ-119: a role track asks about thirteen branches at once, and thirteen
    round trips to read thirteen strings is the wrong shape.

    A read that fails answers null for every quiz, for the reason `tierFor`
    gives: null starts the player where they started before, and a stale tier
    would rate them somewhere they never reached.
    */
    async tiersFor(playerId, questionerTypes) {
        if (questionerTypes.length === 0) {return {};}
        const missingEntries = questionerTypes.map(type => [type, absent]);
        const missing = Object.fromEntries(missingEntries);

        try {
            const rows = await this.#sql`
                SELECT questioner_type, tier FROM player_tier
                WHERE player_id = ${playerId} AND questioner_type = ANY(${questionerTypes})
            `;
            const tiers = { ...missing };
            for (const row of rows) {tiers[row.questioner_type] = row.tier;}
            return tiers;
        } catch (error) {
            const failure = `[tier] batch read answered nothing: ${error.message}`;
            this.#logger.error(failure);
            return missing;
        }
    }

    /**
    How many players hold each tier, per quiz. QUIZ-123.

    The cohort a branch rating is ranked against. `player_tier` holds one row
    per player per quiz, so grouping it is already the distribution and needs
    no second store. The counts leave here with no player attached, the same
    way `score_histogram` is deliberately anonymous.

    A read that fails answers empty counts, which reads as a cohort too small
    to rank against rather than as a rank built on nothing.
    */
    async distributionsFor(questionerTypes) {
        if (questionerTypes.length === 0) {return {};}
        const emptyEntries = questionerTypes.map(type => [type, {}]);
        const empty = Object.fromEntries(emptyEntries);

        try {
            const rows = await this.#sql`
                SELECT questioner_type, tier, count(*)::int AS players FROM player_tier
                WHERE questioner_type = ANY(${questionerTypes})
                GROUP BY questioner_type, tier
            `;
            const counts = { ...empty };
            for (const row of rows) {
                counts[row.questioner_type] = { ...counts[row.questioner_type], [row.tier]: row.players };
            }
            return counts;
        } catch (error) {
            const failure = `[tier] distribution read answered nothing: ${error.message}`;
            this.#logger.error(failure);
            return empty;
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM player_tier WHERE player_id = ${playerId}`;
        } catch (error) {
            const failure = `[tier] forget failed: ${error.message}`;
            this.#logger.error(failure);
            // QUIZ-1193. A reset must know that rows are left.
            return false;
        }
    }

    /**
    Moves a browser's tiers onto an account. QUIZ-136.
    */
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
            const failure = `[tier] reassign failed: ${error.message}`;
            this.#logger.error(failure);
        }
    }
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryPlayerTier();

/**
Postgres when DATABASE_URL names one, memory otherwise.
*/
function createPlayerTier({ logger } = {}) {
    if (!process.env.DATABASE_URL) {
        return sharedMemory;
    }
    const postgresTier = new PostgresPlayerTier({ logger });
    return postgresTier;
}

module.exports = { InMemoryPlayerTier, PostgresPlayerTier, createPlayerTier };
