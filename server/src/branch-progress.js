const { neon } = require('@neondatabase/serverless');

/**
The net MMR a player has earned on one branch. QUIZ-150.

Behind the same interface as `player-tier.js`, so the durable implementation
replaces the in-memory one without touching app.js.

Progress moves by a delta per answer rather than being recomputed from
`answered_questions`, which holds the rows it could be derived from. A
question key is a hash of the question's wording and this project rewords
questions, so a derived total falls the moment somebody sharpens one. See
docs/adr/0001-store-branch-progress-rather-than-derive-it.md.

Progress never falls below zero: a wrong answer subtracts only what is there
to subtract, so a player at the floor who answers correctly moves at once.
Completion is stored separately and never cleared, because progress is live
and may fall after a branch has been finished.
*/

/**
What one answer is worth to a branch, given how the same question went last
time. QUIZ-150.

A question counts once, by its latest outcome. So the delta is the difference
between what it contributes now and what it contributed before:

| previous | now     | delta   |
|----------|---------|---------|
| null     | right   | `+mmr`  |
| null     | wrong   | `-mmr`  |
| wrong    | right   | `+2mmr` |
| right    | wrong   | `-2mmr` |
| right    | right   | 0       |
| wrong    | wrong   | 0       |

The doubled swing is the point of QUIZ-079: a question the player got wrong,
read the explanation for, and then answered right is worth the penalty back
as well as the credit.
*/
function progressDelta({ correct, previous, questionMmr }) {
    const now = correct ? questionMmr : -questionMmr;
    const isFirstAnswer = previous === null || previous === undefined;
    if (isFirstAnswer) {return now;}
    const before = previous ? questionMmr : -questionMmr;
    return now - before;
}

class InMemoryBranchProgress {
    #progress = new Map();
    #completed = new Set();

    #key(playerId, questionerType) {
        return `${playerId} ${questionerType}`;
    }

    /**
    Moves progress by `delta`, floored at zero. Answers the new value.
    */
    async add(playerId, questionerType, delta) {
        const key = this.#key(playerId, questionerType);
        const current = this.#progress.get(key) ?? 0;
        const moved = current + delta;
        const next = Math.max(0, moved);
        this.#progress.set(key, next);
        return next;
    }

    async progressFor(playerId, questionerType) {
        const key = this.#key(playerId, questionerType);
        const progress = this.#progress.get(key) ?? 0;
        return progress;
    }

    /**
    Progress and completion for a set of quizzes at once. A role track asks
    about thirteen branches, and thirteen round trips is the wrong shape.
    */
    async progressesFor(playerId, questionerTypes) {
        const entries = questionerTypes.map(type => {
            const key = this.#key(playerId, type);
            const progress = this.#progress.get(key) ?? 0;
            const isComplete = this.#completed.has(key);
            return [type, { progress, complete: isComplete }];
        });
        const progresses = Object.fromEntries(entries);
        return progresses;
    }

    /**
    Marks a branch complete. Completion is permanent once reached.
    */
    async markComplete(playerId, questionerType) {
        const key = this.#key(playerId, questionerType);
        this.#completed.add(key);
    }

    async forget(playerId) {
        const prefix = `${playerId} `;
        const progressKeys = this.#progress.keys();
        for (const key of progressKeys) {
            const isPlayerKey = key.startsWith(prefix);
            if (isPlayerKey) {this.#progress.delete(key);}
        }
        for (const key of this.#completed) {
            const isPlayerKey = key.startsWith(prefix);
            if (isPlayerKey) {this.#completed.delete(key);}
        }
    }

    /**
    Moves a browser's progress onto an account. QUIZ-136.
    */
    async reassign(fromPlayerId, toPlayerId) {
        const prefix = `${fromPlayerId} `;
        const typeStart = fromPlayerId.length + 1;
        // The loop adds to the map it walks, so it walks a copy.
        const progressCopy = new Map(this.#progress);
        for (const [key, value] of progressCopy) {
            const isFromKey = key.startsWith(prefix);
            if (!isFromKey) {continue;}
            const questionerType = key.slice(typeStart);
            const destination = this.#key(toPlayerId, questionerType);
            // The account keeps its own row, the same rule the tier store uses.
            if (!this.#progress.has(destination)) {this.#progress.set(destination, value);}
            this.#progress.delete(key);
        }
        // The loop adds to the set it walks, so it walks a copy.
        const completedCopy = new Set(this.#completed);
        for (const key of completedCopy) {
            const isFromKey = key.startsWith(prefix);
            if (!isFromKey) {continue;}
            const questionerType = key.slice(typeStart);
            const destination = this.#key(toPlayerId, questionerType);
            this.#completed.add(destination);
            this.#completed.delete(key);
        }
    }
}

/**
The durable store. A read that fails answers zero progress rather than the
fallback's copy, for the reason `player-tier.js` gives: a figure built on
half the data would rate a player somewhere they never reached, and zero
reads as a branch not yet started.
*/
class PostgresBranchProgress {
    #sql;
    #fallback = new InMemoryBranchProgress();
    #logger;

    constructor({ connectionString, logger } = {}) {
        const databaseUrl = connectionString ?? process.env.DATABASE_URL;
        this.#sql = neon(databaseUrl);
        this.#logger = logger ?? console;
    }

    async add(playerId, questionerType, delta) {
        const remembered = await this.#fallback.add(playerId, questionerType, delta);
        try {
            // GREATEST floors the sum at zero in the same statement that writes
            // it, so two concurrent answers cannot drive it negative between a
            // read and a write.
            const rows = await this.#sql`
                INSERT INTO branch_progress (player_id, questioner_type, progress, updated_at)
                VALUES (${playerId}, ${questionerType}, GREATEST(0, ${delta}), now())
                ON CONFLICT (player_id, questioner_type) DO UPDATE
                    SET progress = GREATEST(0, branch_progress.progress + ${delta}),
                        updated_at = now()
                RETURNING progress
            `;
            return rows[0]?.progress ?? remembered;
        } catch (error) {
            const failure = `[progress] write fell back to memory: ${error.message}`;
            this.#logger.error(failure);
            return remembered;
        }
    }

    async progressFor(playerId, questionerType) {
        try {
            const rows = await this.#sql`
                SELECT progress FROM branch_progress
                WHERE player_id = ${playerId} AND questioner_type = ${questionerType}
            `;
            return rows[0]?.progress ?? 0;
        } catch (error) {
            const failure = `[progress] read answered nothing: ${error.message}`;
            this.#logger.error(failure);
            return 0;
        }
    }

    async progressesFor(playerId, questionerTypes) {
        if (questionerTypes.length === 0) {return {};}
        const emptyEntries = questionerTypes.map(type => [type, { progress: 0, complete: false }]);
        const empty = Object.fromEntries(emptyEntries);

        try {
            const rows = await this.#sql`
                SELECT questioner_type, progress, completed_at FROM branch_progress
                WHERE player_id = ${playerId} AND questioner_type = ANY(${questionerTypes})
            `;
            const found = { ...empty };
            for (const row of rows) {
                found[row.questioner_type] = {
                    progress: row.progress,
                    complete: row.completed_at !== null
                };
            }
            return found;
        } catch (error) {
            const failure = `[progress] batch read answered nothing: ${error.message}`;
            this.#logger.error(failure);
            return empty;
        }
    }

    /**
    Sets the completion stamp once. A later call never clears or moves it.
    */
    async markComplete(playerId, questionerType) {
        await this.#fallback.markComplete(playerId, questionerType);
        try {
            await this.#sql`
                UPDATE branch_progress SET completed_at = now()
                WHERE player_id = ${playerId}
                  AND questioner_type = ${questionerType}
                  AND completed_at IS NULL
            `;
        } catch (error) {
            const failure = `[progress] completion write failed: ${error.message}`;
            this.#logger.error(failure);
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM branch_progress WHERE player_id = ${playerId}`;
        } catch (error) {
            const failure = `[progress] forget failed: ${error.message}`;
            this.#logger.error(failure);
            // QUIZ-1193. A reset must know that rows are left.
            return false;
        }
    }

    async reassign(fromPlayerId, toPlayerId) {
        await this.#fallback.reassign(fromPlayerId, toPlayerId);
        try {
            // The primary key blocks a move onto a row the account already has,
            // so the account keeps its own and the anonymous row is deleted.
            await this.#sql`
                UPDATE branch_progress SET player_id = ${toPlayerId}
                WHERE player_id = ${fromPlayerId}
                  AND questioner_type NOT IN (
                      SELECT questioner_type FROM branch_progress WHERE player_id = ${toPlayerId}
                  )
            `;
            await this.#sql`DELETE FROM branch_progress WHERE player_id = ${fromPlayerId}`;
        } catch (error) {
            const failure = `[progress] reassign failed: ${error.message}`;
            this.#logger.error(failure);
        }
    }
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryBranchProgress();

/**
Postgres when DATABASE_URL names one, memory otherwise.
*/
function createBranchProgress({ logger } = {}) {
    if (!process.env.DATABASE_URL) {
        return sharedMemory;
    }
    const postgresProgress = new PostgresBranchProgress({ logger });
    return postgresProgress;
}

module.exports = {
    progressDelta,
    InMemoryBranchProgress,
    PostgresBranchProgress,
    createBranchProgress
};
