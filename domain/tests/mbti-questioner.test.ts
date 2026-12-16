import {describe, expect, it} from 'vitest';
import {MBTIQuestioner} from '../src/questioners/mbti-questioner.js';
import {categoriesOver, mbtiDimensionPair, playAnswering, MBTI_MOSTLY_AGREE, mbtiSittingFavouringNegativePoles, mbtiStems} from './support/sittings.js';

/**
The Extraversion score of a first answer. The first question of every sitting
is Extraversion, whose sign is positive, so the score is the raw weight.
*/
const mbtiScoreFor = (guess: number) => {
    const questioner = new MBTIQuestioner();
    questioner.displayQuestionAndAnswers();
    questioner.answer(guess);
    const scores = questioner.getMBTIScores();
    return scores.EI;
};

/**
The result of a first answer.
*/
const mbtiResultFor = (guess: number) => {
    const questioner = new MBTIQuestioner();
    questioner.displayQuestionAndAnswers();
    const result = questioner.answer(guess);
    return result;
};

describe('MBTI Questioner', () => {
    it('should rotate through dimension pairs (E/I, S/N, T/F, J/P)', () => {
        const questioner = new MBTIQuestioner();
        const categories = categoriesOver(questioner, 8);
        const firstFourCategories = categories.slice(0, 4);
        const firstFour = firstFourCategories.map(category => mbtiDimensionPair(category));

        const distinctPairCount = new Set(firstFour).size;

        // The first four questions cover all four pairs before any repeats.
        expect(distinctPairCount).toBe(4);
        expect(firstFour).not.toContain('unknown');
    });

    it('should return valid question format', () => {
        const questioner = new MBTIQuestioner();
        const question = questioner.displayQuestionAndAnswers();

        // The old version guarded the per-entry check with `question &&`, so a
        // missing question skipped it and the test still passed.
        expect(question).toHaveLength(7); // question + 6 answers
        expect(question).not.toContain(undefined);
    });

    it('should handle answer scoring correctly on Likert scale', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers();
        const answer0 = questioner.answer(0);
        expect(answer0.isCorrect).toBe(false);
        expect(answer0.partialCredit).toBe(0);
        questioner.displayQuestionAndAnswers();
        const answer1 = questioner.answer(1);
        expect(answer1.isCorrect).toBe(false);
        expect(answer1.partialCredit).toBeCloseTo(0.333, 2);
        questioner.displayQuestionAndAnswers();
        const answer2 = questioner.answer(2);
        expect(answer2.isCorrect).toBe(true);
        expect(answer2.partialCredit).toBeCloseTo(0.666, 2);
        questioner.displayQuestionAndAnswers();
        const answer3 = questioner.answer(3);
        expect(answer3.isCorrect).toBe(true);
        expect(answer3.partialCredit).toBe(1);
    });

    it('should track MBTI dimension scores', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers();
        questioner.answer(3);
        // The first question is Extraversion (sign +1), and Mostly Agree weighs 3:
        // mbti-questioner.ts selectNextCategory and answerScores.
        const scores = questioner.getMBTIScores();
        expect(scores).toEqual({ EI: 3, NS: 0, TF: 0, JP: 0 });
    });

    it('should calculate MBTI personality type from scores', () => {
        const questioner = new MBTIQuestioner();
        playAnswering(questioner, 24, 2);

        // Slightly Agree with both poles of every pair cancels to zero, and a zero
        // score reads as the positive pole: mbti-questioner.ts calculateMBTIType.
        const type = questioner.calculateMBTIType();
        expect(type).toBe('ENTJ');
    });

    it('should provide category information', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers();
        // Every sitting opens on Extraversion: mbti-questioner.ts selectNextCategory.
        const displayedCategory = questioner.displayCategory();
        expect(displayedCategory).toBe('MBTI: Extraversion');
    });

    it('should track current question details', () => {
        const questioner = new MBTIQuestioner();
        const [stem] = questioner.displayQuestionAndAnswers();
        const currentQuestion = questioner.getCurrentQuestion();
        const currentMessage = currentQuestion?.message();
        const currentMmr = questioner.getCurrentQuestionMmr();
        const currentTags = questioner.getCurrentQuestionTags();
        expect(currentMessage).toBe(stem);
        expect(currentMmr).toBe(100);
        // The first question comes from the Extraversion pool, keyed by its tag.
        expect(currentTags).toContain('extraversion');
    });

    it('should provide answer ordering', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers();
        const answerOrdering = questioner.getCurrentAnswerOrdering();
        expect(answerOrdering).toEqual([0, 1, 2, 3, 4, 5]);
    });

    it('shows all four Likert labels and two empty slots', () => {
        const questioner = new MBTIQuestioner();
        const displayed = questioner.displayQuestionAndAnswers();
        const answerLabels = displayed.slice(1);

        expect(answerLabels).toEqual([
            'Mostly Disagree', 'Slightly Disagree', 'Slightly Agree', 'Mostly Agree', '', '',
        ]);
    });

    it('scores the four options on a symmetric scale', () => {
        const guesses = [0, 1, 2, 3];
        const scores = guesses.map(guess => mbtiScoreFor(guess));

        expect(scores).toEqual([-3, -1, 1, 3]);
    });

    it('raises partial credit with agreement, and calls the agreeing half correct', () => {
        const guesses = [0, 1, 2, 3];
        const results = guesses.map(guess => mbtiResultFor(guess));

        const partialCredits = results.map(r => r.partialCredit);
        const correctness = results.map(r => r.isCorrect);

        expect(partialCredits).toEqual([0, 0.3333333333333333, 0.6666666666666666, 1]);
        expect(correctness).toEqual([false, false, true, true]);
    });

    it('cancels every dimension to zero when the candidate agrees with everything', () => {
        const questioner = new MBTIQuestioner();
        playAnswering(questioner, 24, MBTI_MOSTLY_AGREE);

        // Both poles of each pair are asked equally, so uniform agreement is a
        // genuinely undecided profile — and the reason a uniform sitting cannot
        // show that the type letters read the sign.
        const scores = questioner.getMBTIScores();
        const type = questioner.calculateMBTIType();
        expect(scores).toEqual({ EI: 0, NS: 0, TF: 0, JP: 0 });
        expect(type).toBe('ENTJ');
    });

    it('gives ISFP when the candidate favours the other pole of every dimension', () => {
        const questioner = new MBTIQuestioner();
        mbtiSittingFavouringNegativePoles(questioner);

        const type = questioner.calculateMBTIType();
        const scores = questioner.getMBTIScores();
        expect(type).toBe('ISFP');
        expect(scores).toEqual({ EI: -18, NS: -18, TF: -18, JP: -18 });
    });

    it('splits a sitting evenly across the four dimensions and both poles', () => {
        const questioner = new MBTIQuestioner();
        const categories = categoriesOver(questioner, 24);

        const pairs = categories.map(category => mbtiDimensionPair(category));
        const extraversionIntroversionPairs = pairs.filter(pair => pair === 'E/I');
        const extraversionCategories = categories.filter(category => {
            const isExtraversion = category.includes('Extraversion');
            return isExtraversion;
        });
        const introversionCategories = categories.filter(category => {
            const isIntroversion = category.includes('Introversion');
            return isIntroversion;
        });

        expect(extraversionIntroversionPairs).toHaveLength(6);
        expect(extraversionCategories).toHaveLength(3);
        expect(introversionCategories).toHaveLength(3);
    });

    it('never serves the same question twice', () => {
        const questioner = new MBTIQuestioner();
        const stems = mbtiStems(questioner, 24);
        const distinctStemCount = new Set(stems).size;

        expect(distinctStemCount).toBe(24);
    });

    it('reports no category, no tags and a default mmr before the first question', () => {
        const questioner = new MBTIQuestioner();

        const category = questioner.getCurrentCategory();
        const tags = questioner.getCurrentQuestionTags();
        const mmr = questioner.getCurrentQuestionMmr();
        const displayedCategory = questioner.displayCategory();

        expect(category).toBe('');
        expect(tags).toEqual([]);
        expect(mmr).toBe(100);
        expect(displayedCategory).toBe('MBTI Question');
    });

    it('exposes the type and scores through the IQuestioner personality hooks', () => {
        const questioner = new MBTIQuestioner();
        playAnswering(questioner, 24, MBTI_MOSTLY_AGREE);

        const personalityType = questioner.getPersonalityType();
        const mbtiType = questioner.calculateMBTIType();
        const personalityScores = questioner.getPersonalityScores();
        const mbtiScores = questioner.getMBTIScores();

        expect(personalityType).toBe(mbtiType);
        expect(personalityScores).toEqual(mbtiScores);
    });

    it('never moves mmr, since a personality quiz has no right answer', () => {
        const questioner = new MBTIQuestioner();
        questioner.displayQuestionAndAnswers();

        const resetFlags = questioner.onAnswerResult();

        expect(resetFlags).toEqual({ resetCorrect: false, resetWrong: false });
    });
});
