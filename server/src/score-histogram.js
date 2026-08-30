const { neon } = require('@neondatabase/serverless');

/**
 * How many finished sittings scored what, per quiz. QUIZ-077.
 *
 * A counter, not an identity. Nothing here names a player, a session or a
 * time, so the ranking a player reads costs none of the persistence this epic
 * spent on the history behind it.
 */
class InMemoryScoreHistogram {
    #byQuiz = new Map();

    async record(questionerType, score) {
        const counts = this.#countsFor(questionerType);
        counts[score] = (counts[score] ?? 0) + 1;
    }

    async countsFor(questionerType) {
        return { ...this.#countsFor(questionerType) };
    }

    #countsFor(questionerType) {
        const existing = this.#byQuiz.get(questionerType);
        if (existing) return existing;

        const counts = {};
        this.#byQuiz.set(questionerType, counts);
        return counts;
    }
}

/**
 * The durable store. A read that fails answers an empty histogram rather than
 * the fallback's copy: no plays means no comparison is shown, which is what
 * every quiz looks like before it has been played, and it is honest. A partial
 * histogram would rank a player against a number nobody measured.
 */
class PostgresScoreHistogram {
    #sql;
    #fallback = new InMemoryScoreHistogram();
    #logger;

    constructor({ connectionString, logger } = {}) {
        this.#sql = neon(connectionString ?? process.env.DATABASE_URL);
        this.#logger = logger ?? console;
    }

    async record(questionerType, score) {
        await this.#fallback.record(questionerType, score);
        try {
            await this.#sql`
                INSERT INTO score_histogram (questioner_type, score, plays)
                VALUES (${questionerType}, ${score}, 1)
                ON CONFLICT (questioner_type, score)
                DO UPDATE SET plays = score_histogram.plays + 1
            `;
        } catch (error) {
            this.#logger.error(`[histogram] record fell back to memory: ${error.message}`);
        }
    }

    async countsFor(questionerType) {
        try {
            const rows = await this.#sql`
                SELECT score, plays FROM score_histogram WHERE questioner_type = ${questionerType}
            `;
            return Object.fromEntries(rows.map(row => [row.score, Number(row.plays)]));
        } catch (error) {
            this.#logger.error(`[histogram] read answered no plays: ${error.message}`);
            return {};
        }
    }
}

// One per process, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryScoreHistogram();

/** Postgres when DATABASE_URL names one, memory otherwise. */
function createScoreHistogram({ logger } = {}) {
    if (!process.env.DATABASE_URL) return sharedMemory;
    return new PostgresScoreHistogram({ logger });
}

module.exports = { InMemoryScoreHistogram, PostgresScoreHistogram, createScoreHistogram };
