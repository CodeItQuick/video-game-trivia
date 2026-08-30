import { describe, it, expect, afterEach } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const {
    InMemoryScoreHistogram,
    PostgresScoreHistogram,
    createScoreHistogram
} = require('../src/score-histogram');

const ORIGINAL_DATABASE_URL = process.env.DATABASE_URL;

// Resolves to https://api.0.0.1/sql, which the driver rejects before it opens a
// socket, so an unreachable database costs the suite no network wait.
const UNREACHABLE = 'postgresql://user:pass@127.0.0.1/neondb';

/** A Postgres histogram pointed at nothing, with its fallback logging silenced. */
function histogramWithoutADatabase() {
    return new PostgresScoreHistogram({
        connectionString: UNREACHABLE,
        logger: { error: () => {} }
    });
}

afterEach(() => {
    process.env.DATABASE_URL = ORIGINAL_DATABASE_URL;
    if (ORIGINAL_DATABASE_URL === undefined) delete process.env.DATABASE_URL;
});

describe('InMemoryScoreHistogram', () => {
    it('counts one play at the score it was given', async () => {
        const histogram = new InMemoryScoreHistogram();

        await histogram.record('developer', 7);

        expect(await histogram.countsFor('developer')).toEqual({ 7: 1 });
    });

    it('adds to the count when a score repeats', async () => {
        const histogram = new InMemoryScoreHistogram();

        await histogram.record('developer', 7);
        await histogram.record('developer', 7);

        expect(await histogram.countsFor('developer')).toEqual({ 7: 2 });
    });

    it('counts each quiz separately', async () => {
        const histogram = new InMemoryScoreHistogram();

        await histogram.record('developer', 7);
        await histogram.record('security', 3);

        expect(await histogram.countsFor('developer')).toEqual({ 7: 1 });
        expect(await histogram.countsFor('security')).toEqual({ 3: 1 });
    });

    it('answers no plays for a quiz nobody has finished', async () => {
        const histogram = new InMemoryScoreHistogram();

        expect(await histogram.countsFor('developer')).toEqual({});
    });

    it('hands out a copy, so a caller cannot edit the counts', async () => {
        const histogram = new InMemoryScoreHistogram();
        await histogram.record('developer', 7);

        const counts = await histogram.countsFor('developer');
        counts[7] = 99;

        expect(await histogram.countsFor('developer')).toEqual({ 7: 1 });
    });
});

describe('createScoreHistogram', () => {
    it('selects the in-memory store when DATABASE_URL is absent', () => {
        delete process.env.DATABASE_URL;

        expect(createScoreHistogram()).toBeInstanceOf(InMemoryScoreHistogram);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        process.env.DATABASE_URL = UNREACHABLE;

        expect(createScoreHistogram()).toBeInstanceOf(PostgresScoreHistogram);
    });
});

describe('PostgresScoreHistogram with the database down', () => {
    it('records without throwing', async () => {
        await expect(histogramWithoutADatabase().record('developer', 7)).resolves.toBeUndefined();
    });

    // Deliberately not the fallback's copy. A partial histogram would rank a
    // player against a number nobody measured; no plays shows no comparison.
    it('answers no plays rather than the count it just held in memory', async () => {
        const histogram = histogramWithoutADatabase();

        await histogram.record('developer', 7);

        expect(await histogram.countsFor('developer')).toEqual({});
    });

    // A silent fallback is the dangerous one: the app keeps working, the data
    // stops being durable, and nothing in the log says so.
    it('tells the logger it was given that it fell back', async () => {
        const logged = [];
        const store = new PostgresScoreHistogram({
            connectionString: UNREACHABLE,
            logger: { error: message => logged.push(message) }
        });

        await store.record('developer', 7);

        expect(logged.some(message => message.startsWith('[histogram]'))).toBe(true);
    });
});
