import {describe, expect, it} from 'vitest';
import {MBTIQuestioner} from '../src/questioners/mbti-questioner.js';
import {categoriesOver, mbtiDimensionPair, playAnswering, MBTI_MOSTLY_AGREE, mbtiSittingFavouringNegativePoles, mbtiStems} from './support/sittings.js';

describe('MBTI Questioner', () => {
    it('should rotate through dimension pairs (E/I, S/N, T/F, J/P)', () => {
        const categories = categoriesOver(new MBTIQuestioner(), 8);
        const firstFour = categories.slice(0, 4).map(mbtiDimensionPair);

        // The first four questions cover all four pairs before any repeats.
        expect(new Set(firstFour).size).toBe(4);
        expect(firstFour).not.toContain('unknown');
    });

    it('should return valid question format', () => {
        const questioner = new MBTIQuestioner();
        const question = questioner.displayQuestionAndAnswers(0);

        // The old version guarded the per-entry check with `question &&`, so a
        // missing question skipped it and the test still passed.
        expect(question).toBeDefined();
        expect(question).toHaveLength(7); // question + 6 answers
        expect(question).not.toContain(undefined);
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
        playAnswering(questioner, 24, 2);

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

    it('shows all four Likert labels and two empty slots', () => {
        const displayed = new MBTIQuestioner().displayQuestionAndAnswers(0);

        expect(displayed.slice(1)).toEqual([
            'Mostly Disagree', 'Slightly Disagree', 'Slightly Agree', 'Mostly Agree', '', '',
        ]);
    });

    it('scores the four options on a symmetric scale', () => {
        // The first question of every sitting is Extraversion, whose sign is
        // positive, so the score is the raw weight.
        const scoreFor = (guess: number) => {
            const questioner = new MBTIQuestioner();
            questioner.displayQuestionAndAnswers(0);
            questioner.answer(guess);
            return questioner.getMBTIScores().EI;
        };

        expect([0, 1, 2, 3].map(scoreFor)).toEqual([-3, -1, 1, 3]);
    });

    it('raises partial credit with agreement, and calls the agreeing half correct', () => {
        const resultFor = (guess: number) => {
            const questioner = new MBTIQuestioner();
            questioner.displayQuestionAndAnswers(0);
            return questioner.answer(guess);
        };
        const results = [0, 1, 2, 3].map(resultFor);

        expect(results.map(r => r.partialCredit)).toEqual([0, 1 / 3, 2 / 3, 1]);
        expect(results.map(r => r.isCorrect)).toEqual([false, false, true, true]);
    });

    it('cancels every dimension to zero when the candidate agrees with everything', () => {
        const questioner = new MBTIQuestioner();
        playAnswering(questioner, 24, MBTI_MOSTLY_AGREE);

        // Both poles of each pair are asked equally, so uniform agreement is a
        // genuinely undecided profile — and the reason a uniform sitting cannot
        // show that the type letters read the sign.
        expect(questioner.getMBTIScores()).toEqual({ EI: 0, NS: 0, TF: 0, JP: 0 });
        expect(questioner.calculateMBTIType()).toBe('ENTJ');
    });

    it('gives ISFP when the candidate favours the other pole of every dimension', () => {
        const questioner = new MBTIQuestioner();
        mbtiSittingFavouringNegativePoles(questioner);

        expect(questioner.calculateMBTIType()).toBe('ISFP');
        expect(questioner.getMBTIScores()).toEqual({ EI: -18, NS: -18, TF: -18, JP: -18 });
    });

    it('splits a sitting evenly across the four dimensions and both poles', () => {
        const questioner = new MBTIQuestioner();
        const categories = categoriesOver(questioner, 24);

        expect(categories.map(mbtiDimensionPair).filter(pair => pair === 'E/I')).toHaveLength(6);
        expect(categories.filter(category => category.includes('Extraversion'))).toHaveLength(3);
        expect(categories.filter(category => category.includes('Introversion'))).toHaveLength(3);
    });

    it('never serves the same question twice', () => {
        const stems = mbtiStems(new MBTIQuestioner(), 24);

        expect(new Set(stems).size).toBe(24);
    });

    it('reports no category, no tags and a default mmr before the first question', () => {
        const questioner = new MBTIQuestioner();

        expect(questioner.getCurrentCategory()).toBe('');
        expect(questioner.getCurrentQuestionTags()).toEqual([]);
        expect(questioner.getCurrentQuestionMmr()).toBe(100);
        expect(questioner.displayCategory()).toBe('MBTI Question');
    });

    it('exposes the type and scores through the IQuestioner personality hooks', () => {
        const questioner = new MBTIQuestioner();
        playAnswering(questioner, 24, MBTI_MOSTLY_AGREE);

        expect(questioner.getPersonalityType()).toBe(questioner.calculateMBTIType());
        expect(questioner.getPersonalityScores()).toEqual(questioner.getMBTIScores());
    });

    it('never moves mmr, since a personality quiz has no right answer', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers(0);

        expect(questioner.onAnswerResult(5, 5)).toEqual({ resetCorrect: false, resetWrong: false });
    });
});
