const { neon } = require('@neondatabase/serverless');
const { absent } = require('./absent.json');

/**
Which lessons a player has started and completed. QUIZ-658, QUIZ-660.

Keyed like every other store here: by the browser GUID, or by the Auth0
subject once there is an account. It holds no wording of a lesson, only its
id, so a reworded lesson keeps its readers.

A lesson is started when the player opens any step page, and completed when
they reach the last one. Neither is ever cleared. The lesson is reading, not
a test, so a player who reached the last step page has read it whatever the
boss fight said.
*/
class InMemoryLessonProgress {
    #started = new Set();
    #completed = new Set();

    #key(playerId, lessonId) {
        return `${playerId} ${lessonId}`;
    }

    async markStarted(playerId, lessonId) {
        this.#started.add(this.#key(playerId, lessonId));
    }

    async markCompleted(playerId, lessonId) {
        this.#started.add(this.#key(playerId, lessonId));
        this.#completed.add(this.#key(playerId, lessonId));
    }

    /**
    'completed', 'started' or null for each lesson id, in one read. Completed wins.
    */
    async statusesFor(playerId, lessonIds) {
        return Object.fromEntries(lessonIds.map(id => {
            const key = this.#key(playerId, id);
            if (this.#completed.has(key)) {return [id, 'completed'];}
            return [id, this.#started.has(key) ? 'started' : absent];
        }));
    }

    async forget(playerId) {
        for (const set of [this.#started, this.#completed]) {
            for (const key of set) {
                if (key.startsWith(`${playerId} `)) {set.delete(key);}
            }
        }
    }

    /**
    Moves a browser's lessons onto an account. QUIZ-661. Memory holds no
    stamps, so a lesson both have read is simply read.
    */
    async reassign(fromPlayerId, toPlayerId) {
        for (const set of [this.#started, this.#completed]) {
            const keys = new Set(set);
            for (const key of keys) {
                if (!key.startsWith(`${fromPlayerId} `)) {continue;}
                set.add(this.#key(toPlayerId, key.slice(fromPlayerId.length + 1)));
                set.delete(key);
            }
        }
    }
}

/**
The durable store. QUIZ-659. A write that fails lands in memory, so the
lesson still works. A read that fails answers nothing completed rather than
the fallback's copy, for the reason `branch-progress.js` gives.
*/
class PostgresLessonProgress {
    #sql;
    #fallback = new InMemoryLessonProgress();
    #logger;

    constructor({ connectionString, logger } = {}) {
        this.#sql = neon(connectionString ?? process.env.DATABASE_URL);
        this.#logger = logger ?? console;
    }

    /**
    Sets the start stamp once. A later visit never moves it. QUIZ-660.
    */
    async markStarted(playerId, lessonId) {
        await this.#fallback.markStarted(playerId, lessonId);
        try {
            await this.#sql`
                INSERT INTO lesson_progress (player_id, lesson_id, started_at)
                VALUES (${playerId}, ${lessonId}, now())
                ON CONFLICT (player_id, lesson_id) DO UPDATE
                    SET started_at = COALESCE(lesson_progress.started_at, now())
            `;
        } catch (error) {
            this.#logger.error(`[lessons] start write fell back to memory: ${error.message}`);
        }
    }

    /**
    Sets the completion stamp once, and the start stamp if it is missing.
    */
    async markCompleted(playerId, lessonId) {
        await this.#fallback.markCompleted(playerId, lessonId);
        try {
            await this.#sql`
                INSERT INTO lesson_progress (player_id, lesson_id, started_at, completed_at)
                VALUES (${playerId}, ${lessonId}, now(), now())
                ON CONFLICT (player_id, lesson_id) DO UPDATE
                    SET started_at = COALESCE(lesson_progress.started_at, now()),
                        completed_at = COALESCE(lesson_progress.completed_at, now())
            `;
        } catch (error) {
            this.#logger.error(`[lessons] completion write fell back to memory: ${error.message}`);
        }
    }

    async statusesFor(playerId, lessonIds) {
        const none = Object.fromEntries(lessonIds.map(id => [id, absent]));
        if (lessonIds.length === 0) {return {};}
        try {
            const rows = await this.#sql`
                SELECT lesson_id, completed_at FROM lesson_progress
                WHERE player_id = ${playerId} AND lesson_id = ANY(${lessonIds})
            `;
            return {
                ...none,
                ...Object.fromEntries(rows.map(row => [row.lesson_id, row.completed_at === null ? 'started' : 'completed'])),
            };
        } catch (error) {
            this.#logger.error(`[lessons] read answered nothing: ${error.message}`);
            return none;
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM lesson_progress WHERE player_id = ${playerId}`;
        } catch (error) {
            this.#logger.error(`[lessons] forget failed: ${error.message}`);
        }
    }

    /**
    Moves a browser's lessons onto an account. QUIZ-661. Where both hold a
    row, the account keeps the earlier of each stamp: LEAST ignores a null,
    so a lesson only one of them completed stays completed.
    */
    async reassign(fromPlayerId, toPlayerId) {
        await this.#fallback.reassign(fromPlayerId, toPlayerId);
        try {
            await this.#sql`
                INSERT INTO lesson_progress (player_id, lesson_id, started_at, completed_at)
                SELECT ${toPlayerId}, lesson_id, started_at, completed_at
                FROM lesson_progress WHERE player_id = ${fromPlayerId}
                ON CONFLICT (player_id, lesson_id) DO UPDATE
                    SET started_at = LEAST(lesson_progress.started_at, EXCLUDED.started_at),
                        completed_at = LEAST(lesson_progress.completed_at, EXCLUDED.completed_at)
            `;
            await this.#sql`DELETE FROM lesson_progress WHERE player_id = ${fromPlayerId}`;
        } catch (error) {
            this.#logger.error(`[lessons] reassign failed: ${error.message}`);
        }
    }
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryLessonProgress();

/**
Postgres when DATABASE_URL names one, memory otherwise, said out loud.
*/
function createLessonProgress({ logger } = {}) {
    if (process.env.DATABASE_URL) {return new PostgresLessonProgress({ logger });}
    (logger ?? console).warn('[lessons] DATABASE_URL is not set, so lesson progress is in memory and is lost at restart');
    return sharedMemory;
}

module.exports = {
    InMemoryLessonProgress,
    PostgresLessonProgress,
    createLessonProgress,
};
