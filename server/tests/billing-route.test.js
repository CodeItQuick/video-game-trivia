import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { WEBHOOK_SECRET, signatureFor } from './support/stripe.js';

/**
QUIZ-952 and QUIZ-953. The wiring of the paywall and the webhook. The rules
are in stripe.test.js and domain/tests/paid-branch.test.ts.

A verified account needs an Auth0 tenant, which no test has, so these cases
are the anonymous player and Stripe itself.
*/
const PLAYER = 'billing-guest';
const state = {};

const enableBilling = () => {
    vi.stubEnv('STRIPE_SECRET_KEY', 'sk_test_fake');
    vi.stubEnv('STRIPE_WEBHOOK_SECRET', WEBHOOK_SECRET);
    vi.stubEnv('STRIPE_PRICE_ID', 'price_9');
};

const postWebhook = (body, signature) => state.app.inject({
    method: 'POST',
    url: '/api/stripe/webhook',
    headers: { 'content-type': 'application/json', 'stripe-signature': signature },
    payload: body,
});

beforeEach(async () => {
    const ready = await readyApp();
    state.app = ready.fastify;
});

afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
});

const statusOf = async url => {
    const response = await state.app.inject({ method: 'GET', url });
    return response.statusCode;
};

describe('the paywall', () => {
    it('starts a paid branch for anyone when billing is not configured', async () => {
        const status = await statusOf(`/api/?questioner_type=prompting&player_id=${PLAYER}`);

        expect(status).toBe(200);
    });

    it('refuses a paid branch to a player with no subscription', async () => {
        enableBilling();

        const status = await statusOf(`/api/?questioner_type=prompting&player_id=${PLAYER}`);

        expect(status).toBe(402);
    });

    it('starts the free first branch with no subscription', async () => {
        enableBilling();

        const status = await statusOf(`/api/?questioner_type=llm-fundamentals&player_id=${PLAYER}`);

        expect(status).toBe(200);
    });

    it('refuses a lesson of a paid branch to a player with no subscription', async () => {
        enableBilling();
        const listResponse = await state.app.inject({ url: '/api/lessons?area=prompting' });
        const { lessons } = listResponse.json();

        const status = await statusOf(`/api/lessons/${lessons[0].id}`);

        expect(status).toBe(402);
    });

    // QUIZ-975. A stale token used to answer 401 before the paid check.
    it('opens a free lesson for a token the tenant refuses', async () => {
        enableBilling();
        vi.stubEnv('AUTH0_DOMAIN', 'tenant.test');
        vi.stubEnv('AUTH0_AUDIENCE', 'https://api.test');
        const { fastify } = await readyApp();
        const listResponse = await fastify.inject({ url: '/api/lessons?area=llm_fundamentals' });
        const { lessons } = listResponse.json();

        const response = await fastify.inject({
            url: `/api/lessons/${lessons[0].id}`,
            headers: { authorization: 'Bearer not-a-jwt' },
        });

        expect(response.statusCode).toBe(200);
    });

    it('marks the paid branches of the track as locked', async () => {
        enableBilling();
        const response = await state.app.inject({ url: `/api/track?track=ai-assisted-developer&player_id=${PLAYER}` });
        const { branches } = response.json();

        const freeIds = branches.filter(branch => !branch.locked).map(branch => branch.id);

        expect(freeIds).toEqual(['llm-fundamentals']);
    });
});

describe('POST /api/checkout', () => {
    it('refuses a player with no account', async () => {
        enableBilling();

        const response = await state.app.inject({ method: 'POST', url: '/api/checkout' });

        expect(response.statusCode).toBe(401);
    });
});

describe('POST /api/stripe/webhook', () => {
    it('refuses an event with a bad signature', async () => {
        enableBilling();

        const response = await postWebhook('{"type":"ping"}', 't=1,v1=00');

        expect(response.statusCode).toBe(400);
    });

    it('accepts an event signed with the webhook secret', async () => {
        enableBilling();
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(new Date('2026-12-19T12:00:00Z'));
        const body = '{"type":"ping"}';
        const signature = signatureFor(body, 1_797_681_600);

        const response = await postWebhook(body, signature);

        expect(response.json()).toEqual({ received: true, applied: false });
    });
});
