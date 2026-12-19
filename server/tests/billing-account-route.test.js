import { describe, it, expect, beforeAll, afterEach, vi } from 'vitest';
import { SignJWT, exportJWK, generateKeyPair } from 'jose';
import { readyApp } from './support/app.js';
import { WEBHOOK_SECRET, signatureFor } from './support/stripe.js';

/**
QUIZ-976. The billing routes for a verified account: the 409 for an account
that already pays, the 500 for a webhook write that fails, and the return
address that Checkout gets (QUIZ-978).

The account is real to the server: a token signed with a local key, whose key
set the stubbed fetch serves as the tenant's. Stripe is the same stub, so no
test reaches the network.
*/
const DOMAIN = 'tenant.test';
const AUDIENCE = 'https://api.test';
const KEY_ID = 'local-signing-key';
const NOW_SECONDS = Math.floor(Date.now() / 1000);

const state = { keys: undefined, publicJwk: undefined, stripeBodies: [] };

beforeAll(async () => {
    state.keys = await generateKeyPair('RS256');
    const jwk = await exportJWK(state.keys.publicKey);
    state.publicJwk = { ...jwk, kid: KEY_ID, alg: 'RS256', use: 'sig' };
});

afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    state.stripeBodies = [];
});

const jsonResponse = body => Response.json(body);

/**
The tenant's key set and a Stripe that answers a Checkout URL and a portal
URL, and lists one live subscription. Every other address fails, as a database that is down does.
*/
const stubNetwork = () => {
    vi.stubGlobal('fetch', async (url, request = {}) => {
        const address = String(url);
        if (address === `https://${DOMAIN}/.well-known/jwks.json`) {return jsonResponse({ keys: [state.publicJwk] });}
        if (address === 'https://api.stripe.com/v1/checkout/sessions') {
            state.stripeBodies.push(Object.fromEntries(request.body));
            return jsonResponse({ url: 'https://checkout.stripe.test/session' });
        }
        if (address === 'https://api.stripe.com/v1/billing_portal/sessions') {return jsonResponse({ url: 'https://billing.stripe.test/session' });}
        if (address.startsWith('https://api.stripe.com/v1/subscriptions?')) {return jsonResponse({ data: [{ id: 'sub_1', status: 'active' }] });}
        throw new Error(`no network in tests: ${address}`);
    });
};

const configure = () => {
    vi.stubEnv('AUTH0_DOMAIN', DOMAIN);
    vi.stubEnv('AUTH0_AUDIENCE', AUDIENCE);
    vi.stubEnv('STRIPE_SECRET_KEY', 'sk_test_fake');
    vi.stubEnv('STRIPE_WEBHOOK_SECRET', WEBHOOK_SECRET);
    vi.stubEnv('STRIPE_PRICE_ID', 'price_9');
    vi.stubEnv('APP_URL', '');
    stubNetwork();
};

const tokenFor = subject => {
    const jwt = new SignJWT({});
    jwt.setProtectedHeader({ alg: 'RS256', kid: KEY_ID });
    jwt.setSubject(subject);
    jwt.setIssuer(`https://${DOMAIN}/`);
    jwt.setAudience(AUDIENCE);
    jwt.setIssuedAt();
    jwt.setExpirationTime('5m');
    return jwt.sign(state.keys.privateKey);
};

const activeSubscriptionEvent = subject => JSON.stringify({
    type: 'customer.subscription.updated',
    created: NOW_SECONDS,
    data: { object: { id: 'sub_1', customer: 'cus_1', status: 'active', metadata: { player_id: subject } } },
});

const checkoutCompletedEvent = subject => JSON.stringify({
    type: 'checkout.session.completed',
    created: NOW_SECONDS,
    data: { object: { mode: 'subscription', client_reference_id: subject, customer: 'cus_1' } },
});

const postWebhook = (fastify, body) => fastify.inject({
    method: 'POST',
    url: '/api/stripe/webhook',
    headers: { 'content-type': 'application/json', 'stripe-signature': signatureFor(body, NOW_SECONDS) },
    payload: body,
});

const postCheckout = async (fastify, subject, { url = '/api/checkout', headers = {} } = {}) => {
    const token = await tokenFor(subject);
    return fastify.inject({ method: 'POST', url, headers: { authorization: `Bearer ${token}`, ...headers } });
};

describe('POST /api/checkout for a verified account', () => {
    it('answers 409 for an account that already pays', async () => {
        configure();
        const { fastify } = await readyApp();
        await postWebhook(fastify, checkoutCompletedEvent('auth0|already-pays'));

        const response = await postCheckout(fastify, 'auth0|already-pays');

        expect(response.statusCode).toBe(409);
    });

    // QUIZ-1000. A second Checkout would bill the subscriber twice.
    it('asks Stripe for no Checkout for an account that already pays', async () => {
        configure();
        const { fastify } = await readyApp();
        await postWebhook(fastify, checkoutCompletedEvent('auth0|pays-once'));

        await postCheckout(fastify, 'auth0|pays-once');

        expect(state.stripeBodies).toEqual([]);
    });

    it('answers 503 when the account read fails', async () => {
        configure();
        vi.stubEnv('DATABASE_URL', 'postgresql://user:secret@db.test/quiz');
        const { fastify } = await readyApp();

        const response = await postCheckout(fastify, 'auth0|checkout-outage');

        expect(response.statusCode).toBe(503);
    });

    it('sends Stripe a return address on APP_URL with the track', async () => {
        configure();
        vi.stubEnv('APP_URL', 'https://quiz.test/');
        const { fastify } = await readyApp();

        await postCheckout(fastify, 'auth0|new-payer', { url: '/api/checkout?track=ai-assisted-developer' });

        expect(state.stripeBodies[0].success_url).toBe('https://quiz.test/?track=ai-assisted-developer&checkout=success');
    });

    it('leaves out a track that does not exist', async () => {
        configure();
        vi.stubEnv('APP_URL', 'https://quiz.test/');
        const { fastify } = await readyApp();

        await postCheckout(fastify, 'auth0|new-payer', { url: '/api/checkout?track=no-such-track' });

        expect(state.stripeBodies[0].success_url).toBe('https://quiz.test/?checkout=success');
    });

    // QUIZ-978. A proxy chain sends a list, and the first value is the client's.
    it('builds the return address from the first forwarded protocol', async () => {
        configure();
        const { fastify } = await readyApp();

        await postCheckout(fastify, 'auth0|new-payer', { headers: { 'x-forwarded-proto': 'https,http', host: 'quiz.example' } });

        expect(state.stripeBodies[0].success_url).toBe('https://quiz.example/?checkout=success');
    });
});

describe('POST /api/stripe/webhook with a database that is down', () => {
    it('answers 500, so Stripe sends the event again', async () => {
        configure();
        vi.stubEnv('DATABASE_URL', 'postgresql://user:secret@db.test/quiz');
        const { fastify } = await readyApp();

        const response = await postWebhook(fastify, activeSubscriptionEvent('auth0|unlucky'));

        expect(response.statusCode).toBe(500);
    });
});

// QUIZ-997. With billing off a deletion cancels nothing, so a store that fails
// does not hold it back, as before billing.
describe('DELETE /api/me with billing off and a database that is down', () => {
    it('deletes the account', async () => {
        configure();
        vi.stubEnv('STRIPE_SECRET_KEY', '');
        vi.stubEnv('DATABASE_URL', 'postgresql://user:secret@db.test/quiz');
        const { fastify } = await readyApp();
        const token = await tokenFor('auth0|no-billing');

        const response = await fastify.inject({ method: 'DELETE', url: '/api/me', headers: { authorization: `Bearer ${token}` } });

        expect(response.statusCode).toBe(200);
    });
});

// QUIZ-1001. A read that fails is an outage, not a missing subscription.
describe('POST /api/billing-portal with a database that is down', () => {
    it('answers 503', async () => {
        configure();
        vi.stubEnv('DATABASE_URL', 'postgresql://user:secret@db.test/quiz');
        const { fastify } = await readyApp();
        const token = await tokenFor('auth0|portal-outage');

        const response = await fastify.inject({ method: 'POST', url: '/api/billing-portal', headers: { authorization: `Bearer ${token}` } });

        expect(response.statusCode).toBe(503);
    });
});

// QUIZ-1000. The portal opens for a customer and answers 404 for anyone else.
describe('POST /api/billing-portal for a verified account', () => {
    it('answers the portal address for a subscriber', async () => {
        configure();
        const { fastify } = await readyApp();
        await postWebhook(fastify, checkoutCompletedEvent('auth0|portal-payer'));

        const response = await postCheckout(fastify, 'auth0|portal-payer', { url: '/api/billing-portal' });

        expect(response.json()).toEqual({ url: 'https://billing.stripe.test/session' });
    });

    it('answers 404 for an account with no customer', async () => {
        configure();
        const { fastify } = await readyApp();

        const response = await postCheckout(fastify, 'auth0|portal-stranger', { url: '/api/billing-portal' });

        expect(response.statusCode).toBe(404);
    });
});
