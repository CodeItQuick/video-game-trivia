const { neon } = require('@neondatabase/serverless');

/**
 * What each player has already been asked, behind one interface so the durable
 * implementation can replace the in-memory one without touching app.js.
 *
 * QUIZ-074. A topic bank holds 40 questions and a sitting serves 10, so without
 * this a bank feels exhausted after two sittings: the second repeats the first.
 *
 * A player is a GUID the browser keeps in localStorage and nothing else. There
 * is no name and no email here, and a player who clears their storage starts
 * again as a stranger, which is the intended way out.
 */
class InMemoryAnsweredQuestions {
    #byPlayer = new Map();
    // QUIZ-079. The keys this player got wrong, which come back.
    #wrong = new Map();
    // QUIZ-128. The keys that have an outcome at all, so accuracy has a
    // denominator: a question recorded and never answered is not evidence.
    #graded = new Map();

    async record(playerId, questionerType, questionKey) {
        const keys = this.#keysFor(playerId, questionerType);
        keys.add(questionKey);
    }

    async markAnswer(playerId, questionerType, questionKey, correct) {
        const wrong = this.#wrongFor(playerId, questionerType);
        if (correct) wrong.delete(questionKey);
        else wrong.add(questionKey);
        this.#setIn(this.#graded, playerId, questionerType).add(questionKey);
    }

    async accuracyFor(playerId, questionerTypes) {
        const accuracy = {};
        for (const questionerType of questionerTypes) {
            const graded = this.#setIn(this.#graded, playerId, questionerType);
            const wrong = this.#wrongFor(playerId, questionerType);
            accuracy[questionerType] = { answered: graded.size, correct: graded.size - wrong.size };
        }
        return accuracy;
    }

    async keysFor(playerId, questionerType) {
        return new Set(this.#keysFor(playerId, questionerType));
    }

    /**
     * The questions this player has answered correctly. QUIZ-146.
     *
     * Graded minus wrong, rather than a fourth map: `markAnswer` already moves
     * a key out of `#wrong` the moment it is answered right, so a third store
     * would be the same fact kept twice.
     */
    async correctKeysFor(playerId, questionerType) {
        const wrong = this.#wrongFor(playerId, questionerType);
        const graded = this.#setIn(this.#graded, playerId, questionerType);
        return new Set([...graded].filter(questionKey => !wrong.has(questionKey)));
    }

    /**
     * How many questions this player has answered correctly, per quiz.
     * QUIZ-147 rates a branch on it, and a role track asks about thirteen at
     * once, so it is one call rather than thirteen.
     */
    async correctCountsFor(playerId, questionerTypes) {
        const counts = {};
        for (const questionerType of questionerTypes) {
            counts[questionerType] = (await this.correctKeysFor(playerId, questionerType)).size;
        }
        return counts;
    }

    /**
     * One correct-answer count per player who has any record on each quiz.
     * QUIZ-151 buckets them into the cohort a branch rating is ranked against.
     *
     * No player is named in what comes back, the way the tier distribution it
     * replaces was also deliberately anonymous.
     */
    async correctCountDistributionsFor(questionerTypes) {
        const wanted = new Set(questionerTypes);
        const byType = Object.fromEntries(questionerTypes.map(type => [type, []]));

        for (const key of this.#graded.keys()) {
            const separator = key.lastIndexOf(' ');
            const playerId = key.slice(0, separator);
            const questionerType = key.slice(separator + 1);
            if (!wanted.has(questionerType)) continue;

            byType[questionerType].push((await this.correctKeysFor(playerId, questionerType)).size);
        }

        return byType;
    }

    async wrongKeysFor(playerId, questionerType) {
        return new Set(this.#wrongFor(playerId, questionerType));
    }

    async forget(playerId) {
        for (const map of [this.#byPlayer, this.#wrong, this.#graded]) {
            for (const key of [...map.keys()]) {
                if (key.startsWith(`${playerId} `)) map.delete(key);
            }
        }
    }

    /**
     * Moves a browser's answered questions onto an account. QUIZ-136.
     *
     * A question the account has already answered stays as the account
     * answered it: that outcome was recorded against the identity that keeps
     * it, and the anonymous copy has less claim to be right.
     */
    async reassign(fromPlayerId, toPlayerId) {
        for (const questionerType of this.#typesFor(fromPlayerId)) {
            // Read before anything moves: it is what the account had answered
            // for itself, and it is what the SQL version's NOT EXISTS checks.
            const alreadyGraded = new Set(this.#setIn(this.#graded, toPlayerId, questionerType));

            for (const map of [this.#byPlayer, this.#wrong, this.#graded]) {
                const source = map.get(`${fromPlayerId} ${questionerType}`);
                map.delete(`${fromPlayerId} ${questionerType}`);
                if (!source) continue;

                const destination = this.#setIn(map, toPlayerId, questionerType);
                for (const questionKey of source) {
                    if (!alreadyGraded.has(questionKey)) destination.add(questionKey);
                }
            }
        }
    }

    /** The quizzes this player has any record against. */
    #typesFor(playerId) {
        const types = new Set();
        for (const map of [this.#byPlayer, this.#wrong, this.#graded]) {
            for (const key of map.keys()) {
                if (key.startsWith(`${playerId} `)) types.add(key.slice(playerId.length + 1));
            }
        }
        return types;
    }

    #keysFor(playerId, questionerType) {
        return this.#setIn(this.#byPlayer, playerId, questionerType);
    }

    #wrongFor(playerId, questionerType) {
        return this.#setIn(this.#wrong, playerId, questionerType);
    }

    #setIn(map, playerId, questionerType) {
        const key = `${playerId} ${questionerType}`;
        const existing = map.get(key);
        if (existing) return existing;

        const keys = new Set();
        map.set(key, keys);
        return keys;
    }
}

/**
 * The durable store. It falls back to memory the same way the results
 * repository does: a suspended Neon project must cost a player their history
 * across processes, never the sitting they are in the middle of.
 *
 * A read that fails answers an empty set rather than the fallback's copy. An
 * empty set repeats questions, which is the behaviour before this ticket; a
 * partial set would hide half a bank for no reason the player can see.
 */
class PostgresAnsweredQuestions {
    #sql;
    #fallback = new InMemoryAnsweredQuestions();
    #logger;

    constructor({ connectionString, logger } = {}) {
        this.#sql = neon(connectionString ?? process.env.DATABASE_URL);
        this.#logger = logger ?? console;
    }

    async record(playerId, questionerType, questionKey) {
        await this.#fallback.record(playerId, questionerType, questionKey);
        try {
            await this.#sql`
                INSERT INTO answered_questions (player_id, questioner_type, question_key)
                VALUES (${playerId}, ${questionerType}, ${questionKey})
                ON CONFLICT DO NOTHING
            `;
        } catch (error) {
            this.#logger.error(`[answered] record fell back to memory: ${error.message}`);
        }
    }

    async markAnswer(playerId, questionerType, questionKey, correct) {
        await this.#fallback.markAnswer(playerId, questionerType, questionKey, correct);
        try {
            await this.#sql`
                UPDATE answered_questions SET correct = ${correct}
                WHERE player_id = ${playerId}
                  AND questioner_type = ${questionerType}
                  AND question_key = ${questionKey}
            `;
        } catch (error) {
            this.#logger.error(`[answered] outcome fell back to memory: ${error.message}`);
        }
    }

    /**
     * The questions this player got wrong. A failed read answers an empty set
     * rather than the fallback's copy, the same way keysFor does: nothing comes
     * back, which is the behaviour before QUIZ-079, and never a queue built out
     * of half the data.
     */
    async wrongKeysFor(playerId, questionerType) {
        try {
            const rows = await this.#sql`
                SELECT question_key FROM answered_questions
                WHERE player_id = ${playerId}
                  AND questioner_type = ${questionerType}
                  AND correct IS FALSE
            `;
            return new Set(rows.map(row => row.question_key));
        } catch (error) {
            this.#logger.error(`[answered] wrong-answer read answered none: ${error.message}`);
            return new Set();
        }
    }

    /**
     * How many questions this player has answered per quiz, and how many they
     * got right. QUIZ-128.
     *
     * Rows written before migration 006 carry a null outcome and are counted
     * neither way, because a null is not a wrong answer. A read that fails
     * answers nothing rather than a partial count, which reads as "no accuracy
     * known" and leaves the tier-only rating in place.
     */
    async accuracyFor(playerId, questionerTypes) {
        const empty = Object.fromEntries(
            questionerTypes.map(type => [type, { answered: 0, correct: 0 }])
        );
        if (questionerTypes.length === 0) return {};

        try {
            const rows = await this.#sql`
                SELECT questioner_type,
                       count(*) FILTER (WHERE correct IS TRUE)::int AS correct,
                       count(*) FILTER (WHERE correct IS NOT NULL)::int AS answered
                FROM answered_questions
                WHERE player_id = ${playerId} AND questioner_type = ANY(${questionerTypes})
                GROUP BY questioner_type
            `;
            const accuracy = { ...empty };
            for (const row of rows) {
                accuracy[row.questioner_type] = { answered: row.answered, correct: row.correct };
            }
            return accuracy;
        } catch (error) {
            this.#logger.error(`[answered] accuracy read answered nothing: ${error.message}`);
            return empty;
        }
    }

    async keysFor(playerId, questionerType) {
        try {
            const rows = await this.#sql`
                SELECT question_key FROM answered_questions
                WHERE player_id = ${playerId} AND questioner_type = ${questionerType}
            `;
            return new Set(rows.map(row => row.question_key));
        } catch (error) {
            this.#logger.error(`[answered] read fell back to memory: ${error.message}`);
            return this.#fallback.keysFor(playerId, questionerType);
        }
    }

    /**
     * The questions this player has answered correctly. QUIZ-146.
     *
     * A read that fails answers an empty set, the same way `keysFor` and
     * `wrongKeysFor` do. Nothing is filtered out, so the player meets questions
     * they have already retired. That repeats work; a partial set would hide
     * the rest of the bank instead.
     */
    async correctKeysFor(playerId, questionerType) {
        try {
            const rows = await this.#sql`
                SELECT question_key FROM answered_questions
                WHERE player_id = ${playerId}
                  AND questioner_type = ${questionerType}
                  AND correct IS TRUE
            `;
            return new Set(rows.map(row => row.question_key));
        } catch (error) {
            this.#logger.error(`[answered] correct-answer read answered none: ${error.message}`);
            return new Set();
        }
    }

    /**
     * How many questions this player has answered correctly, per quiz.
     * QUIZ-147 rates a branch on it, and a role track asks about thirteen at
     * once, so it is one query rather than thirteen.
     *
     * A read that fails answers zero for every quiz. That rates a player as not
     * started, which is what a missing history has always looked like; a
     * partial count would rate them below where they are.
     */
    async correctCountsFor(playerId, questionerTypes) {
        const empty = Object.fromEntries(questionerTypes.map(type => [type, 0]));
        if (questionerTypes.length === 0) return {};

        try {
            const rows = await this.#sql`
                SELECT questioner_type, count(*)::int AS correct
                FROM answered_questions
                WHERE player_id = ${playerId}
                  AND questioner_type = ANY(${questionerTypes})
                  AND correct IS TRUE
                GROUP BY questioner_type
            `;
            const counts = { ...empty };
            for (const row of rows) counts[row.questioner_type] = row.correct;
            return counts;
        } catch (error) {
            this.#logger.error(`[answered] correct-count read answered nothing: ${error.message}`);
            return empty;
        }
    }

    /**
     * One correct-answer count per player who has any record on each quiz.
     * QUIZ-151 buckets them into the cohort a branch rating is ranked against.
     *
     * The player id is grouped by and then dropped, so no player leaves the
     * store with the counts. A read that fails answers no counts, which reads
     * as a cohort too small to rank against rather than a rank built on
     * nothing.
     */
    async correctCountDistributionsFor(questionerTypes) {
        const empty = Object.fromEntries(questionerTypes.map(type => [type, []]));
        if (questionerTypes.length === 0) return {};

        try {
            const rows = await this.#sql`
                SELECT questioner_type,
                       count(*) FILTER (WHERE correct IS TRUE)::int AS correct
                FROM answered_questions
                WHERE questioner_type = ANY(${questionerTypes})
                GROUP BY questioner_type, player_id
            `;
            const counts = { ...empty };
            for (const row of rows) counts[row.questioner_type] = [...counts[row.questioner_type], row.correct];
            return counts;
        } catch (error) {
            this.#logger.error(`[answered] cohort read answered nothing: ${error.message}`);
            return empty;
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM answered_questions WHERE player_id = ${playerId}`;
        } catch (error) {
            this.#logger.error(`[answered] forget failed: ${error.message}`);
        }
    }

    /** Moves a browser's answered questions onto an account. QUIZ-136. */
    async reassign(fromPlayerId, toPlayerId) {
        await this.#fallback.reassign(fromPlayerId, toPlayerId);
        try {
            // The primary key is (player_id, questioner_type, question_key), so
            // a question the account already answered blocks the move. The
            // account keeps its own row and the anonymous one is deleted below.
            await this.#sql`
                UPDATE answered_questions SET player_id = ${toPlayerId}
                WHERE player_id = ${fromPlayerId}
                  AND NOT EXISTS (
                      SELECT 1 FROM answered_questions mine
                      WHERE mine.player_id = ${toPlayerId}
                        AND mine.questioner_type = answered_questions.questioner_type
                        AND mine.question_key = answered_questions.question_key
                  )
            `;
            await this.#sql`DELETE FROM answered_questions WHERE player_id = ${fromPlayerId}`;
        } catch (error) {
            this.#logger.error(`[answered] reassign failed: ${error.message}`);
        }
    }
}

// One per process, not one per app, so a test that builds a second app to stand
// for a second instance sees the same history. See session-snapshots.js.
const sharedMemory = new InMemoryAnsweredQuestions();

/** Postgres when DATABASE_URL names one, memory otherwise. */
function createAnsweredQuestions({ logger } = {}) {
    if (!process.env.DATABASE_URL) return sharedMemory;
    return new PostgresAnsweredQuestions({ logger });
}

module.exports = { InMemoryAnsweredQuestions, PostgresAnsweredQuestions, createAnsweredQuestions };
