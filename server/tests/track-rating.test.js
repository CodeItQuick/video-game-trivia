import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { readyApp } from './support/app.js';
import { tierWithoutADatabase } from './support/player-tier.js';

/**
QUIZ-119. The tier a player reached is already stored per quiz. The track
reads it back, in one query rather than one per branch.
*/
const thisModule = import.meta.url;
const require = createRequire(thisModule);
const { InMemoryPlayerTier } = require('../src/player-tier');
const { concurrencyHardDevopsUnsat, concurrencyUnsat, nothingRead } = require('./fixtures/track-rating.json');

describe('InMemoryPlayerTier.tiersFor', () => {
    it('reads every quiz the caller asks about in one answer', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'concurrency', 'hard');
        await tiers.record('player-1', 'security', 'easy');

        const read = await tiers.tiersFor('player-1', ['concurrency', 'security']);
        expect(read).toEqual({
            concurrency: 'hard', security: 'easy'
        });
    });

    it('answers null for a quiz the player has not sat, rather than leaving it out', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'concurrency', 'hard');

        const read = await tiers.tiersFor('player-1', ['concurrency', 'devops']);
        expect(read).toEqual(concurrencyHardDevopsUnsat);
    });

    it('keeps one player out of another player\'s ratings', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'concurrency', 'extreme');

        const read = await tiers.tiersFor('player-2', ['concurrency']);
        expect(read).toEqual(concurrencyUnsat);
    });
});

describe('PostgresPlayerTier.tiersFor', () => {
    it('answers null for every quiz when it cannot read, rather than a stale tier', async () => {
        const tiers = tierWithoutADatabase();
        await tiers.record('player-1', 'concurrency', 'extreme');

        const read = await tiers.tiersFor('player-1', ['concurrency', 'devops']);
        expect(read).toEqual(nothingRead);
    });

    it('asks nothing when the caller asks about no quizzes', async () => {
        const store = tierWithoutADatabase();
        const tiers = await store.tiersFor('player-1', []);
        expect(tiers).toEqual({});
    });
});

const find = (branches, id) => branches.find(branch => branch.id === id);

describe('GET /api/track ratings', () => {
    let app;

    // Math.random() at 0 draws the first question of the easy tier and the
    // ordering [0,1,2,4] at tiered-questioner.ts:130-150, so answer 3 is right
    // and answer 1 is wrong.
    const RIGHT = 3;
    const WRONG = 1;

    beforeEach(async () => {
        const random = vi.spyOn(Math, 'random');
        random.mockReturnValue(0);
        const ready = await readyApp();
        app = ready.fastify;
    });

    afterEach(() => vi.restoreAllMocks());

    const trackFor = async (query) => {
        const url = `/api/track${query}`;
        const response = await app.inject({ method: 'GET', url });
        const track = JSON.parse(response.body);
        return track;
    };

    const branchesFor = async (query) => {
        const body = await trackFor(query);
        return body.branches;
    };


    /**
    Plays one question of a quiz, which is what puts a tier in the store.
    */
    const sit = async (playerId, questionerType, answerIndex = WRONG) => {
        const startUrl = `/api/?questioner_type=${questionerType}&player_id=${playerId}`;
        const response = await app.inject({ method: 'GET', url: startUrl });
        const start = JSON.parse(response.body);
        const askUrl = `/api/ask-question?session_id=${start.sessionId}`;
        await app.inject({ method: 'GET', url: askUrl });
        const answerUrl = `/api/answer-question?session_id=${start.sessionId}&answer_idx=${answerIndex}`;
        await app.inject({ method: 'GET', url: answerUrl });
    };

    it('rates a branch the player has never sat as not started', async () => {
        const branches = await branchesFor('?player_id=stranger');

        const concurrency = find(branches, 'concurrency');
        expect(concurrency.rating)
            .toEqual({ level: 0, label: 'Not started', progress: 0, threshold: 0 });
    });

    // QUIZ-151. Neither an accuracy nor a tier reaches the card any more. The
    // rung is where progress falls between zero and the branch threshold.
    it('puts no correctness rate on a branch', async () => {
        await sit('accurate-player', 'concurrency');

        const branches = await branchesFor('?player_id=accurate-player');

        const concurrency = find(branches, 'concurrency');
        expect(concurrency.rating.accuracy).toBeUndefined();
        expect(concurrency.rating.tier).toBeUndefined();
    });

    it('rates a branch the player has opened, however the answer went', async () => {
        await sit('returning-player', 'concurrency');

        const branches = await branchesFor('?player_id=returning-player');

        // A wrong first answer floors progress at zero, which is still the
        // bottom rung rather than "Not started": the player did try.
        const concurrency = find(branches, 'concurrency');
        expect(concurrency.rating.label).toBe('Junior');
        expect(concurrency.rating.level).toBe(1);
    });

    it('carries the threshold the branch is measured against', async () => {
        await sit('returning-player', 'concurrency');

        const branches = await branchesFor('?player_id=returning-player');

        // Six top-tier questions of a 400-top bank.
        const concurrency = find(branches, 'concurrency');
        expect(concurrency.rating.threshold).toBe(2400);
    });

    it('leaves the other branches of the track unrated by that sitting', async () => {
        await sit('one-branch-only', 'concurrency');

        const branches = await branchesFor('?player_id=one-branch-only');

        const security = find(branches, 'security');
        expect(security.rating.level).toBe(0);
    });

    it('rates every branch that has a bank', async () => {
        const branches = await branchesFor('?player_id=stranger');

        // A branch with no bank rates null; that path is exercised in
        // domain/tests/branch-rating.test.ts, since this track has no such
        // branch left.
        const unrated = branches.filter(branch => branch.rating === null);
        const unratedIds = unrated.map(branch => branch.id);
        expect(unratedIds).toEqual([]);
    });

    it('rolls the branches up into one score for the role', async () => {
        const body = await trackFor('?player_id=stranger');

        // All thirteen branches carry a bank as of QUIZ-127.
        expect(body.rating).toEqual({ score: 0, complete: 0, rateable: 11 });
    });

    // QUIZ-152. The role score is summed progress over summed thresholds. The
    // arithmetic is pinned in domain/tests/track-rating.test.ts, where the
    // inputs are chosen rather than guessed; this checks the route hands the
    // roll-up a shape it can use.
    it('scores the role between zero and a hundred after a sitting', async () => {
        await sit('climber', 'concurrency');

        const body = await trackFor('?player_id=climber');

        // One wrong answer earns nothing, so the roll-up is zero over eleven
        // thresholds (track-rating.ts:56).
        expect(body.rating).toEqual({ score: 0, complete: 0, rateable: 11 });
    });

    // One sitting of one question cannot finish a branch: the threshold is six
    // top-tier questions' worth.
    it('finishes no branch on a single answer', async () => {
        await sit('climber', 'concurrency');

        const body = await trackFor('?player_id=climber');

        expect(body.rating.complete).toBe(0);
    });

    // QUIZ-150. Progress travels with the rating, so the page can draw how far
    // along a branch the player is without a second request.
    it('carries progress for every branch that has a bank', async () => {
        const branches = await branchesFor('?player_id=stranger');

        const built = branches.filter(branch => branch.built);

        const progresses = built.map(branch => branch.progress);
        const untouched = built.map(() => ({ progress: 0, complete: false }));
        expect(progresses).toEqual(untouched);
    });

    it('carries no progress for a branch with no bank', async () => {
        const branches = await branchesFor('?player_id=stranger');
        const unbuilt = branches.filter(branch => !branch.built);

        // Vacuous since QUIZ-127: this track has no unbuilt branch. QUIZ-512.
        const withProgress = unbuilt.filter(branch => branch.progress !== null);
        expect(withProgress).toEqual([]);
    });

    it('reports progress on the branch a sitting actually answered', async () => {
        await sit('earner', 'concurrency', RIGHT);
        const branches = await branchesFor('?player_id=earner');

        // A first right answer earns the question's MMR (branch-progress.js:41).
        const concurrency = find(branches, 'concurrency');
        expect(concurrency.progress).toEqual({ progress: 100, complete: false });
    });

    it('leaves every other branch of the track at zero', async () => {
        await sit('narrow-earner', 'concurrency');

        const branches = await branchesFor('?player_id=narrow-earner');

        const security = find(branches, 'security');
        expect(security.progress).toEqual({ progress: 0, complete: false });
    });

    // Progress never goes below zero, so a player who opens a branch badly can
    // still see the next right answer move the number.
    it('never reports progress below zero', async () => {
        await sit('unlucky', 'security');
        await sit('unlucky', 'security');

        const branches = await branchesFor('?player_id=unlucky');

        // Two wrong answers floor at zero (branch-progress.js:59).
        const security = find(branches, 'security');
        expect(security.progress).toEqual({ progress: 0, complete: false });
    });

    it('rates every built branch as not started when no player is named', async () => {
        const branches = await branchesFor('');

        const built = branches.filter(branch => branch.built);

        const levels = built.map(branch => branch.rating.level);
        const unrated = built.map(() => 0);
        expect(levels).toEqual(unrated);
    });
});
