const { neon } = require('@neondatabase/serverless');
const { absent } = require('./absent.json');

/**
What each player has already been asked, behind one interface so the durable
implementation can replace the in-memory one without touching app.js.

QUIZ-074. A topic bank holds 40 questions and a sitting serves 10, so without
this a bank feels exhausted after two sittings: the second repeats the first.

A player is a GUID the browser keeps in localStorage and nothing else. There
is no name and no email here, and a player who clears their storage starts
again as a stranger, which is the intended way out.
*/
class InMemoryAnsweredQuestions {
    #byPlayer = new Map();
    // QUIZ-079. The keys this player got wrong, which come back.
    #wrong = new Map();
    // QUIZ-128. The keys that have an outcome at all, so accuracy has a
    // denominator: a question recorded and never answered is not evidence.
    #graded = new Map();

    /**
    The quizzes this player has any record against.
    */
    #typesFor(playerId) {
        const types = new Set();
        const stores = [this.#byPlayer, this.#wrong, this.#graded];
        const prefix = `${playerId} `;
        const typeStart = playerId.length + 1;
        for (const map of stores) {
            const storeKeys = map.keys();
            for (const key of storeKeys) {
                const isPlayerKey = key.startsWith(prefix);
                if (!isPlayerKey) {continue;}
                const type = key.slice(typeStart);
                types.add(type);
            }
        }
        return types;
    }

    #keysFor(playerId, questionerType) {
        const keys = this.#setIn(this.#byPlayer, playerId, questionerType);
        return keys;
    }

    #wrongFor(playerId, questionerType) {
        const wrongKeys = this.#setIn(this.#wrong, playerId, questionerType);
        return wrongKeys;
    }

    #setIn(map, playerId, questionerType) {
        const key = `${playerId} ${questionerType}`;
        const existing = map.get(key);
        if (existing) {return existing;}

        const keys = new Set();
        map.set(key, keys);
        return keys;
    }

    async record(playerId, questionerType, questionKey) {
        const keys = this.#keysFor(playerId, questionerType);
        keys.add(questionKey);
    }

    /**
    Records how the question went, and answers how it went last time.

    The previous outcome is `true`, `false`, or null when this player has
    never been graded on the question. QUIZ-150 needs it: a question counts
    once by its latest outcome, so answering it right after getting it wrong
    moves branch progress by twice the question's MMR, and answering it the
    same way twice moves nothing.
    */
    async markAnswer(playerId, questionerType, questionKey, correct) {
        const wrong = this.#wrongFor(playerId, questionerType);
        const graded = this.#setIn(this.#graded, playerId, questionerType);

        const previous = graded.has(questionKey) ? !wrong.has(questionKey) : absent;

        if (correct) {wrong.delete(questionKey);}
        else {wrong.add(questionKey);}
        graded.add(questionKey);

        return previous;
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
        const keys = this.#keysFor(playerId, questionerType);
        const keysCopy = new Set(keys);
        return keysCopy;
    }

    async wrongKeysFor(playerId, questionerType) {
        const wrongKeys = this.#wrongFor(playerId, questionerType);
        const wrongKeysCopy = new Set(wrongKeys);
        return wrongKeysCopy;
    }

    async forget(playerId) {
        const stores = [this.#byPlayer, this.#wrong, this.#graded];
        const prefix = `${playerId} `;
        for (const map of stores) {
            const storeKeys = map.keys();
            for (const key of storeKeys) {
                const isPlayerKey = key.startsWith(prefix);
                if (isPlayerKey) {map.delete(key);}
            }
        }
    }

    /**
    Moves a browser's answered questions onto an account. QUIZ-136.

    A question the account has already answered stays as the account
    answered it: that outcome was recorded against the identity that keeps
    it, and the anonymous copy has less claim to be right.
    */
    async reassign(fromPlayerId, toPlayerId) {
        const fromTypes = this.#typesFor(fromPlayerId);
        const stores = [this.#byPlayer, this.#wrong, this.#graded];
        for (const questionerType of fromTypes) {
            // Read before anything moves: it is what the account had answered
            // for itself, and it is what the SQL version's NOT EXISTS checks.
            const accountGraded = this.#setIn(this.#graded, toPlayerId, questionerType);
            const alreadyGraded = new Set(accountGraded);
            const fromKey = `${fromPlayerId} ${questionerType}`;

            for (const map of stores) {
                const source = map.get(fromKey);
                map.delete(fromKey);
                if (!source) {continue;}

                const destination = this.#setIn(map, toPlayerId, questionerType);
                for (const questionKey of source) {
                    if (!alreadyGraded.has(questionKey)) {destination.add(questionKey);}
                }
            }
        }
    }
}

/**
The durable store. It falls back to memory the same way the results
repository does: a suspended Neon project must cost a player their history
across processes, never the sitting they are in the middle of.

A read that fails answers an empty set rather than the fallback's copy. An
empty set repeats questions, which is the behaviour before this ticket; a
partial set would hide half a bank for no reason the player can see.
*/
class PostgresAnsweredQuestions {
    #sql;
    #fallback = new InMemoryAnsweredQuestions();
    #logger;

    constructor({ connectionString, logger } = {}) {
        const databaseUrl = connectionString ?? process.env.DATABASE_URL;
        this.#sql = neon(databaseUrl);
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
            const failure = `[answered] record fell back to memory: ${error.message}`;
            this.#logger.error(failure);
        }
    }

    /**
    Records the outcome and answers the one it replaced. QUIZ-150.

    The previous value is read in the same statement that overwrites it, so
    two requests cannot both read "never graded" and both credit the same
    question. A read that fails answers the fallback's value rather than
    null: null means "never graded" and would credit the question twice.
    */
    async markAnswer(playerId, questionerType, questionKey, correct) {
        const remembered = await this.#fallback.markAnswer(playerId, questionerType, questionKey, correct);
        try {
            const rows = await this.#sql`
                WITH previous AS (
                    SELECT correct FROM answered_questions
                    WHERE player_id = ${playerId}
                      AND questioner_type = ${questionerType}
                      AND question_key = ${questionKey}
                )
                UPDATE answered_questions SET correct = ${correct}
                WHERE player_id = ${playerId}
                  AND questioner_type = ${questionerType}
                  AND question_key = ${questionKey}
                RETURNING (SELECT correct FROM previous) AS previous
            `;
            return rows.length > 0 ? rows[0].previous : absent;
        } catch (error) {
            const failure = `[answered] outcome fell back to memory: ${error.message}`;
            this.#logger.error(failure);
            return remembered;
        }
    }

    /**
    The questions this player got wrong. A failed read answers an empty set
    rather than the fallback's copy, the same way keysFor does: nothing comes
    back, which is the behaviour before QUIZ-079, and never a queue built out
    of half the data.
    */
    async wrongKeysFor(playerId, questionerType) {
        try {
            const rows = await this.#sql`
                SELECT question_key FROM answered_questions
                WHERE player_id = ${playerId}
                  AND questioner_type = ${questionerType}
                  AND correct IS FALSE
            `;
            const wrongKeys = rows.map(row => row.question_key);
            const wrongKeySet = new Set(wrongKeys);
            return wrongKeySet;
        } catch (error) {
            const failure = `[answered] wrong-answer read answered none: ${error.message}`;
            this.#logger.error(failure);
            const noKeys = new Set();
            return noKeys;
        }
    }

    /**
    How many questions this player has answered per quiz, and how many they
    got right. QUIZ-128.

    Rows written before migration 006 carry a null outcome and are counted
    neither way, because a null is not a wrong answer. A read that fails
    answers nothing rather than a partial count, which reads as "no accuracy
    known" and leaves the tier-only rating in place.
    */
    async accuracyFor(playerId, questionerTypes) {
        if (questionerTypes.length === 0) {return {};}
        const emptyEntries = questionerTypes.map(type => [type, { answered: 0, correct: 0 }]);
        const empty = Object.fromEntries(emptyEntries);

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
            const failure = `[answered] accuracy read answered nothing: ${error.message}`;
            this.#logger.error(failure);
            return empty;
        }
    }

    async keysFor(playerId, questionerType) {
        try {
            const rows = await this.#sql`
                SELECT question_key FROM answered_questions
                WHERE player_id = ${playerId} AND questioner_type = ${questionerType}
            `;
            const keys = rows.map(row => row.question_key);
            const keySet = new Set(keys);
            return keySet;
        } catch (error) {
            const failure = `[answered] read fell back to memory: ${error.message}`;
            this.#logger.error(failure);
            const rememberedKeys = this.#fallback.keysFor(playerId, questionerType);
            return rememberedKeys;
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM answered_questions WHERE player_id = ${playerId}`;
        } catch (error) {
            const failure = `[answered] forget failed: ${error.message}`;
            this.#logger.error(failure);
            // QUIZ-1193. A reset must know that rows are left.
            return false;
        }
    }

    /**
    Moves a browser's answered questions onto an account. QUIZ-136.
    */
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
            const failure = `[answered] reassign failed: ${error.message}`;
            this.#logger.error(failure);
        }
    }
}

// One per process, not one per app, so a test that builds a second app to stand
// for a second instance sees the same history. See session-snapshots.js.
const sharedMemory = new InMemoryAnsweredQuestions();

/**
Postgres when DATABASE_URL names one, memory otherwise.
*/
function createAnsweredQuestions({ logger } = {}) {
    if (!process.env.DATABASE_URL) {
        return sharedMemory;
    }
    const postgresAnswered = new PostgresAnsweredQuestions({ logger });
    return postgresAnswered;
}

module.exports = { InMemoryAnsweredQuestions, PostgresAnsweredQuestions, createAnsweredQuestions };
