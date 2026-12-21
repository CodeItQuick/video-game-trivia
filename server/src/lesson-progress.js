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
    // QUIZ-1132. The first completion time of each lesson, as Postgres keeps it.
    #completedAt = new Map();

    #key(playerId, lessonId) {
        return `${playerId} ${lessonId}`;
    }

    async markStarted(playerId, lessonId) {
        const key = this.#key(playerId, lessonId);
        this.#started.add(key);
    }

    async markCompleted(playerId, lessonId) {
        const key = this.#key(playerId, lessonId);
        this.#started.add(key);
        this.#completed.add(key);
        if (!this.#completedAt.has(key)) {this.#completedAt.set(key, new Date().toISOString());}
    }

    /**
    QUIZ-1132, QUIZ-1133. The completion time of each completed lesson, as an ISO string.
    */
    async completionTimesFor(playerId, lessonIds) {
        const completed = lessonIds.filter(id => this.#completedAt.has(this.#key(playerId, id)));
        const entries = completed.map(id => [id, this.#completedAt.get(this.#key(playerId, id))]);
        return Object.fromEntries(entries);
    }

    /**
    'completed', 'started' or null for each lesson id, in one read. Completed wins.
    */
    async statusesFor(playerId, lessonIds) {
        const entries = lessonIds.map(id => {
            const key = this.#key(playerId, id);
            if (this.#completed.has(key)) {return [id, 'completed'];}
            const isStarted = this.#started.has(key);
            return [id, isStarted ? 'started' : absent];
        });
        const statuses = Object.fromEntries(entries);
        return statuses;
    }

    async forget(playerId) {
        const sets = [this.#started, this.#completed, this.#completedAt];
        const prefix = `${playerId} `;
        for (const set of sets) {
            for (const key of set.keys()) {
                const isPlayerKey = key.startsWith(prefix);
                if (isPlayerKey) {set.delete(key);}
            }
        }
    }

    /**
    Moves a browser's lessons onto an account. QUIZ-661. A lesson both have
    read is simply read, and the earlier completion stamp wins, as LEAST does
    in Postgres.
    */
    async reassign(fromPlayerId, toPlayerId) {
        const sets = [this.#started, this.#completed];
        const prefix = `${fromPlayerId} `;
        const idStart = fromPlayerId.length + 1;
        for (const set of sets) {
            const keys = new Set(set);
            for (const key of keys) {
                const isFromKey = key.startsWith(prefix);
                if (!isFromKey) {continue;}
                const lessonId = key.slice(idStart);
                const destination = this.#key(toPlayerId, lessonId);
                set.add(destination);
                set.delete(key);
            }
        }
        const completedAtCopy = new Map(this.#completedAt);
        for (const [key, time] of completedAtCopy) {
            if (!key.startsWith(prefix)) {continue;}
            const destination = this.#key(toPlayerId, key.slice(idStart));
            const held = this.#completedAt.get(destination);
            // The earlier stamp wins, as LEAST does in Postgres.
            if (!held || time < held) {this.#completedAt.set(destination, time);}
            this.#completedAt.delete(key);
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
        const databaseUrl = connectionString ?? process.env.DATABASE_URL;
        this.#sql = neon(databaseUrl);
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
            const failure = `[lessons] start write fell back to memory: ${error.message}`;
            this.#logger.error(failure);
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
            const failure = `[lessons] completion write fell back to memory: ${error.message}`;
            this.#logger.error(failure);
        }
    }

    async statusesFor(playerId, lessonIds) {
        if (lessonIds.length === 0) {return {};}
        const noneEntries = lessonIds.map(id => [id, absent]);
        const none = Object.fromEntries(noneEntries);
        try {
            const rows = await this.#sql`
                SELECT lesson_id, completed_at FROM lesson_progress
                WHERE player_id = ${playerId} AND lesson_id = ANY(${lessonIds})
            `;
            const foundEntries = rows.map(row => {
                const status = row.completed_at === null ? 'started' : 'completed';
                return [row.lesson_id, status];
            });
            const found = Object.fromEntries(foundEntries);
            return { ...none, ...found };
        } catch (error) {
            const failure = `[lessons] read answered nothing: ${error.message}`;
            this.#logger.error(failure);
            return none;
        }
    }

    async completionTimesFor(playerId, lessonIds) {
        if (lessonIds.length === 0) {return {};}
        try {
            const rows = await this.#sql`
                SELECT lesson_id, completed_at FROM lesson_progress
                WHERE player_id = ${playerId} AND lesson_id = ANY(${lessonIds}) AND completed_at IS NOT NULL
            `;
            const entries = rows.map(row => [row.lesson_id, new Date(row.completed_at).toISOString()]);
            return Object.fromEntries(entries);
        } catch (error) {
            const failure = `[lessons] completion time read answered nothing: ${error.message}`;
            this.#logger.error(failure);
            return {};
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM lesson_progress WHERE player_id = ${playerId}`;
        } catch (error) {
            const failure = `[lessons] forget failed: ${error.message}`;
            this.#logger.error(failure);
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
            const failure = `[lessons] reassign failed: ${error.message}`;
            this.#logger.error(failure);
        }
    }
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryLessonProgress();

/**
Postgres when DATABASE_URL names one, memory otherwise, said out loud.
*/
function createLessonProgress({ logger } = {}) {
    if (process.env.DATABASE_URL) {
        const postgresProgress = new PostgresLessonProgress({ logger });
        return postgresProgress;
    }
    const warningLogger = logger ?? console;
    warningLogger.warn('[lessons] DATABASE_URL is not set, so lesson progress is in memory and is lost at restart');
    return sharedMemory;
}

module.exports = {
    InMemoryLessonProgress,
    PostgresLessonProgress,
    createLessonProgress,
};
