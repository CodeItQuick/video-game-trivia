import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { createRequire } from 'module';
import { readyApp } from './support/app.js';

const require = createRequire(import.meta.url);

/**
 * QUIZ-136. A visitor sits the role test, likes the score, and registers. From
 * that moment the server knows them by their account, so without a claim the
 * sitting they just finished belongs to the GUID and the account starts empty.
 *
 * The tests reassign through the stores directly for the rules, and through the
 * route for the guard, because the route needs a verified token and the stores
 * do not.
 */
let handler;
let nextPlayer = 0;
let guid;
let account;

beforeEach(async () => {
    handler = await readyApp();
    nextPlayer++;
    guid = `guid-${nextPlayer}`;
    account = `auth0|account-${nextPlayer}`;
});

const answeredStore = () => require('../src/answered-questions').createAnsweredQuestions();
const tierStore = () => require('../src/player-tier').createPlayerTier();

describe('moving a browser history onto an account', () => {
    it('moves the questions the browser answered', async () => {
        const answered = answeredStore();
        await answered.record(guid, 'security', 'key-1');

        await answered.reassign(guid, account);

        expect([...(await answered.keysFor(account, 'security'))]).toEqual(['key-1']);
    });

    it('leaves nothing behind on the browser', async () => {
        const answered = answeredStore();
        await answered.record(guid, 'security', 'key-1');

        await answered.reassign(guid, account);

        expect((await answered.keysFor(guid, 'security')).size).toBe(0);
    });

    it('moves the wrong answers, so the requeue follows the player', async () => {
        const answered = answeredStore();
        await answered.record(guid, 'security', 'key-1');
        await answered.markAnswer(guid, 'security', 'key-1', false);

        await answered.reassign(guid, account);

        expect([...(await answered.wrongKeysFor(account, 'security'))]).toEqual(['key-1']);
    });

    it('moves the graded count, so the accuracy follows the player', async () => {
        const answered = answeredStore();
        await answered.record(guid, 'security', 'key-1');
        await answered.markAnswer(guid, 'security', 'key-1', true);

        await answered.reassign(guid, account);

        expect((await answered.accuracyFor(account, ['security'])).security)
            .toEqual({ answered: 1, correct: 1 });
    });

    it('keeps the answer the account already had when both hold the question', async () => {
        const answered = answeredStore();
        await answered.record(account, 'security', 'shared');
        await answered.markAnswer(account, 'security', 'shared', true);
        await answered.record(guid, 'security', 'shared');
        await answered.markAnswer(guid, 'security', 'shared', false);

        await answered.reassign(guid, account);

        expect((await answered.wrongKeysFor(account, 'security')).has('shared')).toBe(false);
    });

    it('moves the tiers the browser reached', async () => {
        const tiers = tierStore();
        await tiers.record(guid, 'security', 'hard');

        await tiers.reassign(guid, account);

        expect(await tiers.tierFor(account, 'security')).toBe('hard');
    });

    it('keeps the tier the account already reached', async () => {
        const tiers = tierStore();
        await tiers.record(account, 'security', 'extreme');
        await tiers.record(guid, 'security', 'easy');

        await tiers.reassign(guid, account);

        expect(await tiers.tierFor(account, 'security')).toBe('extreme');
    });

    it('moves the finished results', async () => {
        const { InMemoryResultsRepository } = require('../src/results-repository');
        const results = new InMemoryResultsRepository();
        await results.save({
            sessionId: 's-1',
            questionerType: 'security',
            playerName: 'Alice',
            playerId: guid,
            completedAt: '2026-08-31T10:00:00.000Z',
            statistics: {},
        });

        await results.reassign(guid, account);

        const found = await results.findAll({ playerId: account, limit: 10, offset: 0 });
        expect(found.map(record => record.sessionId)).toEqual(['s-1']);
    });

    it('leaves another browser alone', async () => {
        const answered = answeredStore();
        await answered.record(guid, 'security', 'mine');
        await answered.record(`${guid}-other`, 'security', 'theirs');

        await answered.reassign(guid, account);

        expect([...(await answered.keysFor(`${guid}-other`, 'security'))]).toEqual(['theirs']);
    });

    it('moves nothing the second time, because the first move emptied it', async () => {
        const answered = answeredStore();
        await answered.record(guid, 'security', 'key-1');
        await answered.reassign(guid, account);

        await answered.reassign(guid, account);

        expect([...(await answered.keysFor(account, 'security'))]).toEqual(['key-1']);
    });
});

describe('the claim endpoint', () => {
    afterEach(() => {
        delete process.env.AUTH0_DOMAIN;
        delete process.env.AUTH0_AUDIENCE;
    });

    it('refuses a caller with no token, because anyone could move any history', async () => {
        const response = await handler.fastify.inject({
            method: 'POST',
            url: '/api/claim',
            payload: { playerId: guid },
        });

        expect(response.statusCode).toBe(401);
    });

    it('refuses a caller whose token does not verify', async () => {
        process.env.AUTH0_DOMAIN = 'tenant.example.com';
        process.env.AUTH0_AUDIENCE = 'https://quiz.example.com/api';
        const { fastify } = await readyApp();

        const response = await fastify.inject({
            method: 'POST',
            url: '/api/claim',
            headers: { authorization: 'Bearer not-a-jwt' },
            payload: { playerId: guid },
        });

        expect(response.statusCode).toBe(401);
    });

    it('moves nothing when the server has no tenant, rather than moving it wrongly', async () => {
        const response = await handler.fastify.inject({
            method: 'POST',
            url: '/api/claim',
            headers: { authorization: 'Bearer anything' },
            payload: { playerId: guid },
        });

        expect(response.statusCode).toBe(401);
    });
});

// ---------------------------------------------------------------------------
// Wiping an account — QUIZ-138
// ---------------------------------------------------------------------------

describe('wiping an account', () => {
    it('refuses a caller with no token, so nobody can delete anyone', async () => {
        const response = await handler.fastify.inject({ method: 'DELETE', url: '/api/me' });

        expect(response.statusCode).toBe(401);
    });

    it('refuses a token that does not verify', async () => {
        process.env.AUTH0_DOMAIN = 'tenant.example.com';
        process.env.AUTH0_AUDIENCE = 'https://quiz.example.com/api';
        const { fastify } = await readyApp();

        const response = await fastify.inject({
            method: 'DELETE',
            url: '/api/me',
            headers: { authorization: 'Bearer not-a-jwt' },
        });

        delete process.env.AUTH0_DOMAIN;
        delete process.env.AUTH0_AUDIENCE;
        expect(response.statusCode).toBe(401);
    });

    it('removes the account questions, tiers and results', async () => {
        const answered = answeredStore();
        const tiers = tierStore();
        const { InMemoryResultsRepository } = require('../src/results-repository');
        const results = new InMemoryResultsRepository();

        await answered.record(account, 'security', 'key-1');
        await tiers.record(account, 'security', 'hard');
        await results.save({
            sessionId: 's-1',
            questionerType: 'security',
            playerName: 'Alice',
            playerId: account,
            completedAt: '2026-08-31T10:00:00.000Z',
            statistics: {},
        });

        await Promise.all([
            answered.forget(account),
            tiers.forget(account),
            results.forgetPlayer(account),
        ]);

        expect((await answered.keysFor(account, 'security')).size).toBe(0);
        expect(await tiers.tierFor(account, 'security')).toBeNull();
        expect(await results.findAll({ playerId: account, limit: 10, offset: 0 })).toEqual([]);
    });

    it('leaves a sitting that belongs to nobody alone', async () => {
        const { InMemoryResultsRepository } = require('../src/results-repository');
        const results = new InMemoryResultsRepository();
        await results.save({
            sessionId: 's-anon',
            questionerType: 'security',
            playerName: 'Alice',
            playerId: null,
            completedAt: '2026-08-31T10:00:00.000Z',
            statistics: {},
        });

        await results.forgetPlayer(account);

        expect(await results.findById('s-anon')).not.toBeNull();
    });
});

describe('deleting the Auth0 user', () => {
    const { deleteAuth0User } = require('../src/auth');

    it('does nothing without a management application configured', async () => {
        const called = [];
        const deleted = await deleteAuth0User('auth0|abc', {
            env: { AUTH0_DOMAIN: 'tenant.example.com' },
            fetchImpl: (...args) => { called.push(args); },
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
                return url.endsWith('/oauth/token')
                    ? { ok: true, json: async () => ({ access_token: 'mgmt' }) }
                    : { ok: true };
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
