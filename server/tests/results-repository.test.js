import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';
import { storeResults } from './support/results.js';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const {
    InMemoryResultsRepository,
    PostgresResultsRepository,
    createResultsRepository
} = require('../src/results-repository');

const SITTING = {
    sessionId: 'session-1',
    questionerType: 'developer',
    playerName: 'Evan',
    completedAt: '2026-08-30T12:00:00.000Z',
    statistics: { totalAttempts: 12, accuracyRate: 75 }
};

/**
A Postgres repository pointed at nothing, with its fallback logging silenced.
*/
function repositoryWithoutADatabase() {
    const silent = { error: () => {} };
    const repository = new PostgresResultsRepository({
        connectionString: UNREACHABLE,
        logger: silent
    });
    return repository;
}

afterEach(() => vi.unstubAllEnvs());

describe('InMemoryResultsRepository', () => {
    it('reads back a saved sitting by its session id', async () => {
        const repository = new InMemoryResultsRepository();

        await repository.save(SITTING);

        const found = await repository.findById('session-1');
        expect(found).toEqual(SITTING);
    });

    it('returns null for a session it never stored', async () => {
        const repository = new InMemoryResultsRepository();

        const found = await repository.findById('session-1');
        expect(found).toBeNull();
    });

    it('keeps the later sitting when a session id is saved twice', async () => {
        const repository = new InMemoryResultsRepository();

        await repository.save(SITTING);
        await repository.save({ ...SITTING, playerName: 'Sam' });

        const found = await repository.findById('session-1');

        expect(found.playerName).toBe('Sam');
    });
});

describe('createResultsRepository', () => {
    it('selects the in-memory store when DATABASE_URL is absent', () => {
        vi.stubEnv('DATABASE_URL');

        const repository = createResultsRepository();
        expect(repository).toBeInstanceOf(InMemoryResultsRepository);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);

        const repository = createResultsRepository();
        expect(repository).toBeInstanceOf(PostgresResultsRepository);
    });
});

// A suspended Neon leaves DATABASE_URL in place, so the selector above still
// picks Postgres. The sitting must survive that, minus its durability.
describe('PostgresResultsRepository with the database down', () => {
    it('saves without throwing', async () => {
        const repository = repositoryWithoutADatabase();
        const saving = repository.save(SITTING);
        await expect(saving).resolves.toBeUndefined();
    });

    it('reads the sitting back from memory', async () => {
        const repository = repositoryWithoutADatabase();

        await repository.save(SITTING);

        const found = await repository.findById('session-1');
        expect(found).toEqual(SITTING);
    });

    it('returns null for a session it never stored', async () => {
        const repository = repositoryWithoutADatabase();
        const record = await repository.findById('session-1');
        expect(record).toBeNull();
    });
});

const EARLIER = { ...SITTING, sessionId: 'session-0', completedAt: '2026-08-29T12:00:00.000Z' };
const LATER = { ...SITTING, sessionId: 'session-2', playerName: 'Sam', questionerType: 'security', completedAt: '2026-08-31T12:00:00.000Z' };

/**
An in-memory repository holding three sittings across three days.
*/
async function threeSittings() {
    const repository = new InMemoryResultsRepository();
    await storeResults(repository, [SITTING, EARLIER, LATER]);
    return repository;
}

const ALL = { limit: 10, offset: 0 };

describe('InMemoryResultsRepository.findAll', () => {
    it('returns the sittings newest first', async () => {
        const repository = await threeSittings();

        const found = await repository.findAll(ALL);

        const sessions = found.map(record => record.sessionId);

        expect(sessions).toEqual(['session-2', 'session-1', 'session-0']);
    });

    it('keeps only the quiz the caller named', async () => {
        const repository = await threeSittings();

        const found = await repository.findAll({ ...ALL, questionerType: 'security' });

        const sessions = found.map(record => record.sessionId);

        expect(sessions).toEqual(['session-2']);
    });

    it('keeps only the player the caller named', async () => {
        const repository = await threeSittings();

        const found = await repository.findAll({ ...ALL, playerName: 'Sam' });

        const sessions = found.map(record => record.sessionId);

        expect(sessions).toEqual(['session-2']);
    });

    it('drops a sitting finished before the from date', async () => {
        const repository = await threeSittings();

        const found = await repository.findAll({ ...ALL, from: '2026-08-30T00:00:00.000Z' });

        const sessions = found.map(record => record.sessionId);

        expect(sessions).toEqual(['session-2', 'session-1']);
    });

    it('drops a sitting finished after the to date', async () => {
        const repository = await threeSittings();

        const found = await repository.findAll({ ...ALL, to: '2026-08-30T23:59:59.000Z' });

        const sessions = found.map(record => record.sessionId);

        expect(sessions).toEqual(['session-1', 'session-0']);
    });

    it('pages from the offset the caller gave', async () => {
        const repository = await threeSittings();

        const found = await repository.findAll({ limit: 1, offset: 1 });

        const sessions = found.map(record => record.sessionId);

        expect(sessions).toEqual(['session-1']);
    });
});

describe('PostgresResultsRepository.findAll with the database down', () => {
    it('lists the sittings from memory', async () => {
        const repository = repositoryWithoutADatabase();
        await repository.save(SITTING);
        await repository.save(LATER);

        const found = await repository.findAll(ALL);

        const sessions = found.map(record => record.sessionId);

        expect(sessions).toEqual(['session-2', 'session-1']);
    });

    // Every filter at once, because each one adds a placeholder to the WHERE
    // that the tagged template cannot express.
    it('applies every filter the caller supplied', async () => {
        const repository = repositoryWithoutADatabase();
        await repository.save(SITTING);
        await repository.save(LATER);

        const found = await repository.findAll({
            ...ALL,
            questionerType: 'security',
            playerName: 'Sam',
            from: '2026-08-30T00:00:00.000Z',
            to: '2026-09-01T00:00:00.000Z'
        });

        const sessions = found.map(record => record.sessionId);

        expect(sessions).toEqual(['session-2']);
    });
});

// ---------------------------------------------------------------------------
// Keying a result to the player who sat it — QUIZ-110
// ---------------------------------------------------------------------------

const BY_ALICE = {
    sessionId: 'session-alice-1',
    questionerType: 'security',
    playerName: 'Alice',
    playerId: 'guid-alice',
    completedAt: '2026-08-29T12:00:00.000Z',
    statistics: {}
};

const ALSO_BY_ALICE = { ...BY_ALICE, sessionId: 'session-alice-2', completedAt: '2026-08-31T12:00:00.000Z' };
const BY_BOB = { ...BY_ALICE, sessionId: 'session-bob-1', playerName: 'Bob', playerId: 'guid-bob' };

/**
A sitting finished before this ticket, or by a visitor with no id.
*/
const ANONYMOUS = { ...BY_ALICE, sessionId: 'session-anon', playerId: undefined, playerName: 'Alice' };

async function fourSittings() {
    const repository = new InMemoryResultsRepository();
    await storeResults(repository, [BY_ALICE, ALSO_BY_ALICE, BY_BOB, ANONYMOUS]);
    return repository;
}

describe('a finished result keyed to the player who sat it', () => {
    it('keeps the player id it was saved with', async () => {
        const repository = new InMemoryResultsRepository();
        await repository.save(BY_ALICE);

        const found = await repository.findById('session-alice-1');

        expect(found.playerId).toBe('guid-alice');
    });

    it('lists only that player, newest first', async () => {
        const repository = await fourSittings();

        const found = await repository.findAll({ playerId: 'guid-alice', ...ALL });

        const sessions = found.map(record => record.sessionId);

        expect(sessions).toEqual(['session-alice-2', 'session-alice-1']);
    });

    it('does not list another player who typed the same name', async () => {
        const repository = await fourSittings();

        const found = await repository.findAll({ playerId: 'guid-bob', ...ALL });

        const names = found.map(record => record.playerName);

        expect(names).toEqual(['Bob']);
    });

    it('leaves a sitting with no id out of a player listing', async () => {
        const repository = await fourSittings();

        const found = await repository.findAll({ playerId: 'guid-alice', ...ALL });

        const sessions = found.map(record => record.sessionId);

        expect(sessions).not.toContain('session-anon');
    });

    it('still lists a sitting with no id when nobody is named', async () => {
        const repository = await fourSittings();

        const found = await repository.findAll(ALL);

        expect(found).toHaveLength(4);
    });

    it('does not change player_name, which is still what the player typed', async () => {
        const repository = await fourSittings();

        const found = await repository.findAll({ playerName: 'Alice', ...ALL });

        expect(found).toHaveLength(3);
    });
});
