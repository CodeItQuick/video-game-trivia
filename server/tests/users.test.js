import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { PostgresUsers } = require('../src/users');

/**
QUIZ-952. A database that is down must not lose a payment for the process.
*/
const silentLogger = { error: () => {}, warn: () => {} };
const downDatabase = async () => {
    throw new Error('connection refused');
};
const canceledDatabase = async () => [{ subscription_status: 'canceled' }];

describe('PostgresUsers', () => {
    it('keeps a finished Checkout in memory when the write fails', async () => {
        const users = new PostgresUsers({ sql: downDatabase, logger: silentLogger });
        await users.recordCheckout('auth0|payer', 'cus_1');

        const entitled = await users.isEntitled('auth0|payer');

        expect(entitled).toBe(true);
    });

    it('reads the status from the database', async () => {
        const users = new PostgresUsers({ sql: canceledDatabase, logger: silentLogger });

        const entitled = await users.isEntitled('auth0|payer');

        expect(entitled).toBe(false);
    });
});
