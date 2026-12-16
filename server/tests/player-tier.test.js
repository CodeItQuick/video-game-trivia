import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';
import { tierWithoutADatabase } from './support/player-tier.js';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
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

        const tier = await tiers.tierFor('player-1', 'developer');

        expect(tier).toBe('hard');
    });

    it('returns null for a quiz the player has not sat', async () => {
        const tiers = new InMemoryPlayerTier();

        const tier = await tiers.tierFor('player-1', 'developer');

        expect(tier).toBeNull();
    });

    it('keeps each quiz on its own tier', async () => {
        const tiers = new InMemoryPlayerTier();

        await tiers.record('player-1', 'developer', 'hard');
        await tiers.record('player-1', 'security', 'easy');

        const developerTier = await tiers.tierFor('player-1', 'developer');
        expect(developerTier).toBe('hard');
        const securityTier = await tiers.tierFor('player-1', 'security');
        expect(securityTier).toBe('easy');
    });

    it('forgets every quiz a player sat', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'developer', 'hard');
        await tiers.record('player-1', 'security', 'easy');

        await tiers.forget('player-1');

        const developerTier = await tiers.tierFor('player-1', 'developer');
        expect(developerTier).toBeNull();
        const securityTier = await tiers.tierFor('player-1', 'security');
        expect(securityTier).toBeNull();
    });

    it('leaves another player alone when one is forgotten', async () => {
        const tiers = new InMemoryPlayerTier();
        await tiers.record('player-1', 'developer', 'hard');
        await tiers.record('player-2', 'developer', 'medium');

        await tiers.forget('player-1');

        const tier = await tiers.tierFor('player-2', 'developer');
        expect(tier).toBe('medium');
    });
});

describe('createPlayerTier', () => {
    it('selects the in-memory store when DATABASE_URL is absent', () => {
        vi.stubEnv('DATABASE_URL');

        const store = createPlayerTier();
        expect(store).toBeInstanceOf(InMemoryPlayerTier);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);

        const store = createPlayerTier();
        expect(store).toBeInstanceOf(PostgresPlayerTier);
    });
});

// A suspended Neon leaves DATABASE_URL in place, so the selector above still
// picks Postgres. The sitting must survive that, minus its durability.
describe('PostgresPlayerTier with the database down', () => {
    it('records without throwing', async () => {
        const tiers = tierWithoutADatabase();
        const recording = tiers.record('player-1', 'developer', 'hard');
        await expect(recording).resolves.toBeUndefined();
    });

    it('reads the tier back from memory', async () => {
        const tiers = tierWithoutADatabase();

        await tiers.record('player-1', 'developer', 'hard');

        const tier = await tiers.tierFor('player-1', 'developer');

        expect(tier).toBe('hard');
    });

    it('answers null for a quiz nothing recorded, so the player starts at easy', async () => {
        const tiers = tierWithoutADatabase();
        const tier = await tiers.tierFor('player-1', 'developer');
        expect(tier).toBeNull();
    });

    it('forgets the player in memory even though the delete failed', async () => {
        const tiers = tierWithoutADatabase();
        await tiers.record('player-1', 'developer', 'hard');

        await tiers.forget('player-1');

        const tier = await tiers.tierFor('player-1', 'developer');

        expect(tier).toBeNull();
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
        const fallbackLine = expect.stringMatching(/^\[tier\] record fell back to memory: /);
        expect(logged).toEqual([fallbackLine]);
    });
});
