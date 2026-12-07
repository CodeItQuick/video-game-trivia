import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { UNREACHABLE } from './support/database.js';

const require = createRequire(import.meta.url);
const { InMemoryLessonProgress, PostgresLessonProgress, createLessonProgress } = require('../src/lesson-progress');
const { toolSelectionNotDone, toolSelectionCompletedOnly } = require('./fixtures/lesson-progress.json');

afterEach(() => vi.unstubAllEnvs());

const silent = { error: () => {} };
const progressWithoutADatabase = () =>
    new PostgresLessonProgress({ connectionString: UNREACHABLE, logger: silent });

/**
QUIZ-658. Which lessons a player has completed.
*/
describe('InMemoryLessonProgress', () => {
    it('answers null for a lesson the player has not completed', async () => {
        const store = new InMemoryLessonProgress();

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual(toolSelectionNotDone);
    });

    it('answers completed for a lesson the player completed', async () => {
        const store = new InMemoryLessonProgress();

        await store.markCompleted('player-1', 'tool-selection');

        expect(await store.statusesFor('player-1', ['tool-selection', 'why-agents-fail']))
            .toEqual(toolSelectionCompletedOnly);
    });

    // QUIZ-660.
    it('answers started for a lesson opened and not finished', async () => {
        const store = new InMemoryLessonProgress();

        await store.markStarted('player-1', 'tool-selection');

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual({ 'tool-selection': 'started' });
    });

    it('answers completed, not started, once a started lesson is completed', async () => {
        const store = new InMemoryLessonProgress();

        await store.markStarted('player-1', 'tool-selection');
        await store.markCompleted('player-1', 'tool-selection');
        await store.markStarted('player-1', 'tool-selection');

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual({ 'tool-selection': 'completed' });
    });

    it('forgets a started lesson too', async () => {
        const store = new InMemoryLessonProgress();
        await store.markStarted('player-1', 'tool-selection');

        await store.forget('player-1');

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual(toolSelectionNotDone);
    });

    it('keeps one player out of another player', async () => {
        const store = new InMemoryLessonProgress();

        await store.markCompleted('player-1', 'tool-selection');

        expect(await store.statusesFor('player-2', ['tool-selection'])).toEqual(toolSelectionNotDone);
    });

    it('forgets every lesson of one player and no other', async () => {
        const store = new InMemoryLessonProgress();
        await store.markCompleted('player-1', 'tool-selection');
        await store.markCompleted('player-2', 'tool-selection');

        await store.forget('player-1');

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual(toolSelectionNotDone);
        expect(await store.statusesFor('player-2', ['tool-selection'])).toEqual({ 'tool-selection': 'completed' });
    });
});

/**
QUIZ-661. A guest's lessons follow them onto the account at sign-in.
*/
describe('reassigning lesson progress', () => {
    it('moves the completed and started lessons of the guest onto the account', async () => {
        const store = new InMemoryLessonProgress();
        await store.markCompleted('guid-1', 'tool-selection');
        await store.markStarted('guid-1', 'why-agents-fail');

        await store.reassign('guid-1', 'auth0|account-1');

        expect(await store.statusesFor('auth0|account-1', ['tool-selection', 'why-agents-fail']))
            .toEqual({ 'tool-selection': 'completed', 'why-agents-fail': 'started' });
    });

    it('leaves no lesson behind on the guest', async () => {
        const store = new InMemoryLessonProgress();
        await store.markCompleted('guid-1', 'tool-selection');

        await store.reassign('guid-1', 'auth0|account-1');

        expect(await store.statusesFor('guid-1', ['tool-selection'])).toEqual(toolSelectionNotDone);
    });

    it('keeps a lesson completed when the account had only started it', async () => {
        const store = new InMemoryLessonProgress();
        await store.markStarted('auth0|account-1', 'tool-selection');
        await store.markCompleted('guid-1', 'tool-selection');

        await store.reassign('guid-1', 'auth0|account-1');

        expect(await store.statusesFor('auth0|account-1', ['tool-selection'])).toEqual({ 'tool-selection': 'completed' });
    });

    it('does not fail in Postgres when the database cannot be reached', async () => {
        const writing = progressWithoutADatabase().reassign('guid-1', 'auth0|account-1');
        await expect(writing).resolves.toBe(undefined);
    });
});

/**
QUIZ-659. The durable store, against a database that is never there.
*/
describe('PostgresLessonProgress', () => {
    it('keeps the lesson working when the start write fails', async () => {
        const writing = progressWithoutADatabase().markStarted('player-1', 'tool-selection');
        await expect(writing).resolves.toBe(undefined);
    });

    it('keeps the lesson working when the completion write fails', async () => {
        const writing = progressWithoutADatabase().markCompleted('player-1', 'tool-selection');
        await expect(writing).resolves.toBe(undefined);
    });

    it('answers nothing completed rather than half the data when a read fails', async () => {
        const store = progressWithoutADatabase();
        await store.markCompleted('player-1', 'tool-selection');

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual(toolSelectionNotDone);
    });

    it('asks nothing when the caller asks about no lessons', async () => {
        const statuses = await progressWithoutADatabase().statusesFor('player-1', []);
        expect(statuses).toEqual({});
    });
});

describe('createLessonProgress', () => {
    it('says out loud that progress is in memory when there is no database', () => {
        vi.stubEnv('DATABASE_URL', '');
        const logger = { warn: vi.fn() };

        expect(createLessonProgress({ logger })).toBeInstanceOf(InMemoryLessonProgress);
        expect(logger.warn).toHaveBeenCalledWith('[lessons] DATABASE_URL is not set, so lesson progress is in memory and is lost at restart');
    });

    it('uses Postgres when DATABASE_URL names a database', () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);

        const logger = { warn: vi.fn() };
        const progress = createLessonProgress({ logger });
        expect(progress).toBeInstanceOf(PostgresLessonProgress);
    });
});
