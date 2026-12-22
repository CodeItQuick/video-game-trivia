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
    // QUIZ-1186. The step opened last in each lesson, and when.
    #visits = new Map();

    #key(playerId, lessonId) {
        return `${playerId} ${lessonId}`;
    }

    #visit(key, step) {
        this.#visits.set(key, { step: step ?? this.#visits.get(key)?.step ?? 1, at: new Date().toISOString() });
    }

    /**
    QUIZ-1186. Moves the steps onto an account. The later visit wins.
    */
    #reassignVisits(fromPlayerId, toPlayerId) {
        const prefix = `${fromPlayerId} `;
        const moving = this.#visits.entries().filter(([key]) => key.startsWith(prefix)).toArray();
        for (const [key, visit] of moving) {
            const destination = this.#key(toPlayerId, key.slice(prefix.length));
            const held = this.#visits.get(destination);
            if (!held || visit.at > held.at) {this.#visits.set(destination, visit);}
            this.#visits.delete(key);
        }
    }

    async markStarted(playerId, lessonId, step) {
        const key = this.#key(playerId, lessonId);
        this.#started.add(key);
        this.#visit(key, step);
    }

    async markCompleted(playerId, lessonId, step) {
        const key = this.#key(playerId, lessonId);
        this.#visit(key, step);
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
    QUIZ-1186. The step opened last in each lesson that was opened.
    */
    async stepsFor(playerId, lessonIds) {
        const opened = lessonIds.filter(id => this.#visits.has(this.#key(playerId, id)));
        return Object.fromEntries(opened.map(id => [id, this.#visits.get(this.#key(playerId, id)).step]));
    }

    /**
    QUIZ-1186. The lesson opened last that is not complete, or null.
    */
    async lastVisit(playerId, lessonIds) {
        const visits = lessonIds.map(lessonId => ({ lessonId, key: this.#key(playerId, lessonId) }));
        const open = visits.filter(({ key }) => this.#visits.has(key) && !this.#completed.has(key));
        const [last] = open.map(({ lessonId, key }) => ({ lessonId, ...this.#visits.get(key) })).toSorted((first, second) => Date.parse(second.at) - Date.parse(first.at));
        return last ? { lessonId: last.lessonId, step: last.step } : absent;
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
        const sets = [this.#started, this.#completed, this.#completedAt, this.#visits];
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
        this.#reassignVisits(fromPlayerId, toPlayerId);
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

    constructor({ connectionString, logger, sql } = {}) {
        const databaseUrl = connectionString ?? process.env.DATABASE_URL;
        this.#sql = sql ?? neon(databaseUrl);
        this.#logger = logger ?? console;
    }

    /**
    Sets the start stamp once. A later visit never moves it. QUIZ-660.
    */
    async markStarted(playerId, lessonId, step = absent) {
        await this.#fallback.markStarted(playerId, lessonId, step);
        try {
            await this.#sql`
                INSERT INTO lesson_progress (player_id, lesson_id, started_at, last_step, visited_at)
                VALUES (${playerId}, ${lessonId}, now(), ${step}, now())
                ON CONFLICT (player_id, lesson_id) DO UPDATE
                    SET started_at = COALESCE(lesson_progress.started_at, now()),
                        last_step = COALESCE(EXCLUDED.last_step, lesson_progress.last_step),
                        visited_at = now()
            `;
        } catch (error) {
            const failure = `[lessons] start write fell back to memory: ${error.message}`;
            this.#logger.error(failure);
        }
    }

    /**
    Sets the completion stamp once, and the start stamp if it is missing.
    */
    async markCompleted(playerId, lessonId, step = absent) {
        await this.#fallback.markCompleted(playerId, lessonId, step);
        try {
            await this.#sql`
                INSERT INTO lesson_progress (player_id, lesson_id, started_at, completed_at, last_step, visited_at)
                VALUES (${playerId}, ${lessonId}, now(), now(), ${step}, now())
                ON CONFLICT (player_id, lesson_id) DO UPDATE
                    SET started_at = COALESCE(lesson_progress.started_at, now()),
                        completed_at = COALESCE(lesson_progress.completed_at, now()),
                        last_step = COALESCE(EXCLUDED.last_step, lesson_progress.last_step),
                        visited_at = now()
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

    /**
    QUIZ-1186. A read that fails answers no steps, so the list uses the step
    this browser remembers.
    */
    async stepsFor(playerId, lessonIds) {
        if (lessonIds.length === 0) {return {};}
        try {
            const rows = await this.#sql`
                SELECT lesson_id, last_step FROM lesson_progress
                WHERE player_id = ${playerId} AND lesson_id = ANY(${lessonIds}) AND last_step IS NOT NULL
            `;
            return Object.fromEntries(rows.map(row => [row.lesson_id, row.last_step]));
        } catch (error) {
            const failure = `[lessons] step read answered nothing: ${error.message}`;
            this.#logger.error(failure);
            return {};
        }
    }

    /**
    QUIZ-1186. The lesson opened last that is not complete, or null. It throws
    when the read fails, because "nothing to continue" would be a wrong answer.
    */
    async lastVisit(playerId, lessonIds) {
        const rows = await this.#sql`
            SELECT lesson_id, COALESCE(last_step, 1) AS step FROM lesson_progress
            WHERE player_id = ${playerId} AND lesson_id = ANY(${lessonIds}) AND completed_at IS NULL
            ORDER BY COALESCE(visited_at, started_at) DESC NULLS LAST LIMIT 1
        `;
        return rows.length > 0 ? { lessonId: rows[0].lesson_id, step: rows[0].step } : absent;
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM lesson_progress WHERE player_id = ${playerId}`;
        } catch (error) {
            const failure = `[lessons] forget failed: ${error.message}`;
            this.#logger.error(failure);
            // QUIZ-1193. A reset must know that rows are left.
            return false;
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
                INSERT INTO lesson_progress (player_id, lesson_id, started_at, completed_at, last_step, visited_at)
                SELECT ${toPlayerId}, lesson_id, started_at, completed_at, last_step, visited_at
                FROM lesson_progress WHERE player_id = ${fromPlayerId}
                ON CONFLICT (player_id, lesson_id) DO UPDATE
                    SET started_at = LEAST(lesson_progress.started_at, EXCLUDED.started_at),
                        completed_at = LEAST(lesson_progress.completed_at, EXCLUDED.completed_at),
                        last_step = CASE
                            WHEN lesson_progress.visited_at IS NULL OR EXCLUDED.visited_at > lesson_progress.visited_at THEN EXCLUDED.last_step
                            ELSE lesson_progress.last_step
                        END,
                        visited_at = GREATEST(lesson_progress.visited_at, EXCLUDED.visited_at)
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
