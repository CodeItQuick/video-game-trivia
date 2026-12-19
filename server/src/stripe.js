const crypto = require('node:crypto');
const { absent } = require('./absent.json');
const { ENTITLED_STATUSES, BILLED_STATUSES } = require('./users');

/**
Stripe, through its HTTP API. QUIZ-952 to QUIZ-954.

Three calls and one signature check do not need the SDK. `fetch` is
injected, as `deleteAuth0User` takes it, so a test never reaches Stripe.
*/

const STRIPE_API = 'https://api.stripe.com/v1';

/**
How old a signed event may be, in seconds. Stripe's own libraries use five
minutes, which stops a captured event from being replayed later.
*/
const SIGNATURE_TOLERANCE_SECONDS = 300;

/**
How long one Stripe call may take. QUIZ-957: a call that hangs held the
account deletion open after its local rows were gone.
*/
const STRIPE_TIMEOUT_MS = 10_000;

/**
The keys, or undefined when billing is not configured. A deployment with no
keys locks nothing, as a deployment with no Auth0 tenant stays anonymous.
*/
function stripeConfig(environment = process.env) {
    const secretKey = (environment.STRIPE_SECRET_KEY ?? '').trim();
    const webhookSecret = (environment.STRIPE_WEBHOOK_SECRET ?? '').trim();
    const priceId = (environment.STRIPE_PRICE_ID ?? '').trim();
    const isConfigured = Boolean(secretKey) && Boolean(webhookSecret) && Boolean(priceId);
    return isConfigured ? { secretKey, webhookSecret, priceId } : undefined;
}

/**
POSTs a form to Stripe and answers the `url` of the session it made.
Throws when Stripe refuses, so the route can answer 502.
*/
async function postForStripeUrl(config, path, fields, fetchImpl) {
    const body = new URLSearchParams(fields);
    const request = {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${config.secretKey}`,
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body,
        signal: AbortSignal.timeout(STRIPE_TIMEOUT_MS),
    };
    const response = await fetchImpl(`${STRIPE_API}${path}`, request);
    const answer = await response.json();
    if (!response.ok || !answer.url) {
        const reason = answer.error?.message ?? `status ${response.status}`;
        throw new Error(`Stripe refused ${path}: ${reason}`);
    }
    return answer.url;
}

/**
A Checkout for the monthly price. The subscription carries the account in
its metadata, so a subscription event that arrives before the Checkout event
still finds its account.
*/
async function createCheckoutUrl(config, { playerId, customerId, returnUrl }, fetchImpl = fetch) {
    const returnWith = outcome => {
        const address = new URL(returnUrl);
        address.searchParams.set('checkout', outcome);
        return address.href;
    };
    const fields = {
        mode: 'subscription',
        'line_items[0][price]': config.priceId,
        'line_items[0][quantity]': '1',
        client_reference_id: playerId,
        'subscription_data[metadata][player_id]': playerId,
        success_url: returnWith('success'),
        cancel_url: returnWith('cancelled'),
        ...(customerId && { customer: customerId }),
    };
    const url = await postForStripeUrl(config, '/checkout/sessions', fields, fetchImpl);
    return url;
}

/**
A Customer Portal session, where a player cancels or changes the card.
*/
async function createPortalUrl(config, { customerId, returnUrl }, fetchImpl = fetch) {
    const fields = { customer: customerId, return_url: returnUrl };
    const url = await postForStripeUrl(config, '/billing_portal/sessions', fields, fetchImpl);
    return url;
}

/**
QUIZ-956. Cancels every live subscription of a customer at once. Answers
true only when Stripe confirmed each one, so the caller keeps the customer id
when it did not, and the player can still cancel later.
*/
async function didCancelSubscriptions(config, customerId, fetchImpl = fetch) {
    const authorization = { Authorization: `Bearer ${config.secretKey}` };
    try {
        const encodedCustomer = encodeURIComponent(customerId);
        const listUrl = `${STRIPE_API}/subscriptions?customer=${encodedCustomer}&status=all&limit=100`;
        const listed = await fetchImpl(listUrl, { headers: authorization, signal: AbortSignal.timeout(STRIPE_TIMEOUT_MS) });
        if (!listed.ok) {return false;}
        const { data: subscriptions = [] } = await listed.json();
        const live = subscriptions.filter(subscription => subscription.status !== 'canceled');
        const cancellations = live.map(subscription => {
            const cancelUrl = `${STRIPE_API}/subscriptions/${encodeURIComponent(subscription.id)}`;
            return fetchImpl(cancelUrl, { method: 'DELETE', headers: authorization, signal: AbortSignal.timeout(STRIPE_TIMEOUT_MS) });
        });
        const responses = await Promise.all(cancellations);
        const isEveryCancelled = responses.every(response => response.ok);
        return isEveryCancelled;
    } catch {
        return false;
    }
}

/**
QUIZ-969. The customer's subscription that opens the paid branches, else one
that Stripe still bills (QUIZ-998), or absent. Throws when Stripe refuses, so
the webhook answers 500 and Stripe retries.
*/
async function liveSubscriptionOf(config, customerId, fetchImpl = fetch) {
    const encodedCustomer = encodeURIComponent(customerId);
    const listUrl = `${STRIPE_API}/subscriptions?customer=${encodedCustomer}&status=all&limit=100`;
    const authorization = { Authorization: `Bearer ${config.secretKey}` };
    const listed = await fetchImpl(listUrl, { headers: authorization, signal: AbortSignal.timeout(STRIPE_TIMEOUT_MS) });
    if (!listed.ok) {throw new Error(`Stripe refused the subscription list: status ${listed.status}`);}
    const { data: subscriptions = [] } = await listed.json();
    const entitled = subscriptions.find(subscription => ENTITLED_STATUSES.has(subscription.status));
    const billed = subscriptions.find(subscription => BILLED_STATUSES.has(subscription.status));
    return entitled ?? billed ?? absent;
}

/**
The event in a webhook body, or undefined when the signature does not verify.

The signature is an HMAC of `<timestamp>.<raw body>`, so this must see the
bytes Stripe sent, not a body that was parsed and serialized again.
*/
function verifiedEvent(rawBody, signatureHeader, webhookSecret, nowSeconds = Math.floor(Date.now() / 1000)) {
    const parts = String(signatureHeader ?? '').split(',');
    const pairs = parts.map(part => {
        const [key, ...rest] = part.split('=');
        return [key.trim(), rest.join('=')];
    });
    const timestamp = Number(pairs.find(([key]) => key === 't')?.[1]);
    const signatures = pairs.filter(([key]) => key === 'v1').map(([, value]) => value);
    const isFresh = Number.isFinite(timestamp) && Math.abs(nowSeconds - timestamp) <= SIGNATURE_TOLERANCE_SECONDS;
    if (!isFresh || signatures.length === 0) {return;}

    const expected = crypto.createHmac('sha256', webhookSecret).update(`${timestamp}.${rawBody}`).digest();
    const isSigned = signatures.some(signature => {
        const given = Buffer.from(signature, 'hex');
        const isSameLength = given.length === expected.length;
        return isSameLength && crypto.timingSafeEqual(given, expected);
    });
    if (!isSigned) {return;}

    try {
        const event = JSON.parse(rawBody);
        return event;
    } catch {
        return;
    }
}

const SUBSCRIPTION_EVENTS = new Set([
    'customer.subscription.created',
    'customer.subscription.updated',
    'customer.subscription.deleted',
]);

/**
The end of the paid period as an ISO string, or null. Newer API versions
keep it on the subscription item, and older ones on the subscription.
*/
function periodEndOf(subscription) {
    const seconds = subscription.items?.data?.[0]?.current_period_end ?? subscription.current_period_end;
    const periodEnd = typeof seconds === 'number' ? new Date(seconds * 1000).toISOString() : absent;
    return periodEnd;
}

/**
The subscription state that one subscription event leaves. An event that ends
one subscription records another live one of the same customer in its place,
so the account stays open while it pays (QUIZ-969). When Stripe lists the
event's own subscription as live, its live status wins over a stale event of
the same second (QUIZ-996).
*/
async function subscriptionToRecord(event, findLiveSubscription) {
    const object = event.data.object;
    const isDeleted = event.type === 'customer.subscription.deleted';
    const status = isDeleted ? 'canceled' : object.status;
    const eventAt = typeof event.created === 'number' ? new Date(event.created * 1000).toISOString() : absent;
    const isEnding = !ENTITLED_STATUSES.has(status) && Boolean(object.customer);
    const live = isEnding ? await findLiveSubscription(object.customer) : absent;
    const source = live ?? object;
    return {
        customerId: object.customer ?? absent,
        subscriptionId: source.id ?? absent,
        status: live ? live.status : status,
        currentPeriodEnd: periodEndOf(source),
        eventAt,
    };
}

/**
Writes one verified event to the users store. Answers true when the event
changed an account. Applying the same event twice leaves the same row.
*/
async function applyEvent(event, users, findLiveSubscription = async () => absent) {
    const object = event?.data?.object ?? {};

    if (event?.type === 'checkout.session.completed') {
        const playerId = object.client_reference_id;
        const isSubscription = object.mode === 'subscription';
        if (!isSubscription || !playerId || !object.customer) {return false;}
        // QUIZ-971. An end event before this one writes no row, so Stripe says
        // whether the subscription is still live.
        const live = await findLiveSubscription(object.customer);
        if (!ENTITLED_STATUSES.has(live?.status)) {return false;}
        await users.recordCheckout(playerId, object.customer);
        return true;
    }

    if (SUBSCRIPTION_EVENTS.has(event?.type)) {
        const playerId = object.metadata?.player_id;
        if (!playerId) {return false;}
        const subscription = await subscriptionToRecord(event, findLiveSubscription);
        await users.recordSubscription(playerId, subscription);
        return true;
    }

    return false;
}

module.exports = {
    stripeConfig,
    createCheckoutUrl,
    createPortalUrl,
    didCancelSubscriptions,
    liveSubscriptionOf,
    verifiedEvent,
    applyEvent,
};
