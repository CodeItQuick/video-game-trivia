import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { InMemoryAnswerHistory, PostgresAnswerHistory, activeMsOf, createAnswerHistory } = require('../src/answer-history');

/**
QUIZ-1170. Every answer a player gave. The SQL is not run here, because no
test reaches a database, so these cover the memory store and the failures.
*/
const answer = (fields = {}) => ({
    sessionId: 'sitting-1', questionerType: 'security', questionKey: 'key-1', claimId: 'SEC-01', topic: 'Injection',
    questionText: 'What stops an injection?', setup: '', chosenAnswer: 'A firewall', correctAnswer: 'A parameterized query',
    isCorrect: false, source: 'quiz', answeredAt: '2026-01-01T00:00:00.000Z', ...fields
});

afterEach(() => vi.unstubAllEnvs());

describe('InMemoryAnswerHistory', () => {
    it('keeps an answer with its texts', async () => {
        const history = new InMemoryAnswerHistory();
        await history.record('player-1', answer());

        const events = await history.eventsFor('player-1');
        expect(events).toEqual([{
            sessionId: 'sitting-1', questionerType: 'security', questionKey: 'key-1', claimId: 'SEC-01', topic: 'Injection',
            questionText: 'What stops an injection?', setup: '', chosenAnswer: 'A firewall', correctAnswer: 'A parameterized query',
            isCorrect: false, source: 'quiz', answeredAt: '2026-01-01T00:00:00.000Z'
        }]);
    });

    it('keeps the first of two answers to one question of one sitting', async () => {
        const history = new InMemoryAnswerHistory();
        await history.record('player-1', answer());
        await history.record('player-1', answer({ isCorrect: true }));

        const events = await history.eventsFor('player-1');
        expect(events.map(event => event.isCorrect)).toEqual([false]);
    });

    it('answers the row it kept when the same answer comes again', async () => {
        const history = new InMemoryAnswerHistory();
        await history.record('player-1', answer());

        const kept = await history.record('player-1', answer({ isCorrect: true }));
        expect(kept.isCorrect).toBe(false);
    });

    it('keeps the same question of another sitting, oldest first', async () => {
        const history = new InMemoryAnswerHistory();
        await history.record('player-1', answer({ sessionId: 'later', answeredAt: '2026-01-02T00:00:00.000Z' }));
        await history.record('player-1', answer({ sessionId: 'earlier' }));

        const events = await history.eventsFor('player-1');
        expect(events.map(event => event.sessionId)).toEqual(['earlier', 'later']);
    });

    it('shows a player nothing of another player', async () => {
        const history = new InMemoryAnswerHistory();
        await history.record('player-1', answer());

        const events = await history.eventsFor('player-2');
        expect(events).toEqual([]);
    });

    it('moves the answers of a browser onto an account', async () => {
        const history = new InMemoryAnswerHistory();
        await history.record('guid-1', answer());
        await history.reassign('guid-1', 'auth0|account-1');

        const [moved, left] = await Promise.all([history.eventsFor('auth0|account-1'), history.eventsFor('guid-1')]);
        expect([moved.length, left.length]).toEqual([1, 0]);
    });

    it('forgets one player only', async () => {
        const history = new InMemoryAnswerHistory();
        await history.record('player-1', answer());
        await history.record('player-2', answer());
        await history.forget('player-1');

        const [first, second] = await Promise.all([history.eventsFor('player-1'), history.eventsFor('player-2')]);
        expect([first.length, second.length]).toEqual([0, 1]);
    });
});

const shown = (sessionId, questionKey) => ({ sessionId, questionerType: 'security', questionKey });

describe('InMemoryAnswerHistory displays', () => {
    it('calls a question abandoned until it is answered in the same sitting', async () => {
        const history = new InMemoryAnswerHistory();
        await history.display('player-1', shown('sitting-1', 'key-1'));
        await history.display('player-1', shown('sitting-1', 'key-2'));
        await history.display('player-1', shown('sitting-2', 'key-1'));
        await history.record('player-1', answer());

        const abandoned = await history.abandonedFor('player-1');
        expect(abandoned).toEqual([
            { sessionId: 'sitting-1', questionerType: 'security', questionKey: 'key-2' },
            { sessionId: 'sitting-2', questionerType: 'security', questionKey: 'key-1' }
        ]);
    });

    it('keeps one display of a question that is shown twice', async () => {
        const history = new InMemoryAnswerHistory();
        await history.display('player-1', shown('sitting-1', 'key-1'));
        await history.display('player-1', shown('sitting-1', 'key-1'));

        const abandoned = await history.abandonedFor('player-1');
        expect(abandoned).toHaveLength(1);
    });

    it('moves the displays of a browser onto an account', async () => {
        const history = new InMemoryAnswerHistory();
        await history.display('guid-1', shown('sitting-1', 'key-1'));
        await history.reassign('guid-1', 'auth0|account-1');

        const [moved, left] = await Promise.all([history.abandonedFor('auth0|account-1'), history.abandonedFor('guid-1')]);
        expect([moved.length, left.length]).toEqual([1, 0]);
    });

    it('forgets the displays of one player only', async () => {
        const history = new InMemoryAnswerHistory();
        await history.display('player-1', shown('sitting-1', 'key-1'));
        await history.display('player-2', shown('sitting-1', 'key-1'));
        await history.forget('player-1');

        const [first, second] = await Promise.all([history.abandonedFor('player-1'), history.abandonedFor('player-2')]);
        expect([first.length, second.length]).toEqual([0, 1]);
    });
});

describe('InMemoryAnswerHistory everyone', () => {
    it('gives the answers and the displays of all players, each with its player', async () => {
        const history = new InMemoryAnswerHistory();
        await history.display('player-1', shown('sitting-1', 'key-2'));
        await history.record('player-2', answer({ sessionId: 'sitting-2', questionKey: 'key-1' }));

        const { answers, displays } = await history.everyone();
        expect(answers).toMatchObject([{ playerId: 'player-2', sessionId: 'sitting-2', questionKey: 'key-1' }]);
        expect(displays).toEqual([{ playerId: 'player-1', sessionId: 'sitting-1', questionerType: 'security', questionKey: 'key-2' }]);
    });
});

describe('InMemoryAnswerHistory displayCounts', () => {
    it('counts each sitting once, and an answer with no display too', async () => {
        const history = new InMemoryAnswerHistory();
        await history.display('player-1', shown('sitting-1', 'key-1'));
        await history.record('player-1', answer({ sessionId: 'sitting-1', questionKey: 'key-1' }));
        await history.record('player-2', answer({ sessionId: 'sitting-2', questionKey: 'key-1' }));
        await history.display('player-2', shown('sitting-2', 'key-2'));

        const counts = await history.displayCounts();
        expect(counts).toEqual({ 'key-1': 2, 'key-2': 1 });
    });
});

describe('activeMsOf', () => {
    it.each([['1500', 1500], [0, 0], [86_400_000, 86_400_000]])('reads %s', (value, time) => {
        const read = activeMsOf(value);
        expect(read).toBe(time);
    });

    it.each([undefined, '', 'soon', -1, 86_400_001])('keeps no time for %s', value => {
        const read = activeMsOf(value);
        expect(read).toBeNull();
    });
});

describe('PostgresAnswerHistory with a database that is down', () => {
    it.each([
        ['record', history => history.record('player-1', answer())],
        ['eventsFor', history => history.eventsFor('player-1')],
        ['display', history => history.display('player-1', answer())],
        ['abandonedFor', history => history.abandonedFor('player-1')],
        ['everyone', history => history.everyone()],
        ['displayCounts', history => history.displayCounts()],
        ['forget', history => history.forget('player-1')],
        ['reassign', history => history.reassign('player-1', 'player-2')],
    ])('fails out loud on %s', async (_name, call) => {
        const history = new PostgresAnswerHistory({ connectionString: UNREACHABLE });
        await expect(call(history)).rejects.toThrow();
    });
});

describe('createAnswerHistory', () => {
    it('uses Postgres when DATABASE_URL names one', () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);
        const history = createAnswerHistory();
        expect(history).toBeInstanceOf(PostgresAnswerHistory);
    });

    it('uses memory when there is no DATABASE_URL', () => {
        vi.stubEnv('DATABASE_URL', '');
        const history = createAnswerHistory();
        expect(history).toBeInstanceOf(InMemoryAnswerHistory);
    });
});
