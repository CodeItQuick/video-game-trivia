import {describe, expect, it} from 'vitest';
import {MBTIQuestioner} from '../src/mbti-questioner.js';

describe('MBTI Questioner', () => {
    it('should rotate through dimension pairs (E/I, S/N, T/F, J/P)', () => {
        const questioner = new MBTIQuestioner();
        const categories: string[] = [];
        for (let i = 0; i < 8; i++) {
            questioner.displayQuestionAndAnswers(0);
            const category = questioner.displayCategory();
            categories.push(category);
        }
        const dimensionPairs = categories.map(cat => {
            if (cat.includes('Extraversion') || cat.includes('Introversion')) return 'E/I';
            if (cat.includes('Sensing') || cat.includes('Intuition')) return 'S/N';
            if (cat.includes('Thinking') || cat.includes('Feeling')) return 'T/F';
            if (cat.includes('Judging') || cat.includes('Perceiving')) return 'J/P';
            return 'unknown';
        });
        const uniquePairs = new Set(dimensionPairs.slice(0, 4));
        expect(uniquePairs.size).toBe(4);
    });

    it('should return valid question format', () => {
        const questioner = new MBTIQuestioner();
        const question = questioner.displayQuestionAndAnswers(0);
        expect(question).toBeDefined();
        expect(question?.length).toBe(7); // Now 7: question + 6 answers
        question && question.forEach(q => expect(q).toBeDefined());
    });

    it('should handle answer scoring correctly on Likert scale', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers(0);
        const answer0 = questioner.answer(0);
        expect(answer0.isCorrect).toBe(false);
        expect(answer0.partialCredit).toBe(0.0);
        questioner.displayQuestionAndAnswers(0);
        const answer1 = questioner.answer(1);
        expect(answer1.isCorrect).toBe(false);
        expect(answer1.partialCredit).toBeCloseTo(0.333, 2);
        questioner.displayQuestionAndAnswers(0);
        const answer2 = questioner.answer(2);
        expect(answer2.isCorrect).toBe(true);
        expect(answer2.partialCredit).toBeCloseTo(0.666, 2);
        questioner.displayQuestionAndAnswers(0);
        const answer3 = questioner.answer(3);
        expect(answer3.isCorrect).toBe(true);
        expect(answer3.partialCredit).toBe(1.0);
    });

    it('should track MBTI dimension scores', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers(0);
        questioner.answer(3);
        const scores = questioner.getMBTIScores();
        expect(scores).toBeDefined();
        expect(scores.EI).toBeDefined();
        expect(scores.NS).toBeDefined();
        expect(scores.TF).toBeDefined();
        expect(scores.JP).toBeDefined();
        const totalScore = Math.abs(scores.EI) + Math.abs(scores.NS) + Math.abs(scores.TF) + Math.abs(scores.JP);
        expect(totalScore).toBeGreaterThan(0);
    });

    it('should calculate MBTI personality type from scores', () => {
        const questioner = new MBTIQuestioner();
        for (let i = 0; i < 24; i++) {
            questioner.displayQuestionAndAnswers(0);
            questioner.answer(2);
        }
        const mbtiType = questioner.calculateMBTIType();
        expect(mbtiType).toBeDefined();
        expect(mbtiType.length).toBe(4);
        expect(mbtiType).toMatch(/^[EI][NS][TF][JP]$/);
    });

    it('should provide category information', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers(0);
        const category = questioner.displayCategory();
        expect(category).toContain('MBTI:');
        expect(['Extraversion', 'Introversion', 'Sensing', 'Intuition', 'Thinking', 'Feeling', 'Judging', 'Perceiving']
            .some(trait => category.includes(trait))).toBe(true);
    });

    it('should track current question details', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers(0);
        const currentQuestion = questioner.getCurrentQuestion();
        expect(currentQuestion).toBeDefined();
        expect(currentQuestion?.message()).toBeDefined();
        const mmr = questioner.getCurrentQuestionMmr();
        expect(mmr).toBe(100);
        const tags = questioner.getCurrentQuestionTags();
        expect(tags.length).toBeGreaterThan(0);
    });

    it('should provide answer ordering', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers(5);
        const ordering = questioner.getCurrentAnswerOrdering();
        expect(ordering).toBeDefined();
        expect(ordering.length).toBe(6); // Now 6 (for 6 answers)
        expect(ordering).toEqual([0, 1, 2, 3, 4, 5]);
    });
});
