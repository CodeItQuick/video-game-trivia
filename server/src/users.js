const { neon } = require('@neondatabase/serverless');
const { absent } = require('./absent.json');

/**
The billing state of each account. QUIZ-952.

Keyed by the Auth0 subject. A browser GUID never gets a row, because only a
verified account can start a Checkout. QUIZ-139 reopened for this table.
*/

/**
The Stripe statuses that open the paid branches. A `past_due` subscription
is locked while Stripe retries the card, and opens again when a retry pays.
*/
const ENTITLED_STATUSES = new Set(['active', 'trialing']);

/**
QUIZ-970. The statuses that Stripe still bills. A new Checkout for one of them
makes a second subscription, so a past-due player fixes the card instead.
*/
const PAYMENT_DUE_STATUSES = new Set(['past_due', 'unpaid']);
const BILLED_STATUSES = ENTITLED_STATUSES.union(PAYMENT_DUE_STATUSES);

/**
QUIZ-971. The statuses that end a subscription for good. An event with one of
them updates a row and never makes one, so a deleted account stays deleted.
*/
const ENDED_STATUSES = new Set(['canceled', 'incomplete_expired']);

/**
True when an event time is strictly before the stored one. An unknown time on
either side is not older, so a row from before migration 013 still updates.
Two events in the same second both apply, in arrival order.
*/
function isOlder(eventAt, lastEventAt) {
    const isKnown = Boolean(eventAt) && Boolean(lastEventAt);
    return isKnown && new Date(eventAt) < new Date(lastEventAt);
}

/**
True when an event ends a subscription other than the one that opens the
account (QUIZ-959). That event must not lock an account that still pays.
*/
function isOtherSubscriptionEnding(row, { subscriptionId, status }) {
    const isOther = Boolean(row.subscriptionId) && Boolean(subscriptionId) && row.subscriptionId !== subscriptionId;
    return isOther && ENTITLED_STATUSES.has(row.status) && !ENTITLED_STATUSES.has(status);
}

class InMemoryUsers {
    #rows = new Map();

    #row(playerId) {
        const row = this.#rows.get(playerId) ?? { customerId: absent, status: absent, currentPeriodEnd: absent };
        return row;
    }

    async customerOf(playerId) {
        const customerId = this.#rows.get(playerId)?.customerId ?? absent;
        return customerId;
    }

    async customerToCancel(playerId) {
        const customerId = await this.customerOf(playerId);
        return customerId;
    }

    async checkoutState(playerId) {
        const row = this.#row(playerId);
        return { isBilled: BILLED_STATUSES.has(row.status), customerId: row.customerId ?? absent };
    }

    async billingStatusOf(playerId) {
        const { status } = this.#row(playerId);
        return { subscribed: ENTITLED_STATUSES.has(status), paymentDue: PAYMENT_DUE_STATUSES.has(status) };
    }

    async isEntitled(playerId) {
        const status = this.#rows.get(playerId)?.status;
        const hasEntitlement = ENTITLED_STATUSES.has(status);
        return hasEntitlement;
    }

    /**
    A finished Checkout. It names the customer and opens the account, unless a
    subscription event already set a status.
    */
    async recordCheckout(playerId, customerId) {
        const row = this.#row(playerId);
        const status = row.status ?? 'active';
        this.#rows.set(playerId, { ...row, customerId, status });
    }

    /**
    A subscription event. Its status replaces the stored one, unless the event
    is older than the last one applied (QUIZ-958).
    */
    async recordSubscription(playerId, { customerId, subscriptionId, status, currentPeriodEnd, eventAt }) {
        if (ENDED_STATUSES.has(status) && !this.#rows.has(playerId)) {return;}
        const row = this.#row(playerId);
        const isStale = isOlder(eventAt, row.lastEventAt) || isOtherSubscriptionEnding(row, { subscriptionId, status });
        if (isStale) {return;}
        const knownCustomerId = customerId ?? row.customerId;
        const knownSubscriptionId = subscriptionId ?? row.subscriptionId;
        const lastEventAt = eventAt ?? row.lastEventAt;
        this.#rows.set(playerId, { customerId: knownCustomerId, subscriptionId: knownSubscriptionId, status, currentPeriodEnd, lastEventAt });
    }

    async forget(playerId) {
        this.#rows.delete(playerId);
    }
}

/**
The durable store. A write that fails throws, so the webhook answers 500 and
Stripe sends the event again. An entitlement read that fails answers locked.
*/
class PostgresUsers {
    #sql;
    #fallback = new InMemoryUsers();
    #logger;

    constructor({ connectionString, logger, sql } = {}) {
        const databaseUrl = connectionString ?? process.env.DATABASE_URL;
        this.#sql = sql ?? neon(databaseUrl);
        this.#logger = logger ?? console;
    }

    async customerOf(playerId) {
        try {
            const rows = await this.#sql`SELECT stripe_customer_id FROM users WHERE player_id = ${playerId}`;
            const customerId = rows[0]?.stripe_customer_id ?? absent;
            return customerId;
        } catch (error) {
            const failure = `[users] customer read fell back to memory: ${error.message}`;
            this.#logger.error(failure);
            const remembered = await this.#fallback.customerOf(playerId);
            return remembered;
        }
    }

    /**
    The customer for an account deletion. Unlike customerOf it throws when the
    read fails, because an empty answer there forgets a customer that still pays.
    */
    async customerToCancel(playerId) {
        const rows = await this.#sql`SELECT stripe_customer_id FROM users WHERE player_id = ${playerId}`;
        const customerId = rows[0]?.stripe_customer_id ?? absent;
        return customerId;
    }

    /**
    The state a Checkout needs. Unlike isEntitled and customerOf it throws when
    the read fails, because a false "not subscribed" there bills twice (QUIZ-968).
    */
    async checkoutState(playerId) {
        const rows = await this.#sql`SELECT stripe_customer_id, subscription_status FROM users WHERE player_id = ${playerId}`;
        const isBilled = BILLED_STATUSES.has(rows[0]?.subscription_status);
        return { isBilled, customerId: rows[0]?.stripe_customer_id ?? absent };
    }

    /**
    What the track page shows. A failed read shows neither, as isEntitled locks.
    */
    async billingStatusOf(playerId) {
        try {
            const rows = await this.#sql`SELECT subscription_status FROM users WHERE player_id = ${playerId}`;
            const status = rows[0]?.subscription_status;
            return { subscribed: ENTITLED_STATUSES.has(status), paymentDue: PAYMENT_DUE_STATUSES.has(status) };
        } catch (error) {
            const failure = `[users] billing status read failed: ${error.message}`;
            this.#logger.error(failure);
            return { subscribed: false, paymentDue: false };
        }
    }

    async isEntitled(playerId) {
        try {
            const rows = await this.#sql`SELECT subscription_status FROM users WHERE player_id = ${playerId}`;
            const status = rows[0]?.subscription_status;
            const hasEntitlement = ENTITLED_STATUSES.has(status);
            return hasEntitlement;
        } catch (error) {
            // QUIZ-960. Memory can still hold "active" after another instance
            // wrote the cancellation, so a failed read locks.
            const failure = `[users] entitlement read failed, so the account is locked: ${error.message}`;
            this.#logger.error(failure);
            return false;
        }
    }

    async recordCheckout(playerId, customerId) {
        await this.#fallback.recordCheckout(playerId, customerId);
        try {
            await this.#sql`
                INSERT INTO users (player_id, stripe_customer_id, subscription_status)
                VALUES (${playerId}, ${customerId}, 'active')
                ON CONFLICT (player_id) DO UPDATE
                    SET stripe_customer_id = EXCLUDED.stripe_customer_id,
                        subscription_status = COALESCE(users.subscription_status, 'active'),
                        updated_at = now()
            `;
        } catch (error) {
            const failure = `[users] checkout write failed: ${error.message}`;
            this.#logger.error(failure);
            throw error;
        }
    }

    async recordSubscription(playerId, subscription) {
        const { customerId, subscriptionId, status, currentPeriodEnd, eventAt } = subscription;
        await this.#fallback.recordSubscription(playerId, subscription);
        try {
            if (ENDED_STATUSES.has(status)) {
                await this.#sql`
                    UPDATE users
                    SET stripe_customer_id = COALESCE(${customerId}::text, stripe_customer_id),
                        subscription_id = COALESCE(${subscriptionId}::text, subscription_id),
                        subscription_status = ${status},
                        current_period_end = ${currentPeriodEnd}::timestamptz,
                        last_event_at = COALESCE(${eventAt}::timestamptz, last_event_at),
                        updated_at = now()
                    WHERE player_id = ${playerId}
                      AND (last_event_at IS NULL
                           OR ${eventAt}::timestamptz IS NULL
                           OR ${eventAt}::timestamptz >= last_event_at)
                      AND NOT (subscription_id IS NOT NULL
                               AND ${subscriptionId}::text IS NOT NULL
                               AND subscription_id <> ${subscriptionId}::text
                               AND subscription_status IN ('active', 'trialing'))
                `;
                return;
            }
            await this.#sql`
                INSERT INTO users (player_id, stripe_customer_id, subscription_id, subscription_status, current_period_end, last_event_at)
                VALUES (${playerId}, ${customerId}, ${subscriptionId}, ${status}, ${currentPeriodEnd}, ${eventAt})
                ON CONFLICT (player_id) DO UPDATE
                    SET stripe_customer_id = COALESCE(EXCLUDED.stripe_customer_id, users.stripe_customer_id),
                        subscription_id = COALESCE(EXCLUDED.subscription_id, users.subscription_id),
                        subscription_status = EXCLUDED.subscription_status,
                        current_period_end = EXCLUDED.current_period_end,
                        last_event_at = COALESCE(EXCLUDED.last_event_at, users.last_event_at),
                        updated_at = now()
                    WHERE (users.last_event_at IS NULL
                           OR EXCLUDED.last_event_at IS NULL
                           OR EXCLUDED.last_event_at >= users.last_event_at)
                      AND NOT (users.subscription_id IS NOT NULL
                               AND EXCLUDED.subscription_id IS NOT NULL
                               AND users.subscription_id <> EXCLUDED.subscription_id
                               AND users.subscription_status IN ('active', 'trialing')
                               AND EXCLUDED.subscription_status NOT IN ('active', 'trialing'))
            `;
        } catch (error) {
            const failure = `[users] subscription write failed: ${error.message}`;
            this.#logger.error(failure);
            throw error;
        }
    }

    async forget(playerId) {
        await this.#fallback.forget(playerId);
        try {
            await this.#sql`DELETE FROM users WHERE player_id = ${playerId}`;
        } catch (error) {
            const failure = `[users] forget failed: ${error.message}`;
            this.#logger.error(failure);
            throw error;
        }
    }
}

// One per process, not one per app, for the reason answered-questions.js gives.
const sharedMemory = new InMemoryUsers();

/**
Postgres when DATABASE_URL names one, memory otherwise, said out loud.
*/
function createUsers({ logger } = {}) {
    if (process.env.DATABASE_URL) {
        const postgresUsers = new PostgresUsers({ logger });
        return postgresUsers;
    }
    const warningLogger = logger ?? console;
    warningLogger.warn('[users] DATABASE_URL is not set, so subscriptions are in memory and are lost at restart');
    return sharedMemory;
}

module.exports = {
    InMemoryUsers,
    PostgresUsers,
    createUsers,
    ENTITLED_STATUSES,
};
