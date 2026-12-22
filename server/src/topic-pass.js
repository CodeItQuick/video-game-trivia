const { neon } = require('@neondatabase/serverless');

/**
Which topics of a branch a player has passed. QUIZ-890.

A topic is a bank category. A player passes it with at least 7 of 10 correct
in one sitting drafted to that topic alone. A pass is never cleared: like a
completed lesson, it records that the player once showed it.

Keyed like every other store here: by the browser GUID, or by the Auth0
subject once there is an account.
*/
class InMemoryTopicPasses {
    #passed = new Set();

    #key(playerId, questionerType, topic) {
        const key = JSON.stringify([playerId, questionerType, topic]);
        return key;
    }

    async markPassed(playerId, questionerType, topic) {
        const key = this.#key(playerId, questionerType, topic);
        this.#passed.add(key);
    }

    /**
    The passed topics of each quiz, in one read.
    */
    async passedFor(playerId, questionerTypes) {
        const emptyEntries = questionerTypes.map(type => [type, []]);
        const passed = Object.fromEntries(emptyEntries);
        for (const key of this.#passed) {
            const [player, type, topic] = JSON.parse(key);
            const isAskedPlayer = player === playerId;
            const isAskedType = Object.hasOwn(passed, type);
            if (isAskedPlayer && isAskedType) {passed[type].push(topic);}
        }
        return passed;
    }

    async forget(playerId) {
        for (const key of this.#passed) {
            const [player] = JSON.parse(key);
            if (player === playerId) {this.#passed.delete(key);}
        }
    }

    /**
    Moves a browser's passes onto an account. A topic both passed stays passed.
    */
    async reassign(fromPlayerId, toPlayerId) {
        const keys = new Set(this.#passed);
        for (const key of keys) {
            const [player, type, topic] = JSON.parse(key);
            if (player !== fromPlayerId) {continue;}
            const movedKey = this.#key(toPlayerId, type, topic);
            this.#passed.add(movedKey);
            this.#passed.delete(key);
        }
    }
}

/**
The durable store. A write that fails lands in memory, so the result is not
lost for the session. A read that fails answers nothing passed, for the
reason `branch-progress.js` gives.
*/
class PostgresTopicPasses {
    #sql;
    #fallback = new InMemoryTopicPasses();
    #logger;

    constructor({ connectionString, logger } = {}) {
        const databaseUrl = connectionString ?? process.env.DATABASE_URL;
        this.#sql = neon(databaseUrl);
        this.#logger = logger ?? console;
    }

    async markPassed(playerId, questionerType, topic) {
        await this.#fallback.markPassed(playerId, questionerType, topic);
        try {
            await this.#sql`
                INSERT INTO topic_pass (player_id, questioner_type, topic, passed_at)
                VALUES (${playerId}, ${questionerType}, ${topic}, now())
                ON CONFLICT (player_id, questioner_type, topic) DO NOTHING
            `;
        } catch (error) {
            const failure = `[topics] pass write fell back to memory: ${error.message}`;
            this.#logger.error(failure);
        }
    }

    async passedFor(playerId, questionerTypes) {
        const emptyEntries = questionerTypes.map(type => [type, []]);
        const passed = Object.fromEntries(emptyEntries);
        if (questionerTypes.length === 0) {return passed;}
        try {
            const rows = await this.#sql`
                SELECT questioner_type, topic FROM topic_pass
                WHERE player_id = ${playerId} AND questioner_type = ANY(${questionerTypes})
            `;
            for (const row of rows) {passed[row.questioner_type].push(row.topic);}
            return passed;
        } catch (error) {
            const failure = `[topics] read answered nothing: ${error.message}`;
            this.#logger.error(failure);
            const freshEntries = questionerTypes.map(type => [type, []]);
            const nonePassed = Object.fromEntries(freshEntries);
            return nonePassed;
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM topic_pass WHERE player_id = ${playerId}`;
        } catch (error) {
            const failure = `[topics] forget failed: ${error.message}`;
            this.#logger.error(failure);
            // QUIZ-1193. A reset must know that rows are left.
            return false;
        }
    }

    /**
    Where both passed a topic, the account keeps the earlier stamp.
    */
    async reassign(fromPlayerId, toPlayerId) {
        await this.#fallback.reassign(fromPlayerId, toPlayerId);
        try {
            await this.#sql`
                INSERT INTO topic_pass (player_id, questioner_type, topic, passed_at)
                SELECT ${toPlayerId}, questioner_type, topic, passed_at
                FROM topic_pass WHERE player_id = ${fromPlayerId}
                ON CONFLICT (player_id, questioner_type, topic) DO UPDATE
                    SET passed_at = LEAST(topic_pass.passed_at, EXCLUDED.passed_at)
            `;
            await this.#sql`DELETE FROM topic_pass WHERE player_id = ${fromPlayerId}`;
        } catch (error) {
            const failure = `[topics] reassign failed: ${error.message}`;
            this.#logger.error(failure);
        }
    }
}

/**
QUIZ-890. Correct answers out of ten that pass a topic. The results screen shows the same mark.
*/
const TOPIC_PASS_MARK = 7;

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryTopicPasses();

/**
Postgres when DATABASE_URL names one, memory otherwise, said out loud.
*/
function createTopicPasses({ logger } = {}) {
    if (process.env.DATABASE_URL) {
        const postgresPasses = new PostgresTopicPasses({ logger });
        return postgresPasses;
    }
    const warningLogger = logger ?? console;
    warningLogger.warn('[topics] DATABASE_URL is not set, so topic passes are in memory and are lost at restart');
    return sharedMemory;
}

module.exports = {
    TOPIC_PASS_MARK,
    InMemoryTopicPasses,
    PostgresTopicPasses,
    createTopicPasses,
};
