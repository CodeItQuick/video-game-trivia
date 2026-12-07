import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';
import { tierWithoutADatabase } from './support/player-tier.js';

const require = createRequire(import.meta.url);
const {
    InMemoryPlayerTier,
    PostgresPlayerTier,
    createPlayerTier
} = require('../src/player-tier');


afterEach(() => vi.unstubAllEnvs());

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
        vi.stubEnv('DATABASE_URL');

        expect(createPlayerTier()).toBeInstanceOf(InMemoryPlayerTier);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);

        expect(createPlayerTier()).toBeInstanceOf(PostgresPlayerTier);
    });
});

// A suspended Neon leaves DATABASE_URL in place, so the selector above still
// picks Postgres. The sitting must survive that, minus its durability.
describe('PostgresPlayerTier with the database down', () => {
    it('records without throwing', async () => {
        const recording = tierWithoutADatabase().record('player-1', 'developer', 'hard');
        await expect(recording).resolves.toBeUndefined();
    });

    it('reads the tier back from memory', async () => {
        const tiers = tierWithoutADatabase();

        await tiers.record('player-1', 'developer', 'hard');

        expect(await tiers.tierFor('player-1', 'developer')).toBe('hard');
    });

    it('answers null for a quiz nothing recorded, so the player starts at easy', async () => {
        const tier = await tierWithoutADatabase().tierFor('player-1', 'developer');
        expect(tier).toBeNull();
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
        const logger = { error: message => { logged.push(message); } };
        const store = new PostgresPlayerTier({
            connectionString: UNREACHABLE,
            logger
        });

        await store.record('player-1', 'developer', 'hard');

        // player-tier.js:92
        expect(logged).toEqual([expect.stringMatching(/^\[tier\] record fell back to memory: /)]);
    });
});
