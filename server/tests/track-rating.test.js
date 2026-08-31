import { describe, it, expect, beforeEach } from 'vitest';
import { createRequire } from 'module';
import { readyApp } from './support/app.js';

/**
 * QUIZ-119. The tier a player reached is already stored per quiz. The track
 * reads it back, in one query rather than one per branch.
 */
const require = createRequire(import.meta.url);
const { InMemoryPlayerTier, PostgresPlayerTier, createPlayerTier } = require('../src/player-tier');

const UNREACHABLE = 'postgresql://user:pass@127.0.0.1/neondb';

const tierWithoutADatabase = () =>
    new PostgresPlayerTier({ connectionString: UNREACHABLE, logger: { error: () => {} } });

describe('InMemoryPlayerTier.tiersFor', () => {
    it('reads every quiz the caller asks about in one answer', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'dsa', 'hard');
        await tiers.record('player-1', 'security', 'easy');

        expect(await tiers.tiersFor('player-1', ['dsa', 'security'])).toEqual({
            dsa: 'hard', security: 'easy'
        });
    });

    it('answers null for a quiz the player has not sat, rather than leaving it out', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'dsa', 'hard');

        expect(await tiers.tiersFor('player-1', ['dsa', 'devops'])).toEqual({
            dsa: 'hard', devops: null
        });
    });

    it('keeps one player out of another player\'s ratings', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'dsa', 'extreme');

        expect(await tiers.tiersFor('player-2', ['dsa'])).toEqual({ dsa: null });
    });
});

describe('PostgresPlayerTier.tiersFor', () => {
    it('answers null for every quiz when it cannot read, rather than a stale tier', async () => {
        const tiers = tierWithoutADatabase();
        await tiers.record('player-1', 'dsa', 'extreme');

        expect(await tiers.tiersFor('player-1', ['dsa', 'devops'])).toEqual({
            dsa: null, devops: null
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
        await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${start.sessionId}&playerOne=Evan` });
        await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${start.sessionId}` });
        await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${start.sessionId}&answer_idx=1` });
    };

    it('rates a branch the player has never sat as not started', async () => {
        const branches = await branchesFor('?player_id=stranger');

        expect(find(branches, 'dsa').rating)
            .toEqual({ level: 0, label: 'Not started', tier: null, accuracy: null });
    });

    it('reports the accuracy a player has shown on the branch', async () => {
        await sit('accurate-player', 'dsa');

        const branches = await branchesFor('?player_id=accurate-player');

        // One question answered, so accuracy is 0 or 100 depending on the guess,
        // and either way it is a number rather than null.
        expect(find(branches, 'dsa').rating.accuracy).toBeTypeOf('number');
    });

    it('leaves accuracy null on a branch the player has answered nothing on', async () => {
        await sit('narrow-player', 'dsa');

        const branches = await branchesFor('?player_id=narrow-player');

        expect(find(branches, 'security').rating.accuracy).toBeNull();
    });

    it('rates a branch from the tier the sitting reached', async () => {
        await sit('returning-player', 'dsa');

        const branches = await branchesFor('?player_id=returning-player');

        expect(find(branches, 'dsa').rating.tier).toBe('easy');
        expect(find(branches, 'dsa').rating.level).toBe(1);
    });

    it('leaves the other branches of the track unrated by that sitting', async () => {
        await sit('one-branch-only', 'dsa');

        const branches = await branchesFor('?player_id=one-branch-only');

        expect(find(branches, 'security').rating.level).toBe(0);
    });

    it('rates every branch that has a bank', async () => {
        const branches = await branchesFor('?player_id=stranger');

        // A branch with no bank rates null; that path is exercised in
        // domain/tests/branch-rating.test.ts, since this track has no such
        // branch left.
        for (const branch of branches) {
            expect(branch.rating, branch.id).not.toBeNull();
        }
    });

    it('rolls the branches up into one score for the role', async () => {
        const body = JSON.parse((await app.inject({
            method: 'GET', url: '/api/track?player_id=stranger'
        })).body);

        // All thirteen branches carry a bank as of QUIZ-127.
        expect(body.rating).toEqual({ score: 0, attempted: 0, rateable: 13 });
    });

    it('raises the role score when a branch is climbed', async () => {
        await sit('climber', 'dsa');

        const body = JSON.parse((await app.inject({
            method: 'GET', url: '/api/track?player_id=climber'
        })).body);

        expect(body.rating.score).toBeGreaterThan(0);
        expect(body.rating.attempted).toBe(1);
    });

    it('withholds a percentile until the cohort is big enough to mean anything', async () => {
        await sit('lonely', 'dsa');

        const branches = await branchesFor('?player_id=lonely');

        expect(find(branches, 'dsa').cohort.percentile).toBeNull();
        expect(find(branches, 'dsa').cohort.plays).toBeGreaterThan(0);
    });

    it('ranks a branch against the tiers other players reached, once there are enough', async () => {
        // The app holds the shared in-memory store when DATABASE_URL is unset,
        // so seeding it here is seeding the cohort the route reads.
        const cohort = createPlayerTier({ logger: { error: () => {} } });
        for (let player = 0; player < 25; player++) {
            await cohort.record(`crowd-${player}`, 'security', 'easy');
        }
        await cohort.record('the-best', 'security', 'extreme');

        const branches = await branchesFor('?player_id=the-best');

        expect(find(branches, 'security').cohort.plays).toBeGreaterThanOrEqual(26);
        // Staff beats every one of the twenty-five at Junior, and ties nobody.
        expect(find(branches, 'security').cohort.percentile).toBeGreaterThanOrEqual(95);
    });

    it('counts a tie as beaten by nobody, so a common rung is not an achievement', async () => {
        const cohort = createPlayerTier({ logger: { error: () => {} } });
        for (let player = 0; player < 25; player++) {
            await cohort.record(`herd-${player}`, 'agile', 'easy');
        }
        await cohort.record('one-of-the-herd', 'agile', 'easy');

        const branches = await branchesFor('?player_id=one-of-the-herd');

        expect(find(branches, 'agile').cohort.percentile).toBe(0);
    });

    it('puts a cohort on every branch that has a bank', async () => {
        const branches = await branchesFor('?player_id=stranger');

        for (const branch of branches) {
            expect(branch.cohort, branch.id).not.toBeNull();
        }
    });

    it('rates every built branch as not started when no player is named', async () => {
        const branches = await branchesFor('');

        for (const branch of branches.filter(branch => branch.built)) {
            expect(branch.rating.level).toBe(0);
        }
    });
});
