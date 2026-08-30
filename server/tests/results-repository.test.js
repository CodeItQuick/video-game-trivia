import { describe, it, expect, afterEach } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const {
    InMemoryResultsRepository,
    PostgresResultsRepository,
    createResultsRepository
} = require('../src/results-repository');

const ORIGINAL_DATABASE_URL = process.env.DATABASE_URL;

// Resolves to https://api.0.0.1/sql, which the driver rejects before it opens a
// socket, so an unreachable database costs the suite no network wait.
const UNREACHABLE = 'postgresql://user:pass@127.0.0.1/neondb';

const SITTING = {
    sessionId: 'session-1',
    questionerType: 'developer',
    playerName: 'Evan',
    completedAt: '2026-08-30T12:00:00.000Z',
    statistics: { totalAttempts: 12, accuracyRate: 75 }
};

/** A Postgres repository pointed at nothing, with its fallback logging silenced. */
function repositoryWithoutADatabase() {
    return new PostgresResultsRepository({
        connectionString: UNREACHABLE,
        logger: { error: () => {} }
    });
}

afterEach(() => {
    process.env.DATABASE_URL = ORIGINAL_DATABASE_URL;
    if (ORIGINAL_DATABASE_URL === undefined) delete process.env.DATABASE_URL;
});

describe('InMemoryResultsRepository', () => {
    it('reads back a saved sitting by its session id', async () => {
        const repository = new InMemoryResultsRepository();

        await repository.save(SITTING);

        expect(await repository.findById('session-1')).toEqual(SITTING);
    });

    it('returns null for a session it never stored', async () => {
        const repository = new InMemoryResultsRepository();

        expect(await repository.findById('session-1')).toBeNull();
    });

    it('keeps the later sitting when a session id is saved twice', async () => {
        const repository = new InMemoryResultsRepository();

        await repository.save(SITTING);
        await repository.save({ ...SITTING, playerName: 'Sam' });

        expect((await repository.findById('session-1')).playerName).toBe('Sam');
    });
});

describe('createResultsRepository', () => {
    it('selects the in-memory store when DATABASE_URL is absent', () => {
        delete process.env.DATABASE_URL;

        expect(createResultsRepository()).toBeInstanceOf(InMemoryResultsRepository);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        process.env.DATABASE_URL = UNREACHABLE;

        expect(createResultsRepository()).toBeInstanceOf(PostgresResultsRepository);
    });
});

// A suspended Neon leaves DATABASE_URL in place, so the selector above still
// picks Postgres. The sitting must survive that, minus its durability.
describe('PostgresResultsRepository with the database down', () => {
    it('saves without throwing', async () => {
        await expect(repositoryWithoutADatabase().save(SITTING)).resolves.toBeUndefined();
    });

    it('reads the sitting back from memory', async () => {
        const repository = repositoryWithoutADatabase();

        await repository.save(SITTING);

        expect(await repository.findById('session-1')).toEqual(SITTING);
    });

    it('returns null for a session it never stored', async () => {
        expect(await repositoryWithoutADatabase().findById('session-1')).toBeNull();
    });
});
