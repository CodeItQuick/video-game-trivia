const { neon } = require('@neondatabase/serverless');

/**
 * Which lessons a player has completed. QUIZ-658.
 *
 * Keyed like every other store here: by the browser GUID, or by the Auth0
 * subject once there is an account. It holds no wording of a lesson, only its
 * id, so a reworded lesson keeps its readers.
 *
 * Completion is never cleared. The lesson is reading, not a test, so a player
 * who reached the last step page has read it whatever the boss fight said.
 */
class InMemoryLessonProgress {
    #completed = new Set();

    #key(playerId, lessonId) {
        return `${playerId} ${lessonId}`;
    }

    async markCompleted(playerId, lessonId) {
        this.#completed.add(this.#key(playerId, lessonId));
    }

    /** 'completed' or null for each lesson id, in one read. */
    async statusesFor(playerId, lessonIds) {
        return Object.fromEntries(lessonIds.map(id => [
            id,
            this.#completed.has(this.#key(playerId, id)) ? 'completed' : null,
        ]));
    }

    async forget(playerId) {
        for (const key of [...this.#completed]) {
            if (key.startsWith(`${playerId} `)) this.#completed.delete(key);
        }
    }
}

/**
 * The durable store. QUIZ-659. A write that fails lands in memory, so the
 * lesson still works. A read that fails answers nothing completed rather than
 * the fallback's copy, for the reason `branch-progress.js` gives.
 */
class PostgresLessonProgress {
    #sql;
    #fallback = new InMemoryLessonProgress();
    #logger;

    constructor({ connectionString, logger } = {}) {
        this.#sql = neon(connectionString ?? process.env.DATABASE_URL);
        this.#logger = logger ?? console;
    }

    /** Sets the completion stamp once. A later call never moves it. */
    async markCompleted(playerId, lessonId) {
        await this.#fallback.markCompleted(playerId, lessonId);
        try {
            await this.#sql`
                INSERT INTO lesson_progress (player_id, lesson_id, completed_at)
                VALUES (${playerId}, ${lessonId}, now())
                ON CONFLICT (player_id, lesson_id) DO UPDATE
                    SET completed_at = COALESCE(lesson_progress.completed_at, now())
            `;
        } catch (error) {
            this.#logger.error(`[lessons] completion write fell back to memory: ${error.message}`);
        }
    }

    async statusesFor(playerId, lessonIds) {
        const none = Object.fromEntries(lessonIds.map(id => [id, null]));
        if (lessonIds.length === 0) return {};
        try {
            const rows = await this.#sql`
                SELECT lesson_id FROM lesson_progress
                WHERE player_id = ${playerId} AND lesson_id = ANY(${lessonIds}) AND completed_at IS NOT NULL
            `;
            return { ...none, ...Object.fromEntries(rows.map(row => [row.lesson_id, 'completed'])) };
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
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryLessonProgress();

/** Postgres when DATABASE_URL names one, memory otherwise, said out loud. */
function createLessonProgress({ logger } = {}) {
    if (process.env.DATABASE_URL) return new PostgresLessonProgress({ logger });
    (logger ?? console).warn('[lessons] DATABASE_URL is not set, so lesson progress is in memory and is lost at restart');
    return sharedMemory;
}

module.exports = {
    InMemoryLessonProgress,
    PostgresLessonProgress,
    createLessonProgress,
};
