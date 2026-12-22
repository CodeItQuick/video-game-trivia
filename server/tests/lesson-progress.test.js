import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const { InMemoryLessonProgress, PostgresLessonProgress, createLessonProgress } = require('../src/lesson-progress');
const { toolSelectionNotDone, toolSelectionCompletedOnly } = require('./fixtures/lesson-progress.json');

afterEach(() => vi.unstubAllEnvs());

const silent = { error: () => {} };
const lessonProgressWithoutADatabase = () =>
    new PostgresLessonProgress({ connectionString: UNREACHABLE, logger: silent });

/**
QUIZ-658. Which lessons a player has completed.
*/
describe('InMemoryLessonProgress', () => {
    it('answers null for a lesson the player has not completed', async () => {
        const store = new InMemoryLessonProgress();

        const statuses = await store.statusesFor('player-1', ['tool-selection']);
        expect(statuses).toEqual(toolSelectionNotDone);
    });

    it('answers completed for a lesson the player completed', async () => {
        const store = new InMemoryLessonProgress();

        await store.markCompleted('player-1', 'tool-selection');

        const statuses = await store.statusesFor('player-1', ['tool-selection', 'why-agents-fail']);
        expect(statuses)
            .toEqual(toolSelectionCompletedOnly);
    });

    // QUIZ-660.
    it('answers started for a lesson opened and not finished', async () => {
        const store = new InMemoryLessonProgress();

        await store.markStarted('player-1', 'tool-selection');

        const statuses = await store.statusesFor('player-1', ['tool-selection']);
        expect(statuses).toEqual({ 'tool-selection': 'started' });
    });

    it('answers completed, not started, once a started lesson is completed', async () => {
        const store = new InMemoryLessonProgress();

        await store.markStarted('player-1', 'tool-selection');
        await store.markCompleted('player-1', 'tool-selection');
        await store.markStarted('player-1', 'tool-selection');

        const statuses = await store.statusesFor('player-1', ['tool-selection']);
        expect(statuses).toEqual({ 'tool-selection': 'completed' });
    });

    it('forgets a started lesson too', async () => {
        const store = new InMemoryLessonProgress();
        await store.markStarted('player-1', 'tool-selection');

        await store.forget('player-1');

        const statuses = await store.statusesFor('player-1', ['tool-selection']);
        expect(statuses).toEqual(toolSelectionNotDone);
    });

    it('keeps one player out of another player', async () => {
        const store = new InMemoryLessonProgress();

        await store.markCompleted('player-1', 'tool-selection');

        const statuses = await store.statusesFor('player-2', ['tool-selection']);
        expect(statuses).toEqual(toolSelectionNotDone);
    });

    it('forgets every lesson of one player and no other', async () => {
        const store = new InMemoryLessonProgress();
        await store.markCompleted('player-1', 'tool-selection');
        await store.markCompleted('player-2', 'tool-selection');

        await store.forget('player-1');

        const forgotten = await store.statusesFor('player-1', ['tool-selection']);
        expect(forgotten).toEqual(toolSelectionNotDone);
        const statuses = await store.statusesFor('player-2', ['tool-selection']);
        expect(statuses).toEqual({ 'tool-selection': 'completed' });
    });
});

/**
QUIZ-661. A guest's lessons follow them onto the account at sign-in.
*/
// QUIZ-1186.
describe('the step where a player left a lesson', () => {
    afterEach(() => vi.useRealTimers());

    it('keeps the last step when a later visit names none', async () => {
        const store = new InMemoryLessonProgress();
        await store.markStarted('player-1', 'tool-selection', 4);
        await store.markStarted('player-1', 'tool-selection');

        const steps = await store.stepsFor('player-1', ['tool-selection', 'why-agents-fail']);
        expect(steps).toEqual({ 'tool-selection': 4 });
    });

    it('goes to the account with the later visit when both opened the lesson', async () => {
        vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-06-01T00:00:00.000Z') });
        const store = new InMemoryLessonProgress();
        await store.markStarted('auth0|account-1', 'tool-selection', 2);
        vi.setSystemTime(Date.parse('2026-06-02T00:00:00.000Z'));
        await store.markStarted('guid-1', 'tool-selection', 5);

        await store.reassign('guid-1', 'auth0|account-1');

        const steps = await store.stepsFor('auth0|account-1', ['tool-selection']);
        expect(steps).toEqual({ 'tool-selection': 5 });
    });

    it('stays with the account when the browser visit is older', async () => {
        vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-06-01T00:00:00.000Z') });
        const store = new InMemoryLessonProgress();
        await store.markStarted('guid-1', 'tool-selection', 5);
        vi.setSystemTime(Date.parse('2026-06-02T00:00:00.000Z'));
        await store.markStarted('auth0|account-1', 'tool-selection', 2);

        await store.reassign('guid-1', 'auth0|account-1');

        const steps = await store.stepsFor('auth0|account-1', ['tool-selection']);
        expect(steps).toEqual({ 'tool-selection': 2 });
    });
});

// QUIZ-1193. A reset must know that rows are left.
describe('forgetting lesson progress with a database that is down', () => {
    it('answers false', async () => {
        const store = lessonProgressWithoutADatabase();
        const forgotten = await store.forget('player-1');
        expect(forgotten).toBe(false);
    });
});

describe('reassigning lesson progress', () => {
    it('moves the completed and started lessons of the guest onto the account', async () => {
        const store = new InMemoryLessonProgress();
        await store.markCompleted('guid-1', 'tool-selection');
        await store.markStarted('guid-1', 'why-agents-fail');

        await store.reassign('guid-1', 'auth0|account-1');

        const statuses = await store.statusesFor('auth0|account-1', ['tool-selection', 'why-agents-fail']);
        expect(statuses)
            .toEqual({ 'tool-selection': 'completed', 'why-agents-fail': 'started' });
    });

    it('leaves no lesson behind on the guest', async () => {
        const store = new InMemoryLessonProgress();
        await store.markCompleted('guid-1', 'tool-selection');

        await store.reassign('guid-1', 'auth0|account-1');

        const statuses = await store.statusesFor('guid-1', ['tool-selection']);
        expect(statuses).toEqual(toolSelectionNotDone);
    });

    it('keeps a lesson completed when the account had only started it', async () => {
        const store = new InMemoryLessonProgress();
        await store.markStarted('auth0|account-1', 'tool-selection');
        await store.markCompleted('guid-1', 'tool-selection');

        await store.reassign('guid-1', 'auth0|account-1');

        const statuses = await store.statusesFor('auth0|account-1', ['tool-selection']);
        expect(statuses).toEqual({ 'tool-selection': 'completed' });
    });

    it('does not fail in Postgres when the database cannot be reached', async () => {
        const store = lessonProgressWithoutADatabase();
        const writing = store.reassign('guid-1', 'auth0|account-1');
        await expect(writing).resolves.toBe(undefined);
    });
});

/**
QUIZ-659. The durable store, against a database that is never there.
*/
/**
QUIZ-1132, QUIZ-1133. When each lesson was first completed.
*/
describe('InMemoryLessonProgress completion times', () => {
    afterEach(() => vi.useRealTimers());

    it('keeps the first completion time when a lesson is completed again', async () => {
        vi.useFakeTimers({ now: new Date('2026-12-19T09:00:00.000Z') });
        const store = new InMemoryLessonProgress();
        await store.markCompleted('player-1', 'tool-selection');
        vi.setSystemTime(new Date('2026-12-21T09:00:00.000Z'));
        await store.markCompleted('player-1', 'tool-selection');

        const times = await store.completionTimesFor('player-1', ['tool-selection', 'why-agents-fail']);

        expect(times).toEqual({ 'tool-selection': '2026-12-19T09:00:00.000Z' });
    });

    it('keeps the earlier time when an account and a browser both completed a lesson', async () => {
        vi.useFakeTimers({ now: new Date('2026-12-19T09:00:00.000Z') });
        const store = new InMemoryLessonProgress();
        await store.markCompleted('guest', 'tool-selection');
        vi.setSystemTime(new Date('2026-12-21T09:00:00.000Z'));
        await store.markCompleted('account', 'tool-selection');

        await store.reassign('guest', 'account');

        const times = await store.completionTimesFor('account', ['tool-selection']);
        expect(times).toEqual({ 'tool-selection': '2026-12-19T09:00:00.000Z' });
    });

    it('forgets the completion times of a forgotten player', async () => {
        const store = new InMemoryLessonProgress();
        await store.markCompleted('player-1', 'tool-selection');

        await store.forget('player-1');

        const times = await store.completionTimesFor('player-1', ['tool-selection']);
        expect(times).toEqual({});
    });
});

describe('PostgresLessonProgress', () => {
    it('answers no completion time when the read fails', async () => {
        const store = lessonProgressWithoutADatabase();

        const times = await store.completionTimesFor('player-1', ['tool-selection']);

        expect(times).toEqual({});
    });

    it('keeps the lesson working when the start write fails', async () => {
        const store = lessonProgressWithoutADatabase();
        const writing = store.markStarted('player-1', 'tool-selection');
        await expect(writing).resolves.toBe(undefined);
    });

    it('keeps the lesson working when the completion write fails', async () => {
        const store = lessonProgressWithoutADatabase();
        const writing = store.markCompleted('player-1', 'tool-selection');
        await expect(writing).resolves.toBe(undefined);
    });

    it('answers nothing completed rather than half the data when a read fails', async () => {
        const store = lessonProgressWithoutADatabase();
        await store.markCompleted('player-1', 'tool-selection');

        const statuses = await store.statusesFor('player-1', ['tool-selection']);
        expect(statuses).toEqual(toolSelectionNotDone);
    });

    it('asks nothing when the caller asks about no lessons', async () => {
        const store = lessonProgressWithoutADatabase();
        const statuses = await store.statusesFor('player-1', []);
        expect(statuses).toEqual({});
    });
});

describe('createLessonProgress', () => {
    it('says out loud that progress is in memory when there is no database', () => {
        vi.stubEnv('DATABASE_URL', '');
        const logger = { warn: vi.fn() };

        const progress = createLessonProgress({ logger });
        expect(progress).toBeInstanceOf(InMemoryLessonProgress);
        expect(logger.warn).toHaveBeenCalledWith('[lessons] DATABASE_URL is not set, so lesson progress is in memory and is lost at restart');
    });

    it('uses Postgres when DATABASE_URL names a database', () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);

        const logger = { warn: vi.fn() };
        const progress = createLessonProgress({ logger });
        expect(progress).toBeInstanceOf(PostgresLessonProgress);
    });
});
