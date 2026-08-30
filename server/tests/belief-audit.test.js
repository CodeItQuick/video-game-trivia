import { describe, it, expect, beforeEach } from 'vitest';
import { readyApp } from './support/app.js';
import { playToGameOver, startSitting } from './support/sittings.js';

/**
 * QUIZ-082. A finished run tells a player which of their wrong answers were
 * the widely held belief rather than the measured one.
 *
 * A sitting answers a fixed index against a shuffled ordering, so which
 * questions come out wrong varies. These assert the audit's shape and its
 * relationship to the run, never a particular claim.
 */
let app;

beforeEach(async () => {
    app = (await readyApp()).fastify;
});

const statisticsOf = async (sessionId) =>
    JSON.parse((await app.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` })).body);

describe('the belief audit', () => {
    it('lists no more entries than the run got wrong', async () => {
        const sessionId = await playToGameOver(app, 'security');

        const stats = await statisticsOf(sessionId);

        expect(stats.beliefAudit.length).toBeLessThanOrEqual(stats.incorrectAnswers);
    });

    it('names the measured claim and its sources beside each folklore one', async () => {
        const sessionId = await playToGameOver(app, 'security');

        for (const entry of (await statisticsOf(sessionId)).beliefAudit) {
            expect(entry.folklore.length).toBeGreaterThan(0);
            expect(entry.question.length).toBeGreaterThan(0);
            expect(Array.isArray(entry.sources)).toBe(true);
        }
    });

    it('is an empty list, not a missing one, for a researched run with no folklore wrong', async () => {
        const sessionId = await playToGameOver(app, 'security');

        expect(Array.isArray((await statisticsOf(sessionId)).beliefAudit)).toBe(true);
    });

    it('says nothing at all about a bank that cites no research', async () => {
        const sessionId = await playToGameOver(app, 'developer');

        expect((await statisticsOf(sessionId)).beliefAudit).toBeNull();
    });

    it('says nothing about a sitting with no answers yet', async () => {
        const sessionId = await startSitting(app, 'security');

        expect((await statisticsOf(sessionId)).beliefAudit).toBeNull();
    });
});
