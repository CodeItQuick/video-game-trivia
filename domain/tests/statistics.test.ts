import { describe, it, expect } from 'vitest';
import { Statistics } from '../src/statistics.js';

// The five positional arguments of recordAttempt read as noise at every call
// site, so each test names only the field it is about.
const record = (
    statistics: Statistics,
    over: { question?: string; category?: string; tags?: string[]; correct?: boolean; mmrChange?: number } = {},
) => statistics.recordAttempt(
    over.question ?? 'A question',
    over.category ?? 'junior',
    over.tags ?? [],
    over.correct ?? true,
    over.mmrChange ?? 0,
);

describe('Statistics', () => {
    it('starts empty, with an accuracy of zero rather than a division by zero', () => {
        const statistics = new Statistics();

        expect(statistics.getTotalAttempts()).toBe(0);
        expect(statistics.getAttempts()).toEqual([]);
        expect(statistics.getAccuracyRate()).toBe(0);
        expect(statistics.getTotalMmrGained()).toBe(0);
    });

    it('keeps every field of a recorded attempt', () => {
        const statistics = new Statistics();

        record(statistics, {
            question: 'What is a seam?', category: 'senior',
            tags: ['legacy'], correct: false, mmrChange: -25,
        });

        expect(statistics.getAttempts()).toEqual([{
            question: 'What is a seam?', category: 'senior',
            tags: ['legacy'], correct: false, mmrChange: -25,
        }]);
    });

    it('hands out a copy, so a caller cannot append to the record', () => {
        const statistics = new Statistics();
        record(statistics);

        statistics.getAttempts().push({
            question: 'Forged', category: 'junior', tags: [], correct: true, mmrChange: 0,
        });

        expect(statistics.getTotalAttempts()).toBe(1);
    });

    it('counts the correct and the incorrect separately', () => {
        const statistics = new Statistics();
        record(statistics, { correct: true });
        record(statistics, { correct: true });
        record(statistics, { correct: false });

        expect(statistics.getTotalAttempts()).toBe(3);
        expect(statistics.getCorrectAnswers()).toBe(2);
        expect(statistics.getIncorrectAnswers()).toBe(1);
    });

    it('reports accuracy as a percentage, not a fraction', () => {
        const statistics = new Statistics();
        record(statistics, { correct: true });
        record(statistics, { correct: false });
        record(statistics, { correct: false });
        record(statistics, { correct: false });

        expect(statistics.getAccuracyRate()).toBe(25);
    });

    it('sums mmr changes, including the losses', () => {
        const statistics = new Statistics();
        record(statistics, { mmrChange: 30 });
        record(statistics, { mmrChange: -12 });

        expect(statistics.getTotalMmrGained()).toBe(18);
    });

    it('counts one attempt against every tag it carries', () => {
        const statistics = new Statistics();
        record(statistics, { tags: ['tdd', 'refactoring'], correct: true });
        record(statistics, { tags: ['tdd'], correct: false });

        expect(statistics.getTagPerformance()).toEqual([
            { tag: 'tdd', correct: 1, total: 2, percentage: 50 },
            { tag: 'refactoring', correct: 1, total: 1, percentage: 100 },
        ]);
    });

    it('orders tag performance by how often the tag was asked', () => {
        const statistics = new Statistics();
        record(statistics, { tags: ['rare'] });
        record(statistics, { tags: ['common'] });
        record(statistics, { tags: ['common'] });

        expect(statistics.getTagPerformance().map(tp => tp.tag)).toEqual(['common', 'rare']);
    });

    it('ignores a tag asked only once, which is too little to call a topic', () => {
        const statistics = new Statistics();
        record(statistics, { tags: ['once'], correct: true });
        record(statistics, { tags: ['twice'], correct: true });
        record(statistics, { tags: ['twice'], correct: true });

        expect(statistics.getStrongestTopics().map(tp => tp.tag)).toEqual(['twice']);
        expect(statistics.getWeakestTopics().map(tp => tp.tag)).toEqual(['twice']);
    });

    it('ranks the strongest topics best first and the weakest worst first', () => {
        // Asked in neither order, so both rankings have to reorder. Recording
        // them strongest-first would have let a missing sort pass.
        const statistics = new Statistics();
        record(statistics, { tags: ['middling'], correct: true });
        record(statistics, { tags: ['middling'], correct: false });
        record(statistics, { tags: ['strong'], correct: true });
        record(statistics, { tags: ['strong'], correct: true });
        record(statistics, { tags: ['weak'], correct: false });
        record(statistics, { tags: ['weak'], correct: false });

        expect(statistics.getStrongestTopics().map(tp => tp.tag)).toEqual(['strong', 'middling', 'weak']);
        expect(statistics.getWeakestTopics().map(tp => tp.tag)).toEqual(['weak', 'middling', 'strong']);
    });

    it('returns three topics unless asked for another number', () => {
        const statistics = new Statistics();
        record(statistics, { tags: ['a'], correct: true });
        record(statistics, { tags: ['a'], correct: true });
        record(statistics, { tags: ['b'], correct: true });
        record(statistics, { tags: ['b'], correct: false });
        record(statistics, { tags: ['c'], correct: false });
        record(statistics, { tags: ['c'], correct: false });
        record(statistics, { tags: ['d'], correct: false });
        record(statistics, { tags: ['d'], correct: false });

        expect(statistics.getStrongestTopics()).toHaveLength(3);
        expect(statistics.getStrongestTopics(1).map(tp => tp.tag)).toEqual(['a']);
        expect(statistics.getWeakestTopics(2)).toHaveLength(2);
    });

    it('breaks results down by category, most-asked first', () => {
        const statistics = new Statistics();
        record(statistics, { category: 'senior', correct: true });
        record(statistics, { category: 'junior', correct: true });
        record(statistics, { category: 'junior', correct: false });

        expect(statistics.getCategoryBreakdown()).toEqual([
            { category: 'junior', correct: 1, total: 2, percentage: 50 },
            { category: 'senior', correct: 1, total: 1, percentage: 100 },
        ]);
    });

    it('gives the legacy breakdown the same numbers, keyed by category', () => {
        const statistics = new Statistics();
        record(statistics, { category: 'junior', correct: true });
        record(statistics, { category: 'junior', correct: false });
        record(statistics, { category: 'senior', correct: true });

        expect(statistics.getDifficultyBreakdown()).toEqual({
            junior: { correct: 1, total: 2, percentage: 50 },
            senior: { correct: 1, total: 1, percentage: 100 },
        });
    });

    it('forgets everything on reset', () => {
        const statistics = new Statistics();
        record(statistics, { tags: ['tdd'], mmrChange: 40 });

        statistics.reset();

        expect(statistics.getTotalAttempts()).toBe(0);
        expect(statistics.getTagPerformance()).toEqual([]);
        expect(statistics.getCategoryBreakdown()).toEqual([]);
        expect(statistics.getDifficultyBreakdown()).toEqual({});
        expect(statistics.getTotalMmrGained()).toBe(0);
    });
});
