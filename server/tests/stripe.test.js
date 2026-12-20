import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';
import { WEBHOOK_SECRET as SECRET, signatureFor } from './support/stripe.js';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { verifiedEvent, applyEvent, createCheckoutUrl, didCancelSubscriptions, liveSubscriptionOf, stripeConfig } = require('../src/stripe');
const { InMemoryUsers } = require('../src/users');
const { absent } = require('../src/absent.json');

/**
QUIZ-952 to QUIZ-954. The Stripe signature check, the events that change an
account, and the Checkout request. No test reaches Stripe.
*/
const NOW = 1_766_000_000;
const ACCOUNT = 'auth0|payer';

/**
A fetch that answers a session URL and keeps each request it was given.
*/
const recordingFetch = requests => async (url, request) => {
    requests.push({ url, fields: Object.fromEntries(request.body) });
    return { ok: true, json: async () => ({ url: 'https://checkout.stripe.test/session' }) };
};

/**
A Stripe that lists one live and one cancelled subscription, and answers each
cancellation with `isCancelAccepted`. It keeps each request it was given.
*/
const stripeWithSubscriptions = (requests, isCancelAccepted) => async (url, request = {}) => {
    requests.push({ url, method: request.method ?? 'GET' });
    if (request.method === 'DELETE') {return { ok: isCancelAccepted, json: async () => ({}) };}
    const data = [{ id: 'sub_live', status: 'active' }, { id: 'sub_old', status: 'canceled' }];
    return { ok: true, json: async () => ({ data }) };
};

/**
A Stripe that lists one cancelled and one past-due subscription. QUIZ-998.
*/
const pastDueListing = async () => ({ ok: true, json: async () => ({ data: [{ id: 'sub_old', status: 'canceled' }, { id: 'sub_due', status: 'past_due' }] }) });

/**
A fetch that answers Stripe's refusal of an unknown price.
*/
const refusingFetch = async () => ({ ok: false, status: 400, json: async () => ({ error: { message: 'No such price' } }) });

const checkoutCompleted = {
    type: 'checkout.session.completed',
    data: { object: { mode: 'subscription', client_reference_id: ACCOUNT, customer: 'cus_1' } },
};

const subscriptionEvent = (type, status, created) => ({
    type,
    created,
    data: {
        object: {
            customer: 'cus_1',
            status,
            metadata: { player_id: ACCOUNT },
            items: { data: [{ current_period_end: 1_768_000_000 }] },
        },
    },
});

/**
A Stripe lookup that finds sub_1 still live. QUIZ-969.
*/
const findFirstSubscription = async () => ({ id: 'sub_1', status: 'active' });

/**
A store that holds one account opened by a Checkout, as every subscriber is
(QUIZ-995).
*/
const subscribedUsers = async () => {
    const users = new InMemoryUsers();
    await applyEvent(checkoutCompleted, users, findFirstSubscription);
    return users;
};

/**
A subscription event for one named subscription. QUIZ-959.
*/
const eventFor = (subscriptionId, type) => {
    const event = subscriptionEvent(type, 'active');
    event.data.object.id = subscriptionId;
    return event;
};

describe('verifiedEvent', () => {
    it('answers the event of a body signed with the webhook secret', () => {
        const body = '{"type":"ping"}';
        const header = signatureFor(body, NOW);

        const event = verifiedEvent(body, header, SECRET, NOW);

        expect(event).toEqual({ type: 'ping' });
    });

    it('refuses a body signed with another secret', () => {
        const body = '{"type":"ping"}';
        const header = signatureFor(body, NOW, 'whsec_other');

        const event = verifiedEvent(body, header, SECRET, NOW);

        expect(event).toBeUndefined();
    });

    it('refuses a body changed after it was signed', () => {
        const header = signatureFor('{"type":"ping"}', NOW);

        const event = verifiedEvent('{"type":"pong"}', header, SECRET, NOW);

        expect(event).toBeUndefined();
    });

    it('refuses a signature older than five minutes', () => {
        const body = '{"type":"ping"}';
        const header = signatureFor(body, NOW - 301);

        const event = verifiedEvent(body, header, SECRET, NOW);

        expect(event).toBeUndefined();
    });

    it('refuses a request with no signature header', () => {
        const event = verifiedEvent('{"type":"ping"}', undefined, SECRET, NOW);

        expect(event).toBeUndefined();
    });
});

describe('applyEvent', () => {
    it('opens the account of a finished Checkout', async () => {
        const users = new InMemoryUsers();

        await applyEvent(checkoutCompleted, users, findFirstSubscription);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(true);
    });

    it('records the customer of a finished Checkout', async () => {
        const users = new InMemoryUsers();

        await applyEvent(checkoutCompleted, users, findFirstSubscription);

        const customerId = await users.customerOf(ACCOUNT);
        expect(customerId).toBe('cus_1');
    });

    it('locks the account when its subscription is deleted', async () => {
        const users = new InMemoryUsers();
        await applyEvent(checkoutCompleted, users, findFirstSubscription);

        await applyEvent(subscriptionEvent('customer.subscription.deleted', 'active'), users);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(false);
    });

    // QUIZ-1002. A returning subscriber opens on the Checkout event.
    it('opens a returning subscriber on the Checkout event', async () => {
        const users = await subscribedUsers();
        await applyEvent(subscriptionEvent('customer.subscription.deleted', 'active'), users);

        await applyEvent(checkoutCompleted, users, findFirstSubscription);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(true);
    });

    it('keeps a cancellation when the Checkout event arrives after it', async () => {
        const users = new InMemoryUsers();
        await applyEvent(subscriptionEvent('customer.subscription.updated', 'canceled'), users);

        await applyEvent(checkoutCompleted, users);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(false);
    });

    it('does not open a Checkout whose subscription Stripe no longer has live', async () => {
        const users = new InMemoryUsers();

        const applied = await applyEvent(checkoutCompleted, users);

        expect(applied).toBe(false);
    });

    it('writes no row for a cancellation of an account it does not know', async () => {
        const users = new InMemoryUsers();

        await applyEvent(subscriptionEvent('customer.subscription.deleted', 'active'), users);

        const customerId = await users.customerOf(ACCOUNT);
        expect(customerId).toBe(absent);
    });

    it('keeps a deleted account deleted when its cancellation arrives', async () => {
        const users = new InMemoryUsers();
        await applyEvent(checkoutCompleted, users, findFirstSubscription);
        await users.forget(ACCOUNT);

        await applyEvent(subscriptionEvent('customer.subscription.deleted', 'active'), users);

        const customerId = await users.customerOf(ACCOUNT);
        expect(customerId).toBe(absent);
    });

    it('keeps a deleted account deleted when a late update arrives', async () => {
        const users = await subscribedUsers();
        await users.forget(ACCOUNT);

        await applyEvent(subscriptionEvent('customer.subscription.updated', 'active', 150), users);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(false);
    });

    it('keeps a paid account open when a stale event of the same second arrives', async () => {
        const users = await subscribedUsers();
        const paid = subscriptionEvent('customer.subscription.updated', 'active', 100);
        paid.data.object.id = 'sub_1';
        const stale = subscriptionEvent('customer.subscription.created', 'incomplete', 100);
        stale.data.object.id = 'sub_1';
        await applyEvent(paid, users);

        await applyEvent(stale, users, findFirstSubscription);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(true);
    });

    // QUIZ-998. Stripe still bills the past-due subscription.
    it('keeps a past-due account billed when another subscription ends', async () => {
        const users = await subscribedUsers();
        const pastDue = subscriptionEvent('customer.subscription.updated', 'past_due');
        pastDue.data.object.id = 'sub_1';
        await applyEvent(pastDue, users);

        await applyEvent(eventFor('sub_2', 'customer.subscription.deleted'), users);

        const state = await users.checkoutState(ACCOUNT);
        expect(state.isBilled).toBe(true);
    });

    it('does not open a Checkout whose only subscription is past due', async () => {
        const users = new InMemoryUsers();

        const applied = await applyEvent(checkoutCompleted, users, async () => ({ id: 'sub_1', status: 'past_due' }));

        expect(applied).toBe(false);
    });

    // QUIZ-999. Stripe times events to the second, so two can tie.
    it('keeps a cancellation when an update of the same second arrives after it', async () => {
        const users = await subscribedUsers();
        await applyEvent(subscriptionEvent('customer.subscription.deleted', 'active', 300), users);

        await applyEvent(subscriptionEvent('customer.subscription.updated', 'active', 300), users);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(false);
    });

    it('keeps a cancellation when an older update arrives after it', async () => {
        const users = await subscribedUsers();
        await applyEvent(subscriptionEvent('customer.subscription.updated', 'active', 100), users);
        await applyEvent(subscriptionEvent('customer.subscription.deleted', 'active', 300), users);

        await applyEvent(subscriptionEvent('customer.subscription.updated', 'active', 200), users);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(false);
    });

    it('applies an update that is newer than the stored one', async () => {
        const users = await subscribedUsers();
        await applyEvent(subscriptionEvent('customer.subscription.updated', 'past_due', 100), users);

        await applyEvent(subscriptionEvent('customer.subscription.updated', 'active', 200), users);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(true);
    });

    it('keeps the account open when a second subscription ends', async () => {
        const users = await subscribedUsers();
        await applyEvent(eventFor('sub_1', 'customer.subscription.created'), users);
        await applyEvent(eventFor('sub_2', 'customer.subscription.created'), users);

        await applyEvent(eventFor('sub_1', 'customer.subscription.deleted'), users);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(true);
    });

    it('keeps the account open when the subscription it follows ends and another still pays', async () => {
        const users = await subscribedUsers();
        await applyEvent(eventFor('sub_1', 'customer.subscription.created'), users);
        await applyEvent(eventFor('sub_2', 'customer.subscription.created'), users);

        await applyEvent(eventFor('sub_2', 'customer.subscription.deleted'), users, findFirstSubscription);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(true);
    });

    it('locks the account when the subscription it follows ends', async () => {
        const users = await subscribedUsers();
        await applyEvent(eventFor('sub_1', 'customer.subscription.created'), users);

        await applyEvent(eventFor('sub_1', 'customer.subscription.deleted'), users);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(false);
    });

    it('locks a past-due subscription', async () => {
        const users = await subscribedUsers();

        await applyEvent(subscriptionEvent('customer.subscription.updated', 'past_due'), users);

        const entitled = await users.isEntitled(ACCOUNT);
        expect(entitled).toBe(false);
    });

    it('ignores a subscription event that names no account', async () => {
        const users = new InMemoryUsers();
        const event = subscriptionEvent('customer.subscription.updated', 'active');
        event.data.object.metadata = {};

        const applied = await applyEvent(event, users);

        expect(applied).toBe(false);
    });
});

describe('createCheckoutUrl', () => {
    it('asks Stripe for a subscription Checkout that carries the account', async () => {
        const requests = [];
        const fetchImpl = recordingFetch(requests);
        const config = { secretKey: 'sk_test_fake', webhookSecret: SECRET, priceId: 'price_9' };

        await createCheckoutUrl(config, { playerId: ACCOUNT, returnUrl: 'https://quiz.test/' }, fetchImpl);

        expect(requests).toEqual([{
            url: 'https://api.stripe.com/v1/checkout/sessions',
            fields: {
                mode: 'subscription',
                'line_items[0][price]': 'price_9',
                'line_items[0][quantity]': '1',
                client_reference_id: ACCOUNT,
                'subscription_data[metadata][player_id]': ACCOUNT,
                success_url: 'https://quiz.test/?checkout=success',
                cancel_url: 'https://quiz.test/?checkout=cancelled',
            },
        }]);
    });

    it('keeps the track of the return address', async () => {
        const requests = [];
        const fetchImpl = recordingFetch(requests);
        const config = { secretKey: 'sk_test_fake', webhookSecret: SECRET, priceId: 'price_9' };
        const returnUrl = 'https://quiz.test/?track=ai-assisted-developer';

        await createCheckoutUrl(config, { playerId: ACCOUNT, returnUrl }, fetchImpl);

        const { success_url: successUrl } = requests[0].fields;
        expect(successUrl).toBe('https://quiz.test/?track=ai-assisted-developer&checkout=success');
    });

    it('throws when Stripe refuses', async () => {
        const config = { secretKey: 'sk_test_fake', webhookSecret: SECRET, priceId: 'price_missing' };

        const checkout = createCheckoutUrl(config, { playerId: ACCOUNT, returnUrl: 'https://quiz.test/' }, refusingFetch);

        await expect(checkout).rejects.toThrow('Stripe refused /checkout/sessions: No such price');
    });
});

describe('liveSubscriptionOf', () => {
    const CONFIG = { secretKey: 'sk_test_fake', webhookSecret: SECRET, priceId: 'price_9' };

    it('answers the live subscription of the customer', async () => {
        const fetchImpl = stripeWithSubscriptions([], true);

        const live = await liveSubscriptionOf(CONFIG, 'cus_1', fetchImpl);

        expect(live).toEqual({ id: 'sub_live', status: 'active' });
    });

    // QUIZ-998. Stripe still bills a past-due subscription.
    it('answers a past-due subscription when none is active', async () => {
        const live = await liveSubscriptionOf(CONFIG, 'cus_1', pastDueListing);

        expect(live).toEqual({ id: 'sub_due', status: 'past_due' });
    });

    it('throws when Stripe refuses the list', async () => {
        const reading = liveSubscriptionOf(CONFIG, 'cus_1', refusingFetch);

        await expect(reading).rejects.toThrow('Stripe refused the subscription list: status 400');
    });
});

describe('didCancelSubscriptions', () => {
    const CONFIG = { secretKey: 'sk_test_fake', webhookSecret: SECRET, priceId: 'price_9' };

    it('cancels each live subscription of the customer', async () => {
        const requests = [];
        const fetchImpl = stripeWithSubscriptions(requests, true);

        await didCancelSubscriptions(CONFIG, 'cus_1', fetchImpl);

        const cancelled = requests.filter(request => request.method === 'DELETE').map(request => request.url);
        expect(cancelled).toEqual(['https://api.stripe.com/v1/subscriptions/sub_live']);
    });

    it('gives each Stripe call a time limit', async () => {
        const signals = [];
        const fetchImpl = async (url, request) => {
            signals.push(request.signal instanceof AbortSignal);
            return stripeWithSubscriptions([], true)(url, request);
        };

        await didCancelSubscriptions(CONFIG, 'cus_1', fetchImpl);

        expect(signals).toEqual([true, true]);
    });

    it('is false when Stripe refuses a cancellation', async () => {
        const fetchImpl = stripeWithSubscriptions([], false);

        const isCancelled = await didCancelSubscriptions(CONFIG, 'cus_1', fetchImpl);

        expect(isCancelled).toBe(false);
    });
});

describe('stripeConfig', () => {
    it('is off when one of the three keys is missing', () => {
        const environment = { STRIPE_SECRET_KEY: 'sk_test_fake', STRIPE_WEBHOOK_SECRET: SECRET };

        const config = stripeConfig(environment);

        expect(config).toBeUndefined();
    });
});
