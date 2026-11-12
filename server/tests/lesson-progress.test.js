import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'module';
import { UNREACHABLE } from './support/database.js';

const require = createRequire(import.meta.url);
const { InMemoryLessonProgress, PostgresLessonProgress, createLessonProgress } = require('../src/lesson-progress');

afterEach(() => vi.unstubAllEnvs());

const progressWithoutADatabase = () =>
    new PostgresLessonProgress({ connectionString: UNREACHABLE, logger: { error: () => {} } });

/** QUIZ-658. Which lessons a player has completed. */
describe('InMemoryLessonProgress', () => {
    it('answers null for a lesson the player has not completed', async () => {
        const store = new InMemoryLessonProgress();

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual({ 'tool-selection': null });
    });

    it('answers completed for a lesson the player completed', async () => {
        const store = new InMemoryLessonProgress();

        await store.markCompleted('player-1', 'tool-selection');

        expect(await store.statusesFor('player-1', ['tool-selection', 'why-agents-fail']))
            .toEqual({ 'tool-selection': 'completed', 'why-agents-fail': null });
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

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual({ 'tool-selection': null });
    });

    it('keeps one player out of another player', async () => {
        const store = new InMemoryLessonProgress();

        await store.markCompleted('player-1', 'tool-selection');

        expect(await store.statusesFor('player-2', ['tool-selection'])).toEqual({ 'tool-selection': null });
    });

    it('forgets every lesson of one player and no other', async () => {
        const store = new InMemoryLessonProgress();
        await store.markCompleted('player-1', 'tool-selection');
        await store.markCompleted('player-2', 'tool-selection');

        await store.forget('player-1');

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual({ 'tool-selection': null });
        expect(await store.statusesFor('player-2', ['tool-selection'])).toEqual({ 'tool-selection': 'completed' });
    });
});

/** QUIZ-659. The durable store, against a database that is never there. */
describe('PostgresLessonProgress', () => {
    it('keeps the lesson working when the start write fails', async () => {
        await expect(progressWithoutADatabase().markStarted('player-1', 'tool-selection')).resolves.toBe(undefined);
    });

    it('keeps the lesson working when the completion write fails', async () => {
        await expect(progressWithoutADatabase().markCompleted('player-1', 'tool-selection')).resolves.toBe(undefined);
    });

    it('answers nothing completed rather than half the data when a read fails', async () => {
        const store = progressWithoutADatabase();
        await store.markCompleted('player-1', 'tool-selection');

        expect(await store.statusesFor('player-1', ['tool-selection'])).toEqual({ 'tool-selection': null });
    });

    it('asks nothing when the caller asks about no lessons', async () => {
        expect(await progressWithoutADatabase().statusesFor('player-1', [])).toEqual({});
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

        expect(createLessonProgress({ logger: { warn: vi.fn() } })).toBeInstanceOf(PostgresLessonProgress);
    });
});
