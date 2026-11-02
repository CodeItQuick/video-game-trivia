import { describe, it, expect, beforeEach } from 'vitest';
import { createRequire } from 'module';
import { readyApp } from './support/app.js';
import { UNREACHABLE } from './support/database.js';

/**
 * QUIZ-119. The tier a player reached is already stored per quiz. The track
 * reads it back, in one query rather than one per branch.
 */
const require = createRequire(import.meta.url);
const { InMemoryPlayerTier, PostgresPlayerTier } = require('../src/player-tier');

const tierWithoutADatabase = () =>
    new PostgresPlayerTier({ connectionString: UNREACHABLE, logger: { error: () => {} } });

describe('InMemoryPlayerTier.tiersFor', () => {
    it('reads every quiz the caller asks about in one answer', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'concurrency', 'hard');
        await tiers.record('player-1', 'security', 'easy');

        expect(await tiers.tiersFor('player-1', ['concurrency', 'security'])).toEqual({
            concurrency: 'hard', security: 'easy'
        });
    });

    it('answers null for a quiz the player has not sat, rather than leaving it out', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'concurrency', 'hard');

        expect(await tiers.tiersFor('player-1', ['concurrency', 'devops'])).toEqual({
            concurrency: 'hard', devops: null
        });
    });

    it('keeps one player out of another player\'s ratings', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'concurrency', 'extreme');

        expect(await tiers.tiersFor('player-2', ['concurrency'])).toEqual({ concurrency: null });
    });
});

describe('PostgresPlayerTier.tiersFor', () => {
    it('answers null for every quiz when it cannot read, rather than a stale tier', async () => {
        const tiers = tierWithoutADatabase();
        await tiers.record('player-1', 'concurrency', 'extreme');

        expect(await tiers.tiersFor('player-1', ['concurrency', 'devops'])).toEqual({
            concurrency: null, devops: null
        });
    });

    it('asks nothing when the caller asks about no quizzes', async () => {
        expect(await tierWithoutADatabase().tiersFor('player-1', [])).toEqual({});
    });
});

describe('GET /api/track ratings', () => {
    let app;

    beforeEach(async () => {
        app = (await readyApp()).fastify;
    });

    const branchesFor = async (query) =>
        JSON.parse((await app.inject({ method: 'GET', url: `/api/track${query}` })).body).branches;

    const find = (branches, id) => branches.find(branch => branch.id === id);

    /** Plays one question of a quiz, which is what puts a tier in the store. */
    const sit = async (playerId, questionerType) => {
        const start = JSON.parse((await app.inject({
            method: 'GET', url: `/api/?questioner_type=${questionerType}&player_id=${playerId}`
        })).body);
        await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${start.sessionId}` });
        await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${start.sessionId}&answer_idx=1` });
    };

    it('rates a branch the player has never sat as not started', async () => {
        const branches = await branchesFor('?player_id=stranger');

        expect(find(branches, 'concurrency').rating)
            .toEqual({ level: 0, label: 'Not started', progress: 0, threshold: 0 });
    });

    // QUIZ-151. Neither an accuracy nor a tier reaches the card any more. The
    // rung is where progress falls between zero and the branch threshold.
    it('puts no correctness rate on a branch', async () => {
        await sit('accurate-player', 'concurrency');

        const branches = await branchesFor('?player_id=accurate-player');

        expect(find(branches, 'concurrency').rating.accuracy).toBeUndefined();
        expect(find(branches, 'concurrency').rating.tier).toBeUndefined();
    });

    it('rates a branch the player has opened, however the answer went', async () => {
        await sit('returning-player', 'concurrency');

        const branches = await branchesFor('?player_id=returning-player');

        // A wrong first answer floors progress at zero, which is still the
        // bottom rung rather than "Not started": the player did try.
        expect(find(branches, 'concurrency').rating.label).toBe('Junior');
        expect(find(branches, 'concurrency').rating.level).toBe(1);
    });

    it('carries the threshold the branch is measured against', async () => {
        await sit('returning-player', 'concurrency');

        const branches = await branchesFor('?player_id=returning-player');

        // Six top-tier questions of a 400-top bank.
        expect(find(branches, 'concurrency').rating.threshold).toBe(2400);
    });

    it('leaves the other branches of the track unrated by that sitting', async () => {
        await sit('one-branch-only', 'concurrency');

        const branches = await branchesFor('?player_id=one-branch-only');

        expect(find(branches, 'security').rating.level).toBe(0);
    });

    it('rates every branch that has a bank', async () => {
        const branches = await branchesFor('?player_id=stranger');

        // A branch with no bank rates null; that path is exercised in
        // domain/tests/branch-rating.test.ts, since this track has no such
        // branch left.
        expect(branches.filter(branch => branch.rating === null).map(branch => branch.id)).toEqual([]);
    });

    it('rolls the branches up into one score for the role', async () => {
        const body = JSON.parse((await app.inject({
            method: 'GET', url: '/api/track?player_id=stranger'
        })).body);

        // All thirteen branches carry a bank as of QUIZ-127.
        expect(body.rating).toEqual({ score: 0, complete: 0, rateable: 11 });
    });

    // QUIZ-152. The role score is summed progress over summed thresholds. The
    // arithmetic is pinned in domain/tests/track-rating.test.ts, where the
    // inputs are chosen rather than guessed; this checks the route hands the
    // roll-up a shape it can use.
    it('scores the role between zero and a hundred after a sitting', async () => {
        await sit('climber', 'concurrency');

        const body = JSON.parse((await app.inject({
            method: 'GET', url: '/api/track?player_id=climber'
        })).body);

        expect(body.rating.score).toBeGreaterThanOrEqual(0);
        expect(body.rating.score).toBeLessThanOrEqual(100);
        expect(body.rating.rateable).toBe(11);
    });

    // One sitting of one question cannot finish a branch: the threshold is six
    // top-tier questions' worth.
    it('finishes no branch on a single answer', async () => {
        await sit('climber', 'concurrency');

        const body = JSON.parse((await app.inject({
            method: 'GET', url: '/api/track?player_id=climber'
        })).body);

        expect(body.rating.complete).toBe(0);
    });

    // QUIZ-150. Progress travels with the rating, so the page can draw how far
    // along a branch the player is without a second request.
    it('carries progress for every branch that has a bank', async () => {
        const branches = await branchesFor('?player_id=stranger');

        const built = branches.filter(branch => branch.built);

        expect(built.map(branch => branch.progress)).toEqual(built.map(() => ({ progress: 0, complete: false })));
    });

    it('carries no progress for a branch with no bank', async () => {
        const branches = await branchesFor('?player_id=stranger');
        const unbuilt = branches.filter(branch => !branch.built);

        // Vacuous since QUIZ-127: this track has no unbuilt branch. QUIZ-512.
        expect(unbuilt.filter(branch => branch.progress !== null)).toEqual([]);
    });

    it('reports progress on the branch a sitting actually answered', async () => {
        await sit('earner', 'concurrency');

        const branches = await branchesFor('?player_id=earner');

        // The guess lands on one of four answers, so this is the question's MMR
        // when it was right and zero when it was wrong, floored. Either way it
        // is a number, and the arithmetic behind it is pinned deterministically
        // in branch-progress.test.js rather than guessed at here.
        expect(find(branches, 'concurrency').progress.progress).toBeTypeOf('number');
        expect(find(branches, 'concurrency').progress.progress).toBeGreaterThanOrEqual(0);
    });

    it('leaves every other branch of the track at zero', async () => {
        await sit('narrow-earner', 'concurrency');

        const branches = await branchesFor('?player_id=narrow-earner');

        expect(find(branches, 'security').progress).toEqual({ progress: 0, complete: false });
    });

    // Progress never goes below zero, so a player who opens a branch badly can
    // still see the next right answer move the number.
    it('never reports progress below zero', async () => {
        await sit('unlucky', 'security');
        await sit('unlucky', 'security');

        const branches = await branchesFor('?player_id=unlucky');

        expect(find(branches, 'security').progress.progress).toBeGreaterThanOrEqual(0);
    });

    it('rates every built branch as not started when no player is named', async () => {
        const branches = await branchesFor('');

        const built = branches.filter(branch => branch.built);

        expect(built.map(branch => branch.rating.level)).toEqual(built.map(() => 0));
    });
});
