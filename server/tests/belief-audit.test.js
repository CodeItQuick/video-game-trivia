import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { playToGameOver, startSitting } from './support/sittings.js';
import { seededRandom } from './support/random.js';

/**
QUIZ-082. A finished run tells a player which of their wrong answers were
the widely held belief rather than the measured one.

A sitting answers a fixed index against a shuffled ordering, so which
questions come out wrong varies. A test that needs entries, or none, seeds
the shuffle. These assert the audit's shape and its relationship to the run,
never a particular claim.
*/
// Seeded security sittings, read on 2026-12-25 with the spy after readyApp():
// seed 1 audits 1 wrong answer, seed 5 audits none. A bank edit or a new draw can move these.
const SOME_FOLKLORE_WRONG = 1;
const NO_FOLKLORE_WRONG = 5;
// A fresh app for each test, read through this holder.
const server = {};

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
});

afterEach(() => vi.restoreAllMocks());

const statisticsOf = async (sessionId) => {
    const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${sessionId}` };
    const response = await server.app.inject(statisticsRequest);
    const statistics = JSON.parse(response.body);
    return statistics;
};

describe('the belief audit', () => {
    it('lists no more entries than the run got wrong', async () => {
        const sessionId = await playToGameOver(server.app,'security');

        const stats = await statisticsOf(sessionId);

        expect(stats.beliefAudit.length).toBeLessThanOrEqual(stats.incorrectAnswers);
    });

    it('names the measured claim and its sources beside each folklore one', async () => {
        const randomSpy = vi.spyOn(Math, 'random');
        const seeded = seededRandom(SOME_FOLKLORE_WRONG);
        randomSpy.mockImplementation(seeded);
        const sessionId = await playToGameOver(server.app,'security');

        const { beliefAudit: audit } = await statisticsOf(sessionId);

        expect(audit).not.toHaveLength(0);
        const cited = {
            question: expect.stringMatching(/./),
            folklore: expect.stringMatching(/./),
            measuredInstead: expect.any(String),
            sources: expect.any(Array),
        };
        const everyEntryCited = audit.map(() => cited);
        expect(audit).toEqual(everyEntryCited);
    });

    it('is an empty list, not a missing one, for a researched run with no folklore wrong', async () => {
        const randomSpy = vi.spyOn(Math, 'random');
        const seeded = seededRandom(NO_FOLKLORE_WRONG);
        randomSpy.mockImplementation(seeded);
        const sessionId = await playToGameOver(server.app,'security');

        const stats = await statisticsOf(sessionId);

        expect(stats.beliefAudit).toEqual([]);
    });

    it('says nothing at all about a bank that cites no research', async () => {
        const sessionId = await playToGameOver(server.app,'developer');

        const stats = await statisticsOf(sessionId);

        expect(stats.beliefAudit).toBeNull();
    });

    it('says nothing about a sitting with no answers yet', async () => {
        const sessionId = await startSitting(server.app,'security');

        const stats = await statisticsOf(sessionId);

        expect(stats.beliefAudit).toBeNull();
    });
});
