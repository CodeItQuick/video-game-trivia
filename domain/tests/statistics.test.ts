import { describe, it, expect } from 'vitest';
import { Statistics } from '../src/statistics.js';
import { record, recordTimes } from './support/statistics.js';

describe('Statistics', () => {
    it('starts empty, with an accuracy of zero rather than a division by zero', () => {
        const statistics = new Statistics();

        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).toBe(0);
        const attempts = statistics.getAttempts();
        expect(attempts).toEqual([]);
        const accuracyRate = statistics.getAccuracyRate();
        expect(accuracyRate).toBe(0);
        const totalMmrGained = statistics.getTotalMmrGained();
        expect(totalMmrGained).toBe(0);
    });

    it('keeps every field of a recorded attempt', () => {
        const statistics = new Statistics();

        record(statistics, {
            question: 'What is a seam?', category: 'senior',
            tags: ['legacy'], correct: false, mmrChange: -25, questionMmr: 50,
        });

        const attempts = statistics.getAttempts();
        expect(attempts).toEqual([{
            question: 'What is a seam?', category: 'senior',
            tags: ['legacy'], correct: false, mmrChange: -25, questionMmr: 50,
        }]);
    });

    it('hands out a copy, so a caller cannot append to the record', () => {
        const statistics = new Statistics();
        record(statistics);

        const attempts = statistics.getAttempts();
        attempts.push({
            question: 'Forged', category: 'junior', tags: [], correct: true, mmrChange: 0,
            questionMmr: 0,
        });

        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).toBe(1);
    });

    it('counts the correct and the incorrect separately', () => {
        const statistics = new Statistics();
        record(statistics, { correct: true });
        record(statistics, { correct: true });
        record(statistics, { correct: false });

        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).toBe(3);
        const correctAnswers = statistics.getCorrectAnswers();
        expect(correctAnswers).toBe(2);
        const incorrectAnswers = statistics.getIncorrectAnswers();
        expect(incorrectAnswers).toBe(1);
    });

    it('reports accuracy as a percentage, not a fraction', () => {
        const statistics = new Statistics();
        record(statistics, { correct: true });
        record(statistics, { correct: false });
        record(statistics, { correct: false });
        record(statistics, { correct: false });

        const accuracyRate = statistics.getAccuracyRate();
        expect(accuracyRate).toBe(25);
    });

    it('sums mmr changes, including the losses', () => {
        const statistics = new Statistics();
        record(statistics, { mmrChange: 30 });
        record(statistics, { mmrChange: -12 });

        const totalMmrGained = statistics.getTotalMmrGained();
        expect(totalMmrGained).toBe(18);
    });

    it('counts one attempt against every tag it carries', () => {
        const statistics = new Statistics();
        record(statistics, { tags: ['tdd', 'refactoring'], correct: true });
        record(statistics, { tags: ['tdd'], correct: false });

        const tagPerformance = statistics.getTagPerformance();
        expect(tagPerformance).toEqual([
            { tag: 'tdd', correct: 1, total: 2, percentage: 50 },
            { tag: 'refactoring', correct: 1, total: 1, percentage: 100 },
        ]);
    });

    it('orders tag performance by how often the tag was asked', () => {
        const statistics = new Statistics();
        record(statistics, { tags: ['rare'] });
        record(statistics, { tags: ['common'] });
        record(statistics, { tags: ['common'] });

        const tagPerformance = statistics.getTagPerformance();
        const tagsByFrequency = tagPerformance.map(tp => tp.tag);

        expect(tagsByFrequency).toEqual(['common', 'rare']);
    });

    it('ignores a tag asked only once, which is too little to call a topic', () => {
        const statistics = new Statistics();
        record(statistics, { tags: ['once'], correct: true });
        record(statistics, { tags: ['twice'], correct: true });
        record(statistics, { tags: ['twice'], correct: true });

        const strongestTopics = statistics.getStrongestTopics();
        const strongest = strongestTopics.map(tp => tp.tag);
        const weakestTopics = statistics.getWeakestTopics();
        const weakest = weakestTopics.map(tp => tp.tag);

        expect(strongest).toEqual(['twice']);
        expect(weakest).toEqual([]);
    });

    it('puts a topic above half right in the strongest list only, and half or below in the weakest only', () => {
        // QUIZ-626. Both lists once ranked the same topics, so a 0% topic was "strongest".
        const statistics = new Statistics();
        record(statistics, { tags: ['half'], correct: true });
        record(statistics, { tags: ['half'], correct: false });
        record(statistics, { tags: ['none'], correct: false });
        record(statistics, { tags: ['none'], correct: false });
        record(statistics, { tags: ['all'], correct: true });
        record(statistics, { tags: ['all'], correct: true });

        const strongestTopics = statistics.getStrongestTopics();
        const strongest = strongestTopics.map(tp => tp.tag);
        const weakestTopics = statistics.getWeakestTopics();
        const weakest = weakestTopics.map(tp => tp.tag);

        expect({ strongest, weakest }).toEqual({ strongest: ['all'], weakest: ['none', 'half'] });
    });

    it('ranks the strongest topics best first and the weakest worst first', () => {
        // Asked in neither order, so both rankings have to reorder. Recording
        // them strongest-first would have let a missing sort pass.
        const statistics = new Statistics();
        record(statistics, { tags: ['mostly'], correct: true });
        record(statistics, { tags: ['mostly'], correct: true });
        record(statistics, { tags: ['mostly'], correct: false });
        record(statistics, { tags: ['middling'], correct: true });
        record(statistics, { tags: ['middling'], correct: false });
        record(statistics, { tags: ['strong'], correct: true });
        record(statistics, { tags: ['strong'], correct: true });
        record(statistics, { tags: ['weak'], correct: false });
        record(statistics, { tags: ['weak'], correct: false });

        const strongestTopics = statistics.getStrongestTopics();
        const strongest = strongestTopics.map(tp => tp.tag);
        const weakestTopics = statistics.getWeakestTopics();
        const weakest = weakestTopics.map(tp => tp.tag);

        expect(strongest).toEqual(['strong', 'mostly']);
        expect(weakest).toEqual(['weak', 'middling']);
    });

    it('returns three topics unless asked for another number', () => {
        const statistics = new Statistics();
        recordTimes(statistics, 2, { tags: ['a'], correct: true });
        recordTimes(statistics, 2, { tags: ['b'], correct: true });
        recordTimes(statistics, 2, { tags: ['c'], correct: true });
        recordTimes(statistics, 2, { tags: ['d'], correct: true });
        recordTimes(statistics, 2, { tags: ['e'], correct: false });
        recordTimes(statistics, 2, { tags: ['f'], correct: false });
        recordTimes(statistics, 2, { tags: ['g'], correct: false });

        const strongestTopics = statistics.getStrongestTopics();
        expect(strongestTopics).toHaveLength(3);
        const strongestTopicsTop1 = statistics.getStrongestTopics(1);
        const strongestOne = strongestTopicsTop1.map(tp => tp.tag);
        expect(strongestOne).toEqual(['a']);
        const weakestTopicsTop2 = statistics.getWeakestTopics(2);
        expect(weakestTopicsTop2).toHaveLength(2);
    });

    it('breaks results down by category, most-asked first', () => {
        const statistics = new Statistics();
        record(statistics, { category: 'senior', correct: true });
        record(statistics, { category: 'junior', correct: true });
        record(statistics, { category: 'junior', correct: false });

        const categoryBreakdown = statistics.getCategoryBreakdown();
        expect(categoryBreakdown).toEqual([
            { category: 'junior', correct: 1, total: 2, percentage: 50 },
            { category: 'senior', correct: 1, total: 1, percentage: 100 },
        ]);
    });

    it('gives the legacy breakdown the same numbers, keyed by category', () => {
        const statistics = new Statistics();
        record(statistics, { category: 'junior', correct: true });
        record(statistics, { category: 'junior', correct: false });
        record(statistics, { category: 'senior', correct: true });

        const difficultyBreakdown = statistics.getDifficultyBreakdown();
        expect(difficultyBreakdown).toEqual({
            junior: { correct: 1, total: 2, percentage: 50 },
            senior: { correct: 1, total: 1, percentage: 100 },
        });
    });

    it('forgets everything on reset', () => {
        const statistics = new Statistics();
        record(statistics, { tags: ['tdd'], mmrChange: 40 });

        statistics.reset();

        const totalAttempts = statistics.getTotalAttempts();
        expect(totalAttempts).toBe(0);
        const tagPerformance = statistics.getTagPerformance();
        expect(tagPerformance).toEqual([]);
        const categoryBreakdown = statistics.getCategoryBreakdown();
        expect(categoryBreakdown).toEqual([]);
        const difficultyBreakdown = statistics.getDifficultyBreakdown();
        expect(difficultyBreakdown).toEqual({});
        const totalMmrGained = statistics.getTotalMmrGained();
        expect(totalMmrGained).toBe(0);
    });
});

describe('Statistics.getNetMmr', () => {
    it('is zero for a sitting with no attempts', () => {
        const statistics = new Statistics();

        const netMmr = statistics.getNetMmr();
        expect(netMmr).toBe(0);
    });

    it('adds what a question is worth when the answer is right', () => {
        const statistics = new Statistics();

        record(statistics, { correct: true, questionMmr: 400 });

        const netMmr = statistics.getNetMmr();
        expect(netMmr).toBe(400);
    });

    it('subtracts what a question is worth when the answer is wrong', () => {
        const statistics = new Statistics();

        record(statistics, { correct: false, questionMmr: 400 });

        const netMmr = statistics.getNetMmr();
        expect(netMmr).toBe(-400);
    });

    // QUIZ-149. The reason a sitting is scored by MMR at all: ten easy answers
    // and ten extreme ones used to be the same result.
    it('scores an all-extreme sitting above an all-easy one', () => {
        const easy = new Statistics();
        const extreme = new Statistics();
        recordTimes(easy, 10, { correct: true, questionMmr: 100 });
        recordTimes(extreme, 10, { correct: true, questionMmr: 400 });

        const easyNetMmr = easy.getNetMmr();
        expect(easyNetMmr).toBe(1000);
        const extremeNetMmr = extreme.getNetMmr();
        expect(extremeNetMmr).toBe(4000);
    });

    // One sitting may be negative. The floor at zero belongs to stored
    // progress, not to a single sitting.
    it('reports a negative net for a sitting that lost more than it won', () => {
        const statistics = new Statistics();
        record(statistics, { correct: true, questionMmr: 100 });
        record(statistics, { correct: false, questionMmr: 400 });

        const netMmr = statistics.getNetMmr();
        expect(netMmr).toBe(-300);
    });

    // The guessing line the whole design turns on: four answers, so a guesser
    // gets one in four and drifts down rather than up.
    it('drifts negative for a player who answers one question in four', () => {
        const statistics = new Statistics();
        record(statistics, { correct: true, questionMmr: 250 });
        recordTimes(statistics, 3, { correct: false, questionMmr: 250 });

        // One gain of 250 against three losses of 250: getNetMmr in src/statistics.ts.
        const netMmr = statistics.getNetMmr();
        expect(netMmr).toBe(-500);
    });

    // getTotalMmrGained is the movement in the player's own MMR, which halves a
    // penalty. These two must not be confused for each other.
    it('is not the player MMR movement, which halves a penalty', () => {
        const statistics = new Statistics();

        record(statistics, { correct: false, mmrChange: -200, questionMmr: 400 });

        const totalMmrGained = statistics.getTotalMmrGained();
        expect(totalMmrGained).toBe(-200);
        const netMmr = statistics.getNetMmr();
        expect(netMmr).toBe(-400);
    });
});
