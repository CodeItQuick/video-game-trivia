import { describe, it, expect, afterEach, vi } from 'vitest';
import { interleaveByFactor, WorkStyleQuestioner } from '../src/questioners/work-style-questioner.js';
import { workStyleBank } from '../src/work-style-questions/index.js';
import { WORK_STYLE_FACTORS } from '../src/work-style-questions/work-style-question.js';
import { factorsPerWindow, adjacentRepeatsAcross, distinctOrderings } from "./support/interleaving.js";
import {
    everyFactorAt, playSitting, favourTheFactor, opposeTheFactor, neutral,
    aboveTheScale, belowTheScale, favourPatienceOnly,
} from "./support/sittings.js";
import { byCodeUnit, sortedCopy } from './support/sorting.js';

const SITTING = 99;
const FACTORS = 9;
const WINDOWS = SITTING / FACTORS;


describe('interleaveByFactor', () => {
    it('preserves all 99 bank questions', () => {
        const ordered = interleaveByFactor(workStyleBank);
        expect(ordered).toHaveLength(99);
        const stems = ordered.map(q => q.question);
        const distinctStems = new Set(stems).size;
        expect(distinctStems).toBe(99);
    });

    it('orders only questions that exist in the bank', () => {
        const ordered = interleaveByFactor(workStyleBank);

        const orderedQuestions = ordered.map(q => q.question);
        const orderedStems = new Set(orderedQuestions);
        const bankQuestions = workStyleBank.map(q => q.question);
        const bankStems = new Set(bankQuestions);

        const sortedOrdered = sortedCopy(orderedStems, byCodeUnit);
        const sortedBank = sortedCopy(bankStems, byCodeUnit);
        expect(sortedOrdered).toEqual(sortedBank);
    });

    it('returns a permutation of the bank, not just the same set', () => {
        // Set equality above would hold even if a question were dropped and
        // another duplicated, or if a slot came back undefined. The multiset is
        // what a shuffle actually promises.
        const ordered = interleaveByFactor(workStyleBank);

        expect(ordered).not.toContain(undefined);
        const orderedStems = ordered.map(q => q.question);
        const bankStems = workStyleBank.map(q => q.question);
        const sortedOrdered = sortedCopy(orderedStems, byCodeUnit);
        const sortedBank = sortedCopy(bankStems, byCodeUnit);
        expect(sortedOrdered).toEqual(sortedBank);
    });

    it('leaves the bank untouched', () => {
        const stemsBefore = workStyleBank.map(q => q.question);
        const before = stemsBefore.join('|');
        interleaveByFactor(workStyleBank);
        const stemsAfter = workStyleBank.map(q => q.question);
        const after = stemsAfter.join('|');
        expect(after).toBe(before);
    });

    it('puts all nine factors in each window of nine', () => {
        const ordered = interleaveByFactor(workStyleBank);
        const allNinePerWindow = Array.from({ length: WINDOWS }, () => FACTORS);

        const windowFactorCounts = factorsPerWindow(ordered);
        expect(windowFactorCounts).toEqual(allNinePerWindow);
    });

    it('never places two questions of the same factor back to back', () => {
        // Fifty orderings: the round boundary is the only place a collision can
        // occur, and the factor order is reshuffled each round.
        const adjacentRepeats = adjacentRepeatsAcross(50);
        expect(adjacentRepeats).toEqual([]);
    });

    it('varies the order across calls', () => {
        const orderings = distinctOrderings(20);
        expect(orderings).toBeGreaterThan(1);
    });
});

describe('WorkStyleQuestioner', () => {
    afterEach(() => vi.restoreAllMocks());

    it('needs 99 questions to complete a sitting', () => {
        const questioner = new WorkStyleQuestioner();
        const needed = questioner.totalQuestionsNeeded;
        expect(needed).toBe(99);
    });

    it('offers five Likert choices', () => {
        const questioner = new WorkStyleQuestioner();
        const answerCount = questioner.getAnswerCount();
        expect(answerCount).toBe(5);

        const displayed = questioner.displayQuestionAndAnswers();
        expect(displayed).toHaveLength(7);
        expect(displayed[6]).toBe('');
    });

    it('shows all five scale labels, in order', () => {
        // The middle three were unasserted, so nothing checked that the scale
        // reads Disagree, Neutral, Agree between its endpoints.
        const questioner = new WorkStyleQuestioner();
        const displayed = questioner.displayQuestionAndAnswers();

        const labels = displayed.slice(1, 6);
        expect(labels).toEqual([
            'Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree',
        ]);
    });

    it('goes completely blank once the sitting is exhausted', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, neutral);

        // Every slot, not just the question: the UI renders the whole tuple.
        const blank = questioner.displayQuestionAndAnswers();
        expect(blank).toEqual(['', '', '', '', '', '', '']);
    });

    it('reports no category and no tags before the first question', () => {
        const questioner = new WorkStyleQuestioner();

        const category = questioner.getCurrentCategory();
        expect(category).toBe('');
        const tags = questioner.getCurrentQuestionTags();
        expect(tags).toEqual([]);
        const displayedCategory = questioner.displayCategory();
        expect(displayedCategory).toBe('Work Style');
    });

    it('serves 99 distinct questions then runs dry', () => {
        const questioner = new WorkStyleQuestioner();
        const shown = playSitting(questioner, neutral);

        const distinctShown = new Set(shown).size;
        expect(distinctShown).toBe(99);
        const afterSitting = questioner.displayQuestionAndAnswers()[0];
        expect(afterSitting).toBe('');
    });

    it('shows a question every time until the sitting is complete', () => {
        const questioner = new WorkStyleQuestioner();
        const shown = playSitting(questioner, favourTheFactor);

        expect(shown).not.toContain('');
    });

    it('keeps the question order fixed across the sitting', () => {
        const questioner = new WorkStyleQuestioner();
        const first = questioner.displayQuestionAndAnswers()[0];
        const second = questioner.displayQuestionAndAnswers()[0];

        expect(first).not.toBe(second);
        const drawn = questioner.getDrawnQuestionTexts();
        expect(drawn).toHaveLength(99);
        const firstDrawn = drawn[0];
        expect(firstDrawn).toBe(first);
        const secondDrawn = drawn[1];
        expect(secondDrawn).toBe(second);
    });

    it('awards no MMR and never marks an answer correct', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();

        const result = questioner.answer(4);
        expect(result.isCorrect).toBe(false);
        expect(result.partialCredit).toBe(1);
        const mmr = questioner.getCurrentQuestionMmr();
        expect(mmr).toBe(0);
    });

    it('never returns zero partial credit, so every answer advances the game', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();
        // The lowest option weighs 1 of 5: answer() in src/questioners/work-style-questioner.ts.
        const lowestCredit = questioner.answer(0).partialCredit;
        expect(lowestCredit).toBeCloseTo(0.2, 10);
    });

    it('orders exactly five answer indices, 0 through 4', () => {
        const questioner = new WorkStyleQuestioner();

        const ordering = questioner.getCurrentAnswerOrdering();
        expect(ordering).toEqual([0, 1, 2, 3, 4]);
    });

    it('clamps a guess beyond the five-point scale instead of over-scoring', () => {
        // Upstream validation allows indices up to 5 for six-answer quizzes;
        // a weight of 6 would push a factor past its 55-point maximum.
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, aboveTheScale);

        const scores = questioner.getPersonalityScores();
        const expected = everyFactorAt(100);
        expect(scores).toEqual(expected);
    });

    it('clamps a negative guess instead of under-scoring', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, belowTheScale);

        const scores = questioner.getPersonalityScores();
        const expected = everyFactorAt(0);
        expect(scores).toEqual(expected);
    });

    it('scores every factor at 100 when all answers favour the factor', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, favourTheFactor);

        const scores = questioner.getPersonalityScores();
        const expected = everyFactorAt(100);
        expect(scores).toEqual(expected);
    });

    it('scores every factor at 0 when all answers oppose the factor', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, opposeTheFactor);

        const scores = questioner.getPersonalityScores();
        const expected = everyFactorAt(0);
        expect(scores).toEqual(expected);
    });

    it('scores a neutral sitting at 50 on every factor', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, neutral);

        const scores = questioner.getPersonalityScores();
        const expected = everyFactorAt(50);
        expect(scores).toEqual(expected);
    });

    it('reports all nine factors in the profile', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, neutral);

        const scores = questioner.getPersonalityScores() as Record<string, number>;
        const scoredFactors = Object.keys(scores);
        const sortedScored = sortedCopy(scoredFactors, byCodeUnit);
        const sortedFactors = sortedCopy(WORK_STYLE_FACTORS, byCodeUnit);
        expect(sortedScored).toEqual(sortedFactors);
    });

    it('names the strongest factor as the personality type', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, favourPatienceOnly);

        const personalityType = questioner.getPersonalityType();
        expect(personalityType).toBe('Patience'); // work-style-question.ts:32
    });

    it('reports the current factor label as the statistics category', () => {
        // Math.random() at 0 puts communication first in the shuffled factor
        // order. Its label is in work-style-question.ts:33.
        const random = vi.spyOn(Math, 'random');
        random.mockReturnValue(0);
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();

        const factor = questioner.getCurrentFactor();
        expect(factor).toBe('communication');
        const category = questioner.getCurrentCategory();
        expect(category).toBe('Good Communication Skills');
        const displayedCategory = questioner.displayCategory();
        expect(displayedCategory).toContain('Work Style');
        const tags = questioner.getCurrentQuestionTags();
        expect(tags).toEqual(['communication']);
    });

    it('asks the same questions every sitting, in a different order', () => {
        const firstSitting = new WorkStyleQuestioner();
        const first = firstSitting.getDrawnQuestionTexts();
        const secondSitting = new WorkStyleQuestioner();
        const second = secondSitting.getDrawnQuestionTexts();

        const firstOrder = first.join('|');
        const secondOrder = second.join('|');
        expect(firstOrder).not.toBe(secondOrder);
        const sortedFirst = sortedCopy(first, byCodeUnit);
        const sortedSecond = sortedCopy(second, byCodeUnit);
        expect(sortedFirst).toEqual(sortedSecond);
    });
});
