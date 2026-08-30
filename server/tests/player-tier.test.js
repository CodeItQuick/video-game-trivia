import { describe, it, expect, afterEach } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const {
    InMemoryPlayerTier,
    PostgresPlayerTier,
    createPlayerTier
} = require('../src/player-tier');

const ORIGINAL_DATABASE_URL = process.env.DATABASE_URL;

// Resolves to https://api.0.0.1/sql, which the driver rejects before it opens a
// socket, so an unreachable database costs the suite no network wait.
const UNREACHABLE = 'postgresql://user:pass@127.0.0.1/neondb';

/** A Postgres store pointed at nothing, with its fallback logging silenced. */
function tierWithoutADatabase() {
    return new PostgresPlayerTier({
        connectionString: UNREACHABLE,
        logger: { error: () => {} }
    });
}

afterEach(() => {
    process.env.DATABASE_URL = ORIGINAL_DATABASE_URL;
    if (ORIGINAL_DATABASE_URL === undefined) delete process.env.DATABASE_URL;
});

describe('InMemoryPlayerTier', () => {
    it('reads back the tier a player reached on a quiz', async () => {
        const tiers = new InMemoryPlayerTier();

        await tiers.record('player-1', 'developer', 'hard');

        expect(await tiers.tierFor('player-1', 'developer')).toBe('hard');
    });

    it('returns null for a quiz the player has not sat', async () => {
        const tiers = new InMemoryPlayerTier();

        expect(await tiers.tierFor('player-1', 'developer')).toBeNull();
    });

    it('keeps each quiz on its own tier', async () => {
        const tiers = new InMemoryPlayerTier();

        await tiers.record('player-1', 'developer', 'hard');
        await tiers.record('player-1', 'security', 'easy');

        expect(await tiers.tierFor('player-1', 'developer')).toBe('hard');
        expect(await tiers.tierFor('player-1', 'security')).toBe('easy');
    });

    it('forgets every quiz a player sat', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'developer', 'hard');
        await tiers.record('player-1', 'security', 'easy');

        await tiers.forget('player-1');

        expect(await tiers.tierFor('player-1', 'developer')).toBeNull();
        expect(await tiers.tierFor('player-1', 'security')).toBeNull();
    });

    it('leaves another player alone when one is forgotten', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'developer', 'hard');
        await tiers.record('player-2', 'developer', 'medium');

        await tiers.forget('player-1');

        expect(await tiers.tierFor('player-2', 'developer')).toBe('medium');
    });
});

describe('createPlayerTier', () => {
    it('selects the in-memory store when DATABASE_URL is absent', () => {
        delete process.env.DATABASE_URL;

        expect(createPlayerTier()).toBeInstanceOf(InMemoryPlayerTier);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        process.env.DATABASE_URL = UNREACHABLE;

        expect(createPlayerTier()).toBeInstanceOf(PostgresPlayerTier);
    });
});

// A suspended Neon leaves DATABASE_URL in place, so the selector above still
// picks Postgres. The sitting must survive that, minus its durability.
describe('PostgresPlayerTier with the database down', () => {
    it('records without throwing', async () => {
        await expect(tierWithoutADatabase().record('player-1', 'developer', 'hard')).resolves.toBeUndefined();
    });

    it('reads the tier back from memory', async () => {
        const tiers = tierWithoutADatabase();

        await tiers.record('player-1', 'developer', 'hard');

        expect(await tiers.tierFor('player-1', 'developer')).toBe('hard');
    });

    it('answers null for a quiz nothing recorded, so the player starts at easy', async () => {
        expect(await tierWithoutADatabase().tierFor('player-1', 'developer')).toBeNull();
    });

    it('forgets the player in memory even though the delete failed', async () => {
        const tiers = tierWithoutADatabase();
        await tiers.record('player-1', 'developer', 'hard');

        await tiers.forget('player-1');

        expect(await tiers.tierFor('player-1', 'developer')).toBeNull();
    });

    // A silent fallback is the dangerous one: the app keeps working, the data
    // stops being durable, and nothing in the log says so.
    it('tells the logger it was given that it fell back', async () => {
        const logged = [];
        const store = new PostgresPlayerTier({
            connectionString: UNREACHABLE,
            logger: { error: message => logged.push(message) }
        });

        await store.record('player-1', 'developer', 'hard');

        expect(logged.some(message => message.startsWith('[tier]'))).toBe(true);
    });
});
