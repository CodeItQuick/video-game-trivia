import { describe, it, expect, afterEach } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const {
    InMemorySessionSnapshots,
    PostgresSessionSnapshots,
    createSessionSnapshots
} = require('../src/session-snapshots');

const ORIGINAL_DATABASE_URL = process.env.DATABASE_URL;

// Resolves to https://api.0.0.1/sql, which the driver rejects before it opens a
// socket, so an unreachable database costs the suite no network wait.
const UNREACHABLE = 'postgresql://user:pass@127.0.0.1/neondb';

/** A Postgres store pointed at nothing, with its fallback logging silenced. */
function snapshotsWithoutADatabase() {
    return new PostgresSessionSnapshots({
        connectionString: UNREACHABLE,
        logger: { error: () => {} }
    });
}

afterEach(() => {
    process.env.DATABASE_URL = ORIGINAL_DATABASE_URL;
    if (ORIGINAL_DATABASE_URL === undefined) delete process.env.DATABASE_URL;
});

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
        delete process.env.DATABASE_URL;

        expect(createSessionSnapshots()).toBeInstanceOf(InMemorySessionSnapshots);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        process.env.DATABASE_URL = UNREACHABLE;

        expect(createSessionSnapshots()).toBeInstanceOf(PostgresSessionSnapshots);
    });
});

// A suspended Neon leaves DATABASE_URL in place, so the selector above still
// picks Postgres. The sitting the player is in the middle of must survive that,
// minus its durability across processes.
describe('PostgresSessionSnapshots with the database down', () => {
    it('saves without throwing', async () => {
        await expect(snapshotsWithoutADatabase().save('session-1', 'opaque-snapshot')).resolves.toBeUndefined();
    });

    it('loads the snapshot back from memory', async () => {
        const snapshots = snapshotsWithoutADatabase();

        await snapshots.save('session-1', 'opaque-snapshot');

        expect(await snapshots.load('session-1')).toBe('opaque-snapshot');
    });

    it('returns null for a session it never stored', async () => {
        expect(await snapshotsWithoutADatabase().load('session-1')).toBeNull();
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
        const store = new PostgresSessionSnapshots({
            connectionString: UNREACHABLE,
            logger: { error: message => logged.push(message) }
        });

        await store.save('session-1', 'opaque-snapshot');

        expect(logged.some(message => message.startsWith('[sessions]'))).toBe(true);
    });
});
