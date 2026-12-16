import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { readyApp } from './support/app.js';
import { tierStore } from './support/player-tier.js';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { anonymousPlayerId } = require('./fixtures/claim.json');

/**
QUIZ-136. A visitor sits the role test, likes the score, and registers. From
that moment the server knows them by their account, so without a claim the
sitting they just finished belongs to the GUID and the account starts empty.

The tests reassign through the stores directly for the rules, and through the
route for the guard, because the route needs a verified token and the stores
do not.
*/
// A fresh app and a new guest and account for each test, read through this holder.
const state = { nextPlayer: 0 };

beforeEach(async () => {
    state.handler = await readyApp();
    state.nextPlayer++;
    state.guid = `guid-${state.nextPlayer}`;
    state.account = `auth0|account-${state.nextPlayer}`;
});

afterEach(() => vi.unstubAllEnvs());

const answeredStore = () => {
    const answeredQuestions = require('../src/answered-questions');
    const store = answeredQuestions.createAnsweredQuestions();
    return store;
};

/**
A finished security sitting, as the results repository stores one.
*/
const securitySitting = (sessionId, playerId) => ({
    sessionId,
    questionerType: 'security',
    playerName: 'Alice',
    playerId,
    completedAt: '2026-08-31T10:00:00.000Z',
    statistics: {},
});

describe('moving a browser history onto an account', () => {
    it('moves the questions the browser answered', async () => {
        const answered = answeredStore();
        await answered.record(state.guid, 'security', 'key-1');

        await answered.reassign(state.guid, state.account);

        const keys = await answered.keysFor(state.account, 'security');

        expect([...keys]).toEqual(['key-1']);
    });

    it('leaves nothing behind on the browser', async () => {
        const answered = answeredStore();
        await answered.record(state.guid, 'security', 'key-1');

        await answered.reassign(state.guid, state.account);

        const keys = await answered.keysFor(state.guid, 'security');

        expect(keys.size).toBe(0);
    });

    it('moves the wrong answers, so the requeue follows the player', async () => {
        const answered = answeredStore();
        await answered.record(state.guid, 'security', 'key-1');
        await answered.markAnswer(state.guid, 'security', 'key-1', false);

        await answered.reassign(state.guid, state.account);

        const keys = await answered.wrongKeysFor(state.account, 'security');

        expect([...keys]).toEqual(['key-1']);
    });

    it('moves the graded count, so the accuracy follows the player', async () => {
        const answered = answeredStore();
        await answered.record(state.guid, 'security', 'key-1');
        await answered.markAnswer(state.guid, 'security', 'key-1', true);

        await answered.reassign(state.guid, state.account);

        const accuracy = await answered.accuracyFor(state.account, ['security']);

        expect(accuracy.security)
            .toEqual({ answered: 1, correct: 1 });
    });

    it('keeps the answer the account already had when both hold the question', async () => {
        const answered = answeredStore();
        await answered.record(state.account, 'security', 'shared');
        await answered.markAnswer(state.account, 'security', 'shared', true);
        await answered.record(state.guid, 'security', 'shared');
        await answered.markAnswer(state.guid, 'security', 'shared', false);

        await answered.reassign(state.guid, state.account);

        const wrongKeys = await answered.wrongKeysFor(state.account, 'security');
        expect(wrongKeys.size).toBe(0);
    });

    it('moves the tiers the browser reached', async () => {
        const tiers = tierStore();
        await tiers.record(state.guid, 'security', 'hard');

        await tiers.reassign(state.guid, state.account);

        const tier = await tiers.tierFor(state.account, 'security');
        expect(tier).toBe('hard');
    });

    it('keeps the tier the account already reached', async () => {
        const tiers = tierStore();
        await tiers.record(state.account, 'security', 'extreme');
        await tiers.record(state.guid, 'security', 'easy');

        await tiers.reassign(state.guid, state.account);

        const tier = await tiers.tierFor(state.account, 'security');
        expect(tier).toBe('extreme');
    });

    it('moves the finished results', async () => {
        const { InMemoryResultsRepository } = require('../src/results-repository');
        const results = new InMemoryResultsRepository();
        await results.save({
            sessionId: 's-1',
            questionerType: 'security',
            playerName: 'Alice',
            playerId: state.guid,
            completedAt: '2026-08-31T10:00:00.000Z',
            statistics: {},
        });

        await results.reassign(state.guid, state.account);

        const found = await results.findAll({ playerId: state.account, limit: 10, offset: 0 });
        const sessions = found.map(record => record.sessionId);
        expect(sessions).toEqual(['s-1']);
    });

    it('leaves another browser alone', async () => {
        const answered = answeredStore();
        const otherGuid = `${state.guid}-other`;
        await answered.record(state.guid, 'security', 'mine');
        await answered.record(otherGuid, 'security', 'theirs');

        await answered.reassign(state.guid, state.account);

        const keys = await answered.keysFor(otherGuid, 'security');

        expect([...keys]).toEqual(['theirs']);
    });

    it('moves nothing the second time, because the first move emptied it', async () => {
        const answered = answeredStore();
        await answered.record(state.guid, 'security', 'key-1');
        await answered.reassign(state.guid, state.account);

        await answered.reassign(state.guid, state.account);

        const keys = await answered.keysFor(state.account, 'security');

        expect([...keys]).toEqual(['key-1']);
    });
});

describe('the claim endpoint', () => {
    it('refuses a caller with no token, because anyone could move any history', async () => {
        const response = await state.handler.fastify.inject({
            method: 'POST',
            url: '/api/claim',
            payload: { playerId: state.guid },
        });

        expect(response.statusCode).toBe(401);
    });

    it('refuses a caller whose token does not verify', async () => {
        vi.stubEnv('AUTH0_DOMAIN', 'tenant.example.com');
        vi.stubEnv('AUTH0_AUDIENCE', 'https://quiz.example.com/api');
        const { fastify } = await readyApp();

        const response = await fastify.inject({
            method: 'POST',
            url: '/api/claim',
            headers: { authorization: 'Bearer not-a-jwt' },
            payload: { playerId: state.guid },
        });

        expect(response.statusCode).toBe(401);
    });

    it('moves nothing when the server has no tenant, rather than moving it wrongly', async () => {
        const response = await state.handler.fastify.inject({
            method: 'POST',
            url: '/api/claim',
            headers: { authorization: 'Bearer anything' },
            payload: { playerId: state.guid },
        });

        expect(response.statusCode).toBe(401);
    });
});

// ---------------------------------------------------------------------------
// Wiping an account — QUIZ-138
// ---------------------------------------------------------------------------

describe('wiping an account', () => {
    it('refuses a caller with no token, so nobody can delete anyone', async () => {
        const response = await state.handler.fastify.inject({ method: 'DELETE', url: '/api/me' });

        expect(response.statusCode).toBe(401);
    });

    it('refuses a token that does not verify', async () => {
        vi.stubEnv('AUTH0_DOMAIN', 'tenant.example.com');
        vi.stubEnv('AUTH0_AUDIENCE', 'https://quiz.example.com/api');
        const { fastify } = await readyApp();

        const response = await fastify.inject({
            method: 'DELETE',
            url: '/api/me',
            headers: { authorization: 'Bearer not-a-jwt' },
        });

        expect(response.statusCode).toBe(401);
    });

    it('removes the account questions, tiers and results', async () => {
        const answered = answeredStore();
        const tiers = tierStore();
        const { InMemoryResultsRepository } = require('../src/results-repository');
        const results = new InMemoryResultsRepository();

        await answered.record(state.account, 'security', 'key-1');
        await tiers.record(state.account, 'security', 'hard');
        const sitting = securitySitting('s-1', state.account);
        await results.save(sitting);

        const forgetting = [
            answered.forget(state.account),
            tiers.forget(state.account),
            results.forgetPlayer(state.account),
        ];
        await Promise.all(forgetting);

        const keys = await answered.keysFor(state.account, 'security');
        expect(keys.size).toBe(0);
        const tier = await tiers.tierFor(state.account, 'security');
        expect(tier).toBeNull();
        const found = await results.findAll({ playerId: state.account, limit: 10, offset: 0 });
        expect(found).toEqual([]);
    });

    it('leaves a sitting that belongs to nobody alone', async () => {
        const { InMemoryResultsRepository } = require('../src/results-repository');
        const results = new InMemoryResultsRepository();
        const anonymous = securitySitting('s-anon', anonymousPlayerId);
        await results.save(anonymous);

        await results.forgetPlayer(state.account);

        const found = await results.findById('s-anon');
        expect(found).toEqual(anonymous);
    });
});

describe('deleting the Auth0 user', () => {
    const { deleteAuth0User } = require('../src/auth');

    it('does nothing without a management application configured', async () => {
        const called = [];
        const deleted = await deleteAuth0User('auth0|abc', {
            env: { AUTH0_DOMAIN: 'tenant.example.com' },
            fetchImpl: (...fetchArguments) => { called.push(fetchArguments); },
        });

        expect(deleted).toBe(false);
        expect(called).toEqual([]);
    });

    it('deletes the user when it is configured', async () => {
        const calls = [];
        const deleted = await deleteAuth0User('auth0|abc', {
            env: {
                AUTH0_DOMAIN: 'tenant.example.com',
                AUTH0_M2M_CLIENT_ID: 'id',
                AUTH0_M2M_CLIENT_SECRET: 'secret',
            },
            fetchImpl: async url => {
                calls.push(url);
                return { ok: true, json: async () => ({ access_token: 'mgmt' }) };
            },
        });

        expect(deleted).toBe(true);
        expect(calls[1]).toBe('https://tenant.example.com/api/v2/users/auth0%7Cabc');
    });

    it('reports false when the management token is refused', async () => {
        const deleted = await deleteAuth0User('auth0|abc', {
            env: {
                AUTH0_DOMAIN: 'tenant.example.com',
                AUTH0_M2M_CLIENT_ID: 'id',
                AUTH0_M2M_CLIENT_SECRET: 'secret',
            },
            fetchImpl: async () => ({ ok: false }),
        });

        expect(deleted).toBe(false);
    });

    it('reports false when Auth0 cannot be reached', async () => {
        const deleted = await deleteAuth0User('auth0|abc', {
            env: {
                AUTH0_DOMAIN: 'tenant.example.com',
                AUTH0_M2M_CLIENT_ID: 'id',
                AUTH0_M2M_CLIENT_SECRET: 'secret',
            },
            fetchImpl: async () => { throw new Error('network down'); },
        });

        expect(deleted).toBe(false);
    });
});
