import {describe, expect, it} from 'vitest';
import {MBTIQuestioner} from '../src/mbti-questioner.js';

describe('MBTI Questioner', () => {
    it('should distribute questions equally across all dimensions', () => {
        const questioner = new MBTIQuestioner();

        // Ask 40 questions (5 from each of the 8 categories)
        for (let i = 0; i < 40; i++) {
            questioner.displayQuestionAndAnswers(Math.floor(Math.random() * 24));
        }

        const distribution = questioner.getQuestionDistribution();

        // Each category should have been asked exactly 5 times
        expect(distribution.E).toBe(5);
        expect(distribution.I).toBe(5);
        expect(distribution.S).toBe(5);
        expect(distribution.N).toBe(5);
        expect(distribution.T).toBe(5);
        expect(distribution.F).toBe(5);
        expect(distribution.J).toBe(5);
        expect(distribution.P).toBe(5);
    });

    it('should rotate through dimension pairs (E/I, S/N, T/F, J/P)', () => {
        const questioner = new MBTIQuestioner();
        const categories: string[] = [];

        // Ask 8 questions to see the rotation pattern
        for (let i = 0; i < 8; i++) {
            questioner.displayQuestionAndAnswers(0);
            const category = questioner.displayCategory();
            categories.push(category);
        }

        // Should alternate between dimension pairs
        // First 4 should cover E/I, S/N, T/F, J/P
        const dimensionPairs = categories.map(cat => {
            if (cat.includes('Extraversion') || cat.includes('Introversion')) return 'E/I';
            if (cat.includes('Sensing') || cat.includes('Intuition')) return 'S/N';
            if (cat.includes('Thinking') || cat.includes('Feeling')) return 'T/F';
            if (cat.includes('Judging') || cat.includes('Perceiving')) return 'J/P';
            return 'unknown';
        });

        // First 4 questions should cover all 4 dimension pairs
        const uniquePairs = new Set(dimensionPairs.slice(0, 4));
        expect(uniquePairs.size).toBe(4);
    });

    it('should return valid question format', () => {
        const questioner = new MBTIQuestioner();
        const question = questioner.displayQuestionAndAnswers(0);

        expect(question).toBeDefined();
        expect(question?.length).toBe(5);
        expect(question?.[0]).toBeDefined(); // Question text
        expect(question?.[1]).toBeDefined(); // Answer a
        expect(question?.[2]).toBeDefined(); // Answer b
        expect(question?.[3]).toBeDefined(); // Answer c
        expect(question?.[4]).toBeDefined(); // Answer d
    });

    it('should handle answer scoring correctly on Likert scale', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers(0); // Non-randomized

        // Test answer 0: "Mostly Disagree" = -3, should map to partialCredit 0.0
        const answer0 = questioner.answer(0);
        expect(answer0.isCorrect).toBe(false); // Disagree answers are "incorrect" for compatibility
        expect(answer0.partialCredit).toBe(0.0);

        // Test answer 1: "Slightly Disagree" = -1, should map to partialCredit 0.33
        const answer1 = questioner.answer(1);
        expect(answer1.isCorrect).toBe(false);
        expect(answer1.partialCredit).toBeCloseTo(0.333, 2);

        // Test answer 2: "Slightly Agree" = +1, should map to partialCredit 0.66
        const answer2 = questioner.answer(2);
        expect(answer2.isCorrect).toBe(true); // Agree answers are "correct" for compatibility
        expect(answer2.partialCredit).toBeCloseTo(0.666, 2);

        // Test answer 3: "Mostly Agree" = +3, should map to partialCredit 1.0
        const answer3 = questioner.answer(3);
        expect(answer3.isCorrect).toBe(true);
        expect(answer3.partialCredit).toBe(1.0);
    });

    it('should track MBTI dimension scores', () => {
        const questioner = new MBTIQuestioner();

        // Ask a few questions and answer them
        for (let i = 0; i < 8; i++) {
            questioner.displayQuestionAndAnswers(0);
            questioner.answer(3); // Mostly Agree (+3)
        }

        const scores = questioner.getMBTIScores();
        expect(scores).toBeDefined();
        expect(scores.EI).toBeDefined();
        expect(scores.NS).toBeDefined();
        expect(scores.TF).toBeDefined();
        expect(scores.JP).toBeDefined();

        // After answering with "Mostly Agree" to all questions,
        // scores should be non-zero (some positive or negative depending on question category)
        const totalScore = Math.abs(scores.EI) + Math.abs(scores.NS) + Math.abs(scores.TF) + Math.abs(scores.JP);
        expect(totalScore).toBeGreaterThan(0);
    });

    it('should calculate MBTI personality type from scores', () => {
        const questioner = new MBTIQuestioner();

        // Answer some questions to build up scores
        for (let i = 0; i < 24; i++) {
            questioner.displayQuestionAndAnswers(0);
            questioner.answer(2); // Slightly Agree
        }

        const mbtiType = questioner.calculateMBTIType();
        expect(mbtiType).toBeDefined();
        expect(mbtiType.length).toBe(4);
        // Should be a valid MBTI type format (e.g., "INTJ", "ESFP")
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
        expect(ordering.length).toBe(4);
    });
});
