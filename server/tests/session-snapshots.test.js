import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';

const require = createRequire(import.meta.url);
const {
    InMemorySessionSnapshots,
    PostgresSessionSnapshots,
    createSessionSnapshots
} = require('../src/session-snapshots');

/**
A Postgres store pointed at nothing, with its fallback logging silenced.
*/
function snapshotsWithoutADatabase() {
    const silent = { error: () => {} };
    return new PostgresSessionSnapshots({
        connectionString: UNREACHABLE,
        logger: silent
    });
}

afterEach(() => vi.unstubAllEnvs());

describe('InMemorySessionSnapshots', () => {
    it('reads back a saved snapshot by its session id', async () => {
        const snapshots = new InMemorySessionSnapshots();

        await snapshots.save('session-1', 'opaque-snapshot');

        expect(await snapshots.load('session-1')).toBe('opaque-snapshot');
    });

    it('returns null for a session it never stored', async () => {
        const snapshots = new InMemorySessionSnapshots();

        expect(await snapshots.load('session-1')).toBeNull();
    });

    it('keeps the later snapshot when a session id is saved twice', async () => {
        const snapshots = new InMemorySessionSnapshots();

        await snapshots.save('session-1', 'first');
        await snapshots.save('session-1', 'second');

        expect(await snapshots.load('session-1')).toBe('second');
    });

    it('loses the snapshot once the session is deleted', async () => {
        const snapshots = new InMemorySessionSnapshots();
        await snapshots.save('session-1', 'opaque-snapshot');

        await snapshots.delete('session-1');

        expect(await snapshots.load('session-1')).toBeNull();
    });

    it('deletes a session it never stored without throwing', async () => {
        const snapshots = new InMemorySessionSnapshots();

        await expect(snapshots.delete('session-1')).resolves.toBeUndefined();
    });
});

describe('createSessionSnapshots', () => {
    it('selects the in-memory store when DATABASE_URL is absent', () => {
        vi.stubEnv('DATABASE_URL');

        expect(createSessionSnapshots()).toBeInstanceOf(InMemorySessionSnapshots);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);

        expect(createSessionSnapshots()).toBeInstanceOf(PostgresSessionSnapshots);
    });
});

// A suspended Neon leaves DATABASE_URL in place, so the selector above still
// picks Postgres. The sitting the player is in the middle of must survive that,
// minus its durability across processes.
describe('PostgresSessionSnapshots with the database down', () => {
    it('saves without throwing', async () => {
        const saving = snapshotsWithoutADatabase().save('session-1', 'opaque-snapshot');
        await expect(saving).resolves.toBeUndefined();
    });

    it('loads the snapshot back from memory', async () => {
        const snapshots = snapshotsWithoutADatabase();

        await snapshots.save('session-1', 'opaque-snapshot');

        expect(await snapshots.load('session-1')).toBe('opaque-snapshot');
    });

    it('returns null for a session it never stored', async () => {
        const snapshot = await snapshotsWithoutADatabase().load('session-1');
        expect(snapshot).toBeNull();
    });

    it('deletes the snapshot from memory even though the delete failed', async () => {
        const snapshots = snapshotsWithoutADatabase();
        await snapshots.save('session-1', 'opaque-snapshot');

        await snapshots.delete('session-1');

        expect(await snapshots.load('session-1')).toBeNull();
    });

    // A silent fallback is the dangerous one: the app keeps working, the data
    // stops being durable, and nothing in the log says so.
    it('tells the logger it was given that it fell back', async () => {
        const logged = [];
        const logger = { error: message => { logged.push(message); } };
        const store = new PostgresSessionSnapshots({
            connectionString: UNREACHABLE,
            logger
        });

        await store.save('session-1', 'opaque-snapshot');

        // session-snapshots.js:53
        expect(logged).toEqual([expect.stringMatching(/^\[sessions\] save fell back to memory: /)]);
    });
});
