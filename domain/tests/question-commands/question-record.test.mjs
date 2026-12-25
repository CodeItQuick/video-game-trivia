import { describe, expect, it } from 'vitest';
import { recordOf } from '../../scripts/question-ranking/record.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const short = { setup: 'You wait here now.', question: 'Which one?', a: 'one', b: 'two', c: 'the third one', e: 'four' };
const long = { ...short, setup: 'word '.repeat(61) };
const technical = { needsSoftwareKnowledge: true, reasoning: 'apply', requiredKnowledge: ['Test isolation'] };
const judged = { difficulty: 'Intermediate', readingEffort: 'low', developerFindsAnswer: true, outsiderFindsAnswer: false, removableSentences: [], unclearPhrases: [] };
const row = { defensibleCount: 1, seriousCategories: [], assumedKnowledge: ['A test can leave data behind.'], contextFailures: [], judged };

// `mid.ts` is the Intermediate tier.
const record = (raw, result) => recordOf(placed('area-questions/mid.ts', [raw])[0], result);
const judging = given => ({ ...row, judged: { ...judged, ...given } });
const withIntent = (intent, raw = short) => ({ ...raw, intent });

describe('recordOf', () => {
    it('measures the words, and gives undefined for each value that nobody stated or judged', () => {
        expect(record(short)).toEqual({
            measured: { setupWords: 4, totalWords: 12, meanAnswerWords: 1.5, readingGrade: -2.7, limitsPassed: [] },
            stated: { difficulty: 'Intermediate' },
            judged: {},
            effort: { isHigh: false, reasons: [] },
            depth: { level: 'unknown', reasons: [] },
        });
    });

    it('keeps the judgments of the reviewer apart, with an empty list when the reviewer found nothing', () => {
        expect(record(short, row).judged).toEqual({
            defensibleAnswers: 1, distractorsArePlausible: true, difficulty: 'Intermediate', readingEffort: 'low', developerFindsAnswer: true, outsiderFindsAnswer: false,
            assumedKnowledge: ['A test can leave data behind.'], answerLeaks: [], unnecessaryContext: [],
        });
    });

    it('names the leaks, the weak wrong answers and the sentences to remove', () => {
        const leaks = { reason: 'answer-given-away', text: 'leaked-key: the setup says it' };
        const found = { ...row, seriousCategories: ['distractor-quality'], contextFailures: [leaks, { reason: 'second-answer', text: 'B' }], judged: { ...judged, removableSentences: [{ quote: 'You wait.', reason: 'No use' }] } };

        expect(record(short, found).judged).toMatchObject({ distractorsArePlausible: false, answerLeaks: ['leaked-key: the setup says it'], unnecessaryContext: ['You wait.'] });
    });

    it('does not say that a review of an older brief found no leak', () => {
        const { answerLeaks, unnecessaryContext, defensibleAnswers } = record(short, { ...row, judged: undefined }).judged;

        expect({ answerLeaks, unnecessaryContext, defensibleAnswers }).toEqual({ answerLeaks: undefined, unnecessaryContext: undefined, defensibleAnswers: 1 });
    });

    it('calls the reading effort high past a word limit, and for a judgment of the reviewer', () => {
        expect(record(long).effort).toEqual({ isHigh: true, reasons: ['69 words, and past the word limit of: setup'] });
        expect(record(short, judging({ readingEffort: 'high' })).effort).toEqual({ isHigh: true, reasons: ['the reviewer judged the reading effort high'] });
    });

    it.each([
        ['low', 'an intent with no software knowledge', { ...technical, needsSoftwareKnowledge: false }, undefined],
        ['low', 'an intent with recall', { ...technical, reasoning: 'recall' }, undefined],
        ['low', 'an answer that an outsider finds', technical, judging({ outsiderFindsAnswer: true })],
        ['low', 'a difficulty below the tier, also with an exception', { ...technical, reasoning: 'recall', depthException: 'It is introductory.' }, judging({ difficulty: 'Beginner' })],
        ['enough', 'recall with a written exception', { ...technical, reasoning: 'recall', depthException: 'It is introductory.' }, undefined],
        ['enough', 'a difficulty above the tier', undefined, judging({ difficulty: 'Advanced' })],
        ['enough', 'an intent that applies software knowledge', technical, undefined],
        ['unknown', 'an intent that states one of the two fields', { needsSoftwareKnowledge: true }, undefined],
    ])('gives the depth %s to %s', (level, _, intent, result) => {
        expect(record(withIntent(intent), result).depth.level).toBe(level);
    });
});
