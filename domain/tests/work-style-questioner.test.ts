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
        expect(new Set(stems).size).toBe(99);
    });

    it('orders only questions that exist in the bank', () => {
        const ordered = interleaveByFactor(workStyleBank);

        const orderedStems = new Set(ordered.map(q => q.question));
        const bankStems = new Set(workStyleBank.map(q => q.question));

        expect(sortedCopy(orderedStems, byCodeUnit)).toEqual(sortedCopy(bankStems, byCodeUnit));
    });

    it('returns a permutation of the bank, not just the same set', () => {
        // Set equality above would hold even if a question were dropped and
        // another duplicated, or if a slot came back undefined. The multiset is
        // what a shuffle actually promises.
        const ordered = interleaveByFactor(workStyleBank);

        expect(ordered).not.toContain(undefined);
        const orderedStems = ordered.map(q => q.question);
        const bankStems = workStyleBank.map(q => q.question);
        expect(sortedCopy(orderedStems, byCodeUnit)).toEqual(sortedCopy(bankStems, byCodeUnit));
    });

    it('leaves the bank untouched', () => {
        const stemsBefore = workStyleBank.map(q => q.question);
        const before = stemsBefore.join('|');
        interleaveByFactor(workStyleBank);
        const stemsAfter = workStyleBank.map(q => q.question);
        expect(stemsAfter.join('|')).toBe(before);
    });

    it('puts all nine factors in each window of nine', () => {
        const ordered = interleaveByFactor(workStyleBank);
        const allNinePerWindow = Array.from({ length: WINDOWS }, () => FACTORS);

        expect(factorsPerWindow(ordered)).toEqual(allNinePerWindow);
    });

    it('never places two questions of the same factor back to back', () => {
        // Fifty orderings: the round boundary is the only place a collision can
        // occur, and the factor order is reshuffled each round.
        expect(adjacentRepeatsAcross(50)).toEqual([]);
    });

    it('varies the order across calls', () => {
        expect(distinctOrderings(20)).toBeGreaterThan(1);
    });
});

describe('WorkStyleQuestioner', () => {
    afterEach(() => vi.restoreAllMocks());

    it('needs 99 questions to complete a sitting', () => {
        expect(new WorkStyleQuestioner().totalQuestionsNeeded).toBe(99);
    });

    it('offers five Likert choices', () => {
        const questioner = new WorkStyleQuestioner();
        expect(questioner.getAnswerCount()).toBe(5);

        const displayed = questioner.displayQuestionAndAnswers();
        expect(displayed).toHaveLength(7);
        expect(displayed[6]).toBe('');
    });

    it('shows all five scale labels, in order', () => {
        // The middle three were unasserted, so nothing checked that the scale
        // reads Disagree, Neutral, Agree between its endpoints.
        const displayed = new WorkStyleQuestioner().displayQuestionAndAnswers();

        expect(displayed.slice(1, 6)).toEqual([
            'Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree',
        ]);
    });

    it('goes completely blank once the sitting is exhausted', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, neutral);

        // Every slot, not just the question: the UI renders the whole tuple.
        expect(questioner.displayQuestionAndAnswers()).toEqual(['', '', '', '', '', '', '']);
    });

    it('reports no category and no tags before the first question', () => {
        const questioner = new WorkStyleQuestioner();

        expect(questioner.getCurrentCategory()).toBe('');
        expect(questioner.getCurrentQuestionTags()).toEqual([]);
        expect(questioner.displayCategory()).toBe('Work Style');
    });

    it('serves 99 distinct questions then runs dry', () => {
        const questioner = new WorkStyleQuestioner();
        const shown = playSitting(questioner, neutral);

        expect(new Set(shown).size).toBe(99);
        expect(questioner.displayQuestionAndAnswers()[0]).toBe('');
    });

    it('shows a question every time until the sitting is complete', () => {
        const shown = playSitting(new WorkStyleQuestioner(), favourTheFactor);

        expect(shown).not.toContain('');
    });

    it('keeps the question order fixed across the sitting', () => {
        const questioner = new WorkStyleQuestioner();
        const first = questioner.displayQuestionAndAnswers()[0];
        const second = questioner.displayQuestionAndAnswers()[0];

        expect(first).not.toBe(second);
        expect(questioner.getDrawnQuestionTexts()).toHaveLength(99);
        expect(questioner.getDrawnQuestionTexts()[0]).toBe(first);
        expect(questioner.getDrawnQuestionTexts()[1]).toBe(second);
    });

    it('awards no MMR and never marks an answer correct', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();

        const result = questioner.answer(4);
        expect(result.isCorrect).toBe(false);
        expect(result.partialCredit).toBe(1);
        expect(questioner.getCurrentQuestionMmr()).toBe(0);
    });

    it('never returns zero partial credit, so every answer advances the game', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();
        // The lowest option weighs 1 of 5: answer() in src/questioners/work-style-questioner.ts.
        expect(questioner.answer(0).partialCredit).toBeCloseTo(0.2, 10);
    });

    it('orders exactly five answer indices, 0 through 4', () => {
        const questioner = new WorkStyleQuestioner();

        expect(questioner.getCurrentAnswerOrdering()).toEqual([0, 1, 2, 3, 4]);
    });

    it('clamps a guess beyond the five-point scale instead of over-scoring', () => {
        // Upstream validation allows indices up to 5 for six-answer quizzes;
        // a weight of 6 would push a factor past its 55-point maximum.
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, aboveTheScale);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(100));
    });

    it('clamps a negative guess instead of under-scoring', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, belowTheScale);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(0));
    });

    it('scores every factor at 100 when all answers favour the factor', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, favourTheFactor);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(100));
    });

    it('scores every factor at 0 when all answers oppose the factor', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, opposeTheFactor);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(0));
    });

    it('scores a neutral sitting at 50 on every factor', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, neutral);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(50));
    });

    it('reports all nine factors in the profile', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, neutral);

        const scores = questioner.getPersonalityScores() as Record<string, number>;
        const scoredFactors = Object.keys(scores);
        expect(sortedCopy(scoredFactors, byCodeUnit)).toEqual(sortedCopy(WORK_STYLE_FACTORS, byCodeUnit));
    });

    it('names the strongest factor as the personality type', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, favourPatienceOnly);

        expect(questioner.getPersonalityType()).toBe('Patience'); // work-style-question.ts:32
    });

    it('reports the current factor label as the statistics category', () => {
        // Math.random() at 0 puts communication first in the shuffled factor
        // order. Its label is in work-style-question.ts:33.
        vi.spyOn(Math, 'random').mockReturnValue(0);
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();

        expect(questioner.getCurrentFactor()).toBe('communication');
        expect(questioner.getCurrentCategory()).toBe('Good Communication Skills');
        expect(questioner.displayCategory()).toContain('Work Style');
        expect(questioner.getCurrentQuestionTags()).toEqual(['communication']);
    });

    it('asks the same questions every sitting, in a different order', () => {
        const first = new WorkStyleQuestioner().getDrawnQuestionTexts();
        const second = new WorkStyleQuestioner().getDrawnQuestionTexts();

        expect(first.join('|')).not.toBe(second.join('|'));
        expect(sortedCopy(first, byCodeUnit)).toEqual(sortedCopy(second, byCodeUnit));
    });
});
