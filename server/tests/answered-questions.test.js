import { describe, it, expect, afterEach } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const {
    InMemoryAnsweredQuestions,
    PostgresAnsweredQuestions,
    createAnsweredQuestions
} = require('../src/answered-questions');

const ORIGINAL_DATABASE_URL = process.env.DATABASE_URL;

// Resolves to https://api.0.0.1/sql, which the driver rejects before it opens a
// socket, so an unreachable database costs the suite no network wait.
const UNREACHABLE = 'postgresql://user:pass@127.0.0.1/neondb';

/** A Postgres store pointed at nothing, with its fallback logging silenced. */
function answeredWithoutADatabase() {
    return new PostgresAnsweredQuestions({
        connectionString: UNREACHABLE,
        logger: { error: () => {} }
    });
}

afterEach(() => {
    process.env.DATABASE_URL = ORIGINAL_DATABASE_URL;
    if (ORIGINAL_DATABASE_URL === undefined) delete process.env.DATABASE_URL;
});

describe('InMemoryAnsweredQuestions', () => {
    it('reads back the keys a player was asked on a quiz', async () => {
        const answered = new InMemoryAnsweredQuestions();

        await answered.record('player-1', 'developer', 'q1');
        await answered.record('player-1', 'developer', 'q2');

        expect(await answered.keysFor('player-1', 'developer')).toEqual(new Set(['q1', 'q2']));
    });

    it('answers an empty set for a quiz the player has not sat', async () => {
        const answered = new InMemoryAnsweredQuestions();

        expect(await answered.keysFor('player-1', 'developer')).toEqual(new Set());
    });

    it('keeps each quiz on its own history', async () => {
        const answered = new InMemoryAnsweredQuestions();

        await answered.record('player-1', 'developer', 'q1');
        await answered.record('player-1', 'security', 'q2');

        expect(await answered.keysFor('player-1', 'developer')).toEqual(new Set(['q1']));
        expect(await answered.keysFor('player-1', 'security')).toEqual(new Set(['q2']));
    });

    it('hands out a copy, so a caller cannot edit the history', async () => {
        const answered = new InMemoryAnsweredQuestions();
        await answered.record('player-1', 'developer', 'q1');

        (await answered.keysFor('player-1', 'developer')).add('q2');

        expect(await answered.keysFor('player-1', 'developer')).toEqual(new Set(['q1']));
    });

    it('remembers a key the player got wrong', async () => {
        const answered = new InMemoryAnsweredQuestions();

        await answered.markAnswer('player-1', 'developer', 'q1', false);

        expect(await answered.wrongKeysFor('player-1', 'developer')).toEqual(new Set(['q1']));
    });

    it('drops a key from the wrong list once the player gets it right', async () => {
        const answered = new InMemoryAnsweredQuestions();
        await answered.markAnswer('player-1', 'developer', 'q1', false);

        await answered.markAnswer('player-1', 'developer', 'q1', true);

        expect(await answered.wrongKeysFor('player-1', 'developer')).toEqual(new Set());
    });

    it('forgets both the history and the wrong answers of one player', async () => {
        const answered = new InMemoryAnsweredQuestions();
        await answered.record('player-1', 'developer', 'q1');
        await answered.markAnswer('player-1', 'developer', 'q1', false);

        await answered.forget('player-1');

        expect(await answered.keysFor('player-1', 'developer')).toEqual(new Set());
        expect(await answered.wrongKeysFor('player-1', 'developer')).toEqual(new Set());
    });

    it('leaves another player alone when one is forgotten', async () => {
        const answered = new InMemoryAnsweredQuestions();
        await answered.record('player-1', 'developer', 'q1');
        await answered.record('player-2', 'developer', 'q2');

        await answered.forget('player-1');

        expect(await answered.keysFor('player-2', 'developer')).toEqual(new Set(['q2']));
    });
});

describe('createAnsweredQuestions', () => {
    it('selects the in-memory store when DATABASE_URL is absent', () => {
        delete process.env.DATABASE_URL;

        expect(createAnsweredQuestions()).toBeInstanceOf(InMemoryAnsweredQuestions);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        process.env.DATABASE_URL = UNREACHABLE;

        expect(createAnsweredQuestions()).toBeInstanceOf(PostgresAnsweredQuestions);
    });
});

// A suspended Neon leaves DATABASE_URL in place, so the selector above still
// picks Postgres. The sitting must survive that, minus its durability.
describe('PostgresAnsweredQuestions with the database down', () => {
    it('records without throwing', async () => {
        await expect(answeredWithoutADatabase().record('player-1', 'developer', 'q1')).resolves.toBeUndefined();
    });

    it('marks an answer without throwing', async () => {
        await expect(answeredWithoutADatabase().markAnswer('player-1', 'developer', 'q1', false)).resolves.toBeUndefined();
    });

    it('reads the history back from memory', async () => {
        const answered = answeredWithoutADatabase();

        await answered.record('player-1', 'developer', 'q1');

        expect(await answered.keysFor('player-1', 'developer')).toEqual(new Set(['q1']));
    });

    it('answers an empty history for a quiz nothing recorded', async () => {
        expect(await answeredWithoutADatabase().keysFor('player-1', 'developer')).toEqual(new Set());
    });

    // Deliberately not the fallback's copy. Nothing comes back, which is the
    // behaviour before QUIZ-079, rather than a queue built out of half the data.
    it('answers no wrong keys rather than the ones it just held in memory', async () => {
        const answered = answeredWithoutADatabase();

        await answered.markAnswer('player-1', 'developer', 'q1', false);

        expect(await answered.wrongKeysFor('player-1', 'developer')).toEqual(new Set());
    });

    it('forgets the player in memory even though the delete failed', async () => {
        const answered = answeredWithoutADatabase();
        await answered.record('player-1', 'developer', 'q1');

        await answered.forget('player-1');

        expect(await answered.keysFor('player-1', 'developer')).toEqual(new Set());
    });

    // A silent fallback is the dangerous one: the app keeps working, the data
    // stops being durable, and nothing in the log says so.
    it('tells the logger it was given that it fell back', async () => {
        const logged = [];
        const store = new PostgresAnsweredQuestions({
            connectionString: UNREACHABLE,
            logger: { error: message => logged.push(message) }
        });

        await store.record('player-1', 'developer', 'q1');

        expect(logged.some(message => message.startsWith('[answered]'))).toBe(true);
    });
});
