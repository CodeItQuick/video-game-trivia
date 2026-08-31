import { describe, it, expect, beforeEach } from 'vitest';
import { createRequire } from 'module';
import { readyApp } from './support/app.js';

/**
 * QUIZ-119. The tier a player reached is already stored per quiz. The track
 * reads it back, in one query rather than one per branch.
 */
const require = createRequire(import.meta.url);
const { InMemoryPlayerTier, PostgresPlayerTier } = require('../src/player-tier');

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

        expect(find(branches, 'dsa').rating).toEqual({ level: 0, label: 'Not started', tier: null });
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

    it('rates no branch that has no bank, because there is nothing to have reached', async () => {
        const branches = await branchesFor('?player_id=stranger');

        expect(find(branches, 'databases').rating).toBeNull();
        expect(find(branches, 'databases').built).toBe(false);
    });

    it('rates every built branch as not started when no player is named', async () => {
        const branches = await branchesFor('');

        for (const branch of branches.filter(branch => branch.built)) {
            expect(branch.rating.level).toBe(0);
        }
    });
});
