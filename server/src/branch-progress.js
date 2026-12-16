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
    if (previous === null || previous === undefined) {return now;}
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
        const next = Math.max(0, (this.#progress.get(key) ?? 0) + delta);
        this.#progress.set(key, next);
        return next;
    }

    async progressFor(playerId, questionerType) {
        return this.#progress.get(this.#key(playerId, questionerType)) ?? 0;
    }

    /**
    Progress and completion for a set of quizzes at once. A role track asks
    about thirteen branches, and thirteen round trips is the wrong shape.
    */
    async progressesFor(playerId, questionerTypes) {
        return Object.fromEntries(questionerTypes.map(type => [type, {
            progress: this.#progress.get(this.#key(playerId, type)) ?? 0,
            complete: this.#completed.has(this.#key(playerId, type))
        }]));
    }

    /**
    Marks a branch complete. Completion is permanent once reached.
    */
    async markComplete(playerId, questionerType) {
        this.#completed.add(this.#key(playerId, questionerType));
    }

    async forget(playerId) {
        for (const key of this.#progress.keys()) {
            if (key.startsWith(`${playerId} `)) {this.#progress.delete(key);}
        }
        for (const key of this.#completed) {
            if (key.startsWith(`${playerId} `)) {this.#completed.delete(key);}
        }
    }

    /**
    Moves a browser's progress onto an account. QUIZ-136.
    */
    async reassign(fromPlayerId, toPlayerId) {
        // The loop adds to the map it walks, so it walks a copy.
        // eslint-disable-next-line unicorn/no-useless-spread
        for (const [key, value] of [...this.#progress]) {
            if (!key.startsWith(`${fromPlayerId} `)) {continue;}
            const questionerType = key.slice(fromPlayerId.length + 1);
            const destination = this.#key(toPlayerId, questionerType);
            // The account keeps its own row, the same rule the tier store uses.
            if (!this.#progress.has(destination)) {this.#progress.set(destination, value);}
            this.#progress.delete(key);
        }
        // The loop adds to the set it walks, so it walks a copy.
        // eslint-disable-next-line unicorn/no-useless-spread
        for (const key of [...this.#completed]) {
            if (!key.startsWith(`${fromPlayerId} `)) {continue;}
            const questionerType = key.slice(fromPlayerId.length + 1);
            this.#completed.add(this.#key(toPlayerId, questionerType));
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
        this.#sql = neon(connectionString ?? process.env.DATABASE_URL);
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
            this.#logger.error(`[progress] write fell back to memory: ${error.message}`);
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
            this.#logger.error(`[progress] read answered nothing: ${error.message}`);
            return 0;
        }
    }

    async progressesFor(playerId, questionerTypes) {
        const empty = Object.fromEntries(
            questionerTypes.map(type => [type, { progress: 0, complete: false }])
        );
        if (questionerTypes.length === 0) {return {};}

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
            this.#logger.error(`[progress] batch read answered nothing: ${error.message}`);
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
            this.#logger.error(`[progress] completion write failed: ${error.message}`);
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM branch_progress WHERE player_id = ${playerId}`;
        } catch (error) {
            this.#logger.error(`[progress] forget failed: ${error.message}`);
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
            this.#logger.error(`[progress] reassign failed: ${error.message}`);
        }
    }
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryBranchProgress();

/**
Postgres when DATABASE_URL names one, memory otherwise.
*/
function createBranchProgress({ logger } = {}) {
    return process.env.DATABASE_URL ? new PostgresBranchProgress({ logger }) : sharedMemory;
}

module.exports = {
    progressDelta,
    InMemoryBranchProgress,
    PostgresBranchProgress,
    createBranchProgress
};
