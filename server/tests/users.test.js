import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { InMemoryUsers, PostgresUsers } = require('../src/users');
const { absent } = require('../src/absent.json');

/**
QUIZ-952. A database that is down must not lose a payment: the write throws,
so the webhook answers 500 and Stripe sends the event again.
*/
const silentLogger = { error: () => {}, warn: () => {} };
const downDatabase = async () => {
    throw new Error('connection refused');
};
const canceledDatabase = async () => [{ subscription_status: 'canceled' }];
const subscriberDatabase = async () => [{ stripe_customer_id: 'cus_1', subscription_status: 'active' }];
const pastDueDatabase = async () => [{ stripe_customer_id: 'cus_1', subscription_status: 'past_due' }];

describe('PostgresUsers', () => {
    it('throws when the Checkout write fails', async () => {
        const users = new PostgresUsers({ sql: downDatabase, logger: silentLogger });

        const writing = users.recordCheckout('auth0|payer', 'cus_1');

        await expect(writing).rejects.toThrow('connection refused');
    });

    it('throws when the subscription write fails', async () => {
        const users = new PostgresUsers({ sql: downDatabase, logger: silentLogger });

        const writing = users.recordSubscription('auth0|payer', { customerId: 'cus_1', status: 'active', currentPeriodEnd: absent });

        await expect(writing).rejects.toThrow('connection refused');
    });

    it('throws when the read for a deletion fails', async () => {
        const users = new PostgresUsers({ sql: downDatabase, logger: silentLogger });

        const reading = users.customerToCancel('auth0|payer');

        await expect(reading).rejects.toThrow('connection refused');
    });

    it('throws when the delete fails', async () => {
        const users = new PostgresUsers({ sql: downDatabase, logger: silentLogger });

        const forgetting = users.forget('auth0|payer');

        await expect(forgetting).rejects.toThrow('connection refused');
    });

    it('locks the account when the entitlement read fails', async () => {
        const users = new PostgresUsers({ sql: downDatabase, logger: silentLogger });

        const entitled = await users.isEntitled('auth0|payer');

        expect(entitled).toBe(false);
    });

    it('throws when the read for a Checkout fails', async () => {
        const users = new PostgresUsers({ sql: downDatabase, logger: silentLogger });

        const reading = users.checkoutState('auth0|payer');

        await expect(reading).rejects.toThrow('connection refused');
    });

    it('reads a subscriber for a Checkout from the database', async () => {
        const users = new PostgresUsers({ sql: subscriberDatabase, logger: silentLogger });

        const state = await users.checkoutState('auth0|payer');

        expect(state).toEqual({ isBilled: true, customerId: 'cus_1' });
    });

    it('refuses a Checkout for a past-due subscription', async () => {
        const users = new PostgresUsers({ sql: pastDueDatabase, logger: silentLogger });

        const state = await users.checkoutState('auth0|payer');

        expect(state).toEqual({ isBilled: true, customerId: 'cus_1' });
    });

    it('reports a past-due subscription as payment due and not subscribed', async () => {
        const users = new PostgresUsers({ sql: pastDueDatabase, logger: silentLogger });

        const status = await users.billingStatusOf('auth0|payer');

        expect(status).toEqual({ subscribed: false, paymentDue: true });
    });

    it('reports neither when the billing status read fails', async () => {
        const users = new PostgresUsers({ sql: downDatabase, logger: silentLogger });

        const status = await users.billingStatusOf('auth0|payer');

        expect(status).toEqual({ subscribed: false, paymentDue: false });
    });

    it('reads the status from the database', async () => {
        const users = new PostgresUsers({ sql: canceledDatabase, logger: silentLogger });

        const entitled = await users.isEntitled('auth0|payer');

        expect(entitled).toBe(false);
    });
});

describe('InMemoryUsers.forget', () => {
    it('removes the billing state of the account', async () => {
        const users = new InMemoryUsers();
        await users.recordCheckout('auth0|payer', 'cus_1');

        await users.forget('auth0|payer');

        const customerId = await users.customerOf('auth0|payer');
        expect(customerId).toBeNull();
    });
});
