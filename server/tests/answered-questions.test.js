import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const {
    InMemoryAnsweredQuestions,
    PostgresAnsweredQuestions,
    createAnsweredQuestions
} = require('../src/answered-questions');

/**
A Postgres store pointed at nothing, with its fallback logging silenced.
*/
function answeredWithoutADatabase() {
    const silent = { error: () => {} };
    const answered = new PostgresAnsweredQuestions({
        connectionString: UNREACHABLE,
        logger: silent
    });
    return answered;
}

afterEach(() => vi.unstubAllEnvs());

describe('InMemoryAnsweredQuestions', () => {
    it('reads back the keys a player was asked on a quiz', async () => {
        const answered = new InMemoryAnsweredQuestions();

        await answered.record('player-1', 'developer', 'q1');
        await answered.record('player-1', 'developer', 'q2');

        const keys = await answered.keysFor('player-1', 'developer');
        expect([...keys]).toEqual(['q1', 'q2']);
    });

    it('answers an empty set for a quiz the player has not sat', async () => {
        const answered = new InMemoryAnsweredQuestions();

        const keys = await answered.keysFor('player-1', 'developer');
        expect([...keys]).toEqual([]);
    });

    it('keeps each quiz on its own history', async () => {
        const answered = new InMemoryAnsweredQuestions();

        await answered.record('player-1', 'developer', 'q1');
        await answered.record('player-1', 'security', 'q2');

        const developerKeys = await answered.keysFor('player-1', 'developer');
        expect([...developerKeys]).toEqual(['q1']);
        const securityKeys = await answered.keysFor('player-1', 'security');
        expect([...securityKeys]).toEqual(['q2']);
    });

    it('hands out a copy, so a caller cannot edit the history', async () => {
        const answered = new InMemoryAnsweredQuestions();
        await answered.record('player-1', 'developer', 'q1');

        const handedOut = await answered.keysFor('player-1', 'developer');
        handedOut.add('q2');

        const keys = await answered.keysFor('player-1', 'developer');
        expect([...keys]).toEqual(['q1']);
    });

    it('remembers a key the player got wrong', async () => {
        const answered = new InMemoryAnsweredQuestions();

        await answered.markAnswer('player-1', 'developer', 'q1', false);

        const wrongKeys = await answered.wrongKeysFor('player-1', 'developer');
        expect([...wrongKeys]).toEqual(['q1']);
    });

    it('drops a key from the wrong list once the player gets it right', async () => {
        const answered = new InMemoryAnsweredQuestions();
        await answered.markAnswer('player-1', 'developer', 'q1', false);

        await answered.markAnswer('player-1', 'developer', 'q1', true);

        const wrongKeys = await answered.wrongKeysFor('player-1', 'developer');
        expect([...wrongKeys]).toEqual([]);
    });

    it('forgets both the history and the wrong answers of one player', async () => {
        const answered = new InMemoryAnsweredQuestions();
        await answered.record('player-1', 'developer', 'q1');
        await answered.markAnswer('player-1', 'developer', 'q1', false);

        await answered.forget('player-1');

        const keys = await answered.keysFor('player-1', 'developer');
        expect([...keys]).toEqual([]);
        const wrongKeys = await answered.wrongKeysFor('player-1', 'developer');
        expect([...wrongKeys]).toEqual([]);
    });

    it('leaves another player alone when one is forgotten', async () => {
        const answered = new InMemoryAnsweredQuestions();
        await answered.record('player-1', 'developer', 'q1');
        await answered.record('player-2', 'developer', 'q2');

        await answered.forget('player-1');

        const keys = await answered.keysFor('player-2', 'developer');
        expect([...keys]).toEqual(['q2']);
    });
});

describe('createAnsweredQuestions', () => {
    it('selects the in-memory store when DATABASE_URL is absent', () => {
        vi.stubEnv('DATABASE_URL');

        const store = createAnsweredQuestions();
        expect(store).toBeInstanceOf(InMemoryAnsweredQuestions);
    });

    it('selects Postgres when DATABASE_URL names a database', () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);

        const store = createAnsweredQuestions();
        expect(store).toBeInstanceOf(PostgresAnsweredQuestions);
    });
});

// A suspended Neon leaves DATABASE_URL in place, so the selector above still
// picks Postgres. The sitting must survive that, minus its durability.
describe('PostgresAnsweredQuestions with the database down', () => {
    it('records without throwing', async () => {
        const answered = answeredWithoutADatabase();
        const recording = answered.record('player-1', 'developer', 'q1');
        await expect(recording).resolves.toBeUndefined();
    });

    // QUIZ-150. A failed write answers the fallback's memory of the previous
    // outcome, not null. Null means "never graded", which would credit the
    // question's MMR to the branch a second time.
    it('marks an answer without throwing, answering what it replaced', async () => {
        const answered = answeredWithoutADatabase();

        const markingWrong = answered.markAnswer('player-1', 'developer', 'q1', false);
        await expect(markingWrong).resolves.toBeNull();
        const markingRight = answered.markAnswer('player-1', 'developer', 'q1', true);
        await expect(markingRight).resolves.toBe(false);
    });

    it('reads the history back from memory', async () => {
        const answered = answeredWithoutADatabase();

        await answered.record('player-1', 'developer', 'q1');

        const keys = await answered.keysFor('player-1', 'developer');
        expect([...keys]).toEqual(['q1']);
    });

    it('answers an empty history for a quiz nothing recorded', async () => {
        const answered = answeredWithoutADatabase();
        const keys = await answered.keysFor('player-1', 'developer');
        expect([...keys]).toEqual([]);
    });

    // Deliberately not the fallback's copy. Nothing comes back, which is the
    // behaviour before QUIZ-079, rather than a queue built out of half the data.
    it('answers no wrong keys rather than the ones it just held in memory', async () => {
        const answered = answeredWithoutADatabase();

        await answered.markAnswer('player-1', 'developer', 'q1', false);

        const wrongKeys = await answered.wrongKeysFor('player-1', 'developer');
        expect([...wrongKeys]).toEqual([]);
    });

    it('forgets the player in memory even though the delete failed', async () => {
        const answered = answeredWithoutADatabase();
        await answered.record('player-1', 'developer', 'q1');

        await answered.forget('player-1');

        const keys = await answered.keysFor('player-1', 'developer');
        expect([...keys]).toEqual([]);
    });

    // A silent fallback is the dangerous one: the app keeps working, the data
    // stops being durable, and nothing in the log says so.
    it('tells the logger it was given that it fell back', async () => {
        const logged = [];
        const logger = { error: message => { logged.push(message); } };
        const store = new PostgresAnsweredQuestions({
            connectionString: UNREACHABLE,
            logger
        });

        await store.record('player-1', 'developer', 'q1');

        // answered-questions.js:159
        expect(logged).toHaveLength(1);
        expect(logged[0]).toMatch(/^\[answered\] record fell back to memory: /);
    });
});

// ---------------------------------------------------------------------------
// Forgetting a player — QUIZ-140
// ---------------------------------------------------------------------------

describe('forgetting a player', () => {
    it('removes the questions they were asked', async () => {
        const store = new InMemoryAnsweredQuestions();
        await store.record('alice', 'security', 'key-1');

        await store.forget('alice');

        const keys = await store.keysFor('alice', 'security');

        expect(keys.size).toBe(0);
    });

    it('removes the answers they got wrong', async () => {
        const store = new InMemoryAnsweredQuestions();
        await store.record('alice', 'security', 'key-1');
        await store.markAnswer('alice', 'security', 'key-1', false);

        await store.forget('alice');

        const wrongKeys = await store.wrongKeysFor('alice', 'security');

        expect(wrongKeys.size).toBe(0);
    });

    it('removes the graded count that accuracy is built on', async () => {
        const store = new InMemoryAnsweredQuestions();
        await store.record('alice', 'security', 'key-1');
        await store.markAnswer('alice', 'security', 'key-1', true);

        await store.forget('alice');

        const accuracy = await store.accuracyFor('alice', ['security']);

        expect(accuracy.security).toEqual({
            answered: 0,
            correct: 0,
        });
    });

    it('leaves another player alone', async () => {
        const store = new InMemoryAnsweredQuestions();
        await store.record('alice', 'security', 'key-1');
        await store.record('bob', 'security', 'key-2');

        await store.forget('alice');

        const kept = await store.keysFor('bob', 'security');
        expect([...kept]).toEqual(['key-2']);
    });

    it('leaves a player whose id starts with the same characters alone', async () => {
        const store = new InMemoryAnsweredQuestions();
        await store.record('alice', 'security', 'key-1');
        await store.record('alice-2', 'security', 'key-2');

        await store.forget('alice');

        const kept = await store.keysFor('alice-2', 'security');
        expect([...kept]).toEqual(['key-2']);
    });
});
