import { describe, it, expect } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { InMemoryLessonProgress } = require('../src/lesson-progress');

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
