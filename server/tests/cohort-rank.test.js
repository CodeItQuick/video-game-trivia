import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { readyApp } from './support/app.js';
import { playToGameOver, startSitting } from './support/sittings.js';

/**
 * QUIZ-077. A finished quiz says whether that score is normal, and says
 * nothing at all until enough real plays have been recorded to answer.
 *
 * The threshold is two here rather than the twenty the server defaults to, so
 * a test can stand on both sides of it in four sittings.
 */
const THRESHOLD = 2;
let app;

beforeEach(async () => {
    process.env.COHORT_MIN_PLAYS = String(THRESHOLD);
    app = (await readyApp()).fastify;
});

afterEach(() => {
    delete process.env.COHORT_MIN_PLAYS;
});

const cohortAfterSitting = async (questionerType) => {
    const sessionId = await playToGameOver(app, questionerType);
    const res = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` });
    return JSON.parse(res.body).cohort;
};

describe('a score against the cohort that played the same bank', () => {
    it('is not compared while the bank holds fewer plays than the threshold', async () => {
        const cohort = await cohortAfterSitting('dsa');

        expect(cohort).toEqual({ plays: 1, percentile: null, threshold: THRESHOLD });
    });

    it('counts the plays it holds, so a screen can say how far off the comparison is', async () => {
        await cohortAfterSitting('agile');

        expect((await cohortAfterSitting('agile')).plays).toBe(2);
    });

    it('is ranked against real plays once the threshold is met', async () => {
        await cohortAfterSitting('security');

        const cohort = await cohortAfterSitting('security');

        expect(cohort.percentile).toBeGreaterThanOrEqual(0);
        expect(cohort.percentile).toBeLessThanOrEqual(100);
    });

    it("keeps one bank's plays out of another's", async () => {
        await cohortAfterSitting('devops');
        await cohortAfterSitting('devops');

        expect((await cohortAfterSitting('system-design')).plays).toBe(1);
    });

    it('says nothing about a sitting that is not finished', async () => {
        const sessionId = await startSitting(app, 'dsa');

        const res = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` });

        expect(JSON.parse(res.body).cohort).toBeNull();
    });
});
