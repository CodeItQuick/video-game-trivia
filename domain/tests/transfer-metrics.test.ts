import { describe, expect, it } from 'vitest';
import type { PlayerAnswer } from '../src/question-metrics';
import { possibleVersions, transferReport, type Measures } from '../src/transfer-metrics';
import { absent } from './fixtures/absent.json';
import { answer } from './support/answers';

const KEY = 'Run the failing case';
const ORDER = ['Add a log', KEY, 'Ship it', 'Ask the author'];

// Each version is the hash that textKey gives the words of the question.
const DEMO = { questionKey: '2+TGoCEsx7fr', questionText: 'The demo passes. What do you do next?' };
const REWORDED_DEMO = { ...DEMO, questionText: 'The demo works. What do you do next?' };
const SAME_SCENARIO = { questionKey: '9fh3NggIEkZk', questionText: 'The import fails at night. What do you do next?' };
const RELEASE = { questionKey: 'bXVTGKG3btGY', questionText: 'The release is today. What do you do next?' };
const RECIPE = { questionKey: '4kdmDUUgIW4O', questionText: 'Where do you split the recipe?' };

const MAPPING = [
    { questionKey: '2+TGoCEsx7fr', version: '2+TGoCEsx7fr', objectiveId: 'verify', scenarioId: 'verify.demo' },
    { questionKey: '2+TGoCEsx7fr', version: '/uffxOnlppxO', objectiveId: 'verify', scenarioId: 'verify.demo' },
    { questionKey: '9fh3NggIEkZk', version: '9fh3NggIEkZk', objectiveId: 'verify', scenarioId: 'verify.demo' },
    { questionKey: 'bXVTGKG3btGY', version: 'bXVTGKG3btGY', objectiveId: 'verify', scenarioId: 'verify.release' },
    { questionKey: '4kdmDUUgIW4O', version: '4kdmDUUgIW4O', objectiveId: 'split', scenarioId: 'split.recipe' },
];

const right = (answeredAt: string, fields: Partial<PlayerAnswer>): PlayerAnswer => ({
    ...answer({ answeredAt, correctAnswer: KEY, chosenAnswer: KEY, isCorrect: true, answerOrder: ORDER }), playerId: 'ann', ...fields,
});
const wrong = (answeredAt: string, fields: Partial<PlayerAnswer>): PlayerAnswer => right(answeredAt, { chosenAnswer: 'Ship it', isCorrect: false, ...fields });

const measuresOf = (...answers: PlayerAnswer[]): Measures => transferReport(MAPPING, { answers }).all;

const NOON = '2026-01-01T12:00:00.000Z';
const ONE_MINUTE_LATER = '2026-01-01T12:01:00.000Z';
const ONE_DAY_LATER = '2026-01-02T12:00:00.000Z';
const TWO_DAYS_LATER = '2026-01-03T12:00:00.000Z';

describe('possibleVersions', () => {
    it('holds the hash of the authored order, whatever the order on the screen', () => {
        const versions = possibleVersions(right(NOON, DEMO));
        expect(versions).toContain('2+TGoCEsx7fr');
    });

    it('is empty for a row that holds no order', () => {
        const versions = possibleVersions(right(NOON, { ...DEMO, answerOrder: undefined }));
        expect(versions).toEqual([]);
    });
});

describe('transferReport after a miss', () => {
    it('counts a right answer on a different scenario of the objective', () => {
        const { transferAfterMiss } = measuresOf(wrong(NOON, DEMO), right(ONE_MINUTE_LATER, RELEASE));
        expect(transferAfterMiss).toEqual({
            accuracy: { value: 1, sample: 1, isEnough: false },
            elapsed: { shortestMs: 60_000, medianMs: 60_000, longestMs: 60_000, sample: 1 },
            exclusions: { 'no-earlier-miss': 1 },
        });
    });

    it('counts a right answer on another question of the same scenario', () => {
        const { transferAfterMiss } = measuresOf(wrong(NOON, DEMO), right(ONE_MINUTE_LATER, SAME_SCENARIO));
        expect(transferAfterMiss.accuracy).toEqual({ value: 1, sample: 1, isEnough: false });
        expect(transferAfterMiss.exclusions).toEqual({ 'no-earlier-miss': 1 });
    });

    it('reads a history in any order', () => {
        const { transferAfterMiss } = measuresOf(right(ONE_MINUTE_LATER, RELEASE), wrong(NOON, DEMO));
        expect(transferAfterMiss.accuracy.sample).toBe(1);
    });

    it.each([
        { name: 'the same question', next: DEMO, exclusions: { 'no-earlier-miss': 1, repeat: 1 } },
        { name: 'the same key with other words', next: REWORDED_DEMO, exclusions: { 'no-earlier-miss': 1, 'cosmetic-duplicate': 1 } },
        { name: 'a different objective', next: RECIPE, exclusions: { 'no-earlier-miss': 2 } },
        { name: 'words that the mapping does not hold', next: { ...RELEASE, questionText: 'Old words?' }, exclusions: { 'no-earlier-miss': 1, 'incompatible-revision': 1 } },
        { name: 'a question with no mapping', next: { questionKey: 'other' }, exclusions: { 'no-earlier-miss': 1, unmapped: 1 } },
        { name: 'a row from before the history', next: { ...RELEASE, source: 'earlier' as const }, exclusions: { 'no-earlier-miss': 1, 'no-answer': 1 } },
    ])('does not count $name', ({ next, exclusions }) => {
        const { transferAfterMiss } = measuresOf(wrong(NOON, DEMO), right(ONE_MINUTE_LATER, next));
        expect(transferAfterMiss.accuracy.sample).toBe(0);
        expect(transferAfterMiss.exclusions).toEqual(exclusions);
    });

    it('takes no miss from another player', () => {
        const { transferAfterMiss } = measuresOf(wrong(NOON, DEMO), right(ONE_MINUTE_LATER, { ...RELEASE, playerId: 'bob' }));
        expect(transferAfterMiss.exclusions).toEqual({ 'no-earlier-miss': 2 });
    });

    it('takes no miss from an incompatible revision', () => {
        const { transferAfterMiss } = measuresOf(wrong(NOON, { ...DEMO, questionText: 'Old words?' }), right(ONE_MINUTE_LATER, RELEASE));
        expect(transferAfterMiss.exclusions).toEqual({ 'incompatible-revision': 1, 'no-earlier-miss': 1 });
    });
});

describe('transferReport on first attempts and repeats', () => {
    it('keeps them apart', () => {
        const { firstAttempts, sameQuestionRepeats } = measuresOf(wrong(NOON, DEMO), right(ONE_MINUTE_LATER, DEMO));

        expect(firstAttempts.accuracy).toEqual({ value: 0, sample: 1, isEnough: false });
        expect(firstAttempts.exclusions).toEqual({ repeat: 1 });
        expect(sameQuestionRepeats.accuracy).toEqual({ value: 1, sample: 1, isEnough: false });
        expect(sameQuestionRepeats.elapsed.medianMs).toBe(60_000);
        expect(sameQuestionRepeats.exclusions).toEqual({ 'not-a-repeat': 1 });
    });

    it('takes the time of a repeat from the last of the earlier answers', () => {
        const { sameQuestionRepeats } = measuresOf(right(NOON, DEMO), right(ONE_MINUTE_LATER, DEMO), right(ONE_DAY_LATER, DEMO));

        // One minute after the first answer, and then one day less one minute after the second.
        expect(sameQuestionRepeats.elapsed).toEqual({ shortestMs: 60_000, medianMs: 60_000, longestMs: 86_340_000, sample: 2 });
    });

    it('counts no first attempt on a question from before the history', () => {
        const earlier = wrong(NOON, { ...DEMO, source: 'earlier', chosenAnswer: absent, answerOrder: undefined, questionText: '' });
        const { firstAttempts } = measuresOf(earlier, right(ONE_MINUTE_LATER, DEMO));
        expect(firstAttempts.exclusions).toEqual({ 'no-answer': 1, repeat: 1 });
    });

    it('knows the version of a row with no order when its key is the mapped hash', () => {
        const { firstAttempts } = measuresOf(right(NOON, { ...RELEASE, answerOrder: undefined }));
        expect(firstAttempts.accuracy.sample).toBe(1);
    });

    it('does not guess the version of a row with no order and an authored key', () => {
        const mapping = [{ ...MAPPING[1] }];
        const { all } = transferReport(mapping, { answers: [right(NOON, { ...REWORDED_DEMO, answerOrder: undefined })] });
        expect(all.firstAttempts.exclusions).toEqual({ 'version-unknown': 1 });
    });
});

describe('transferReport on delayed answers', () => {
    it.each([
        { name: 'one day', answeredAt: '2026-01-02T12:00:00.000Z', sample: 1 },
        { name: 'one millisecond less', answeredAt: '2026-01-02T11:59:59.999Z', sample: 0 },
    ])('starts at one day: $name', ({ answeredAt, sample }) => {
        const { delayedOnNewQuestion } = measuresOf(right(NOON, DEMO), right(answeredAt, RELEASE));
        expect(delayedOnNewQuestion.accuracy.sample).toBe(sample);
    });

    it('keeps a new question apart from the same question', () => {
        const { delayedOnNewQuestion, delayedOnSameQuestion } = measuresOf(right(NOON, DEMO), wrong(ONE_DAY_LATER, RELEASE), right(TWO_DAYS_LATER, DEMO));

        expect(delayedOnNewQuestion.accuracy).toEqual({ value: 0, sample: 1, isEnough: false });
        expect(delayedOnNewQuestion.exclusions).toEqual({ 'no-earlier-answer': 1, repeat: 1 });
        expect(delayedOnSameQuestion.accuracy).toEqual({ value: 1, sample: 1, isEnough: false });
        expect(delayedOnSameQuestion.elapsed.medianMs).toBe(86_400_000);
    });
});

describe('transferReport on each question', () => {
    it('gives the time, the confusion, the abandonment and the wrong answers', () => {
        const displays = [
            { playerId: 'ann', sessionId: 'sitting-1', questionKey: '4kdmDUUgIW4O' },
            { playerId: 'bob', sessionId: 'sitting-2', questionKey: '4kdmDUUgIW4O' },
        ];
        const reports = [{ questionKey: '4kdmDUUgIW4O', reason: 'question-wording' }, { questionKey: '4kdmDUUgIW4O', reason: 'clear' }];

        const { questions } = transferReport(MAPPING.slice(4), { answers: [wrong(NOON, { ...RECIPE, activeMs: 4000 })], displays, reports });

        expect(questions).toEqual([{
            questionKey: '4kdmDUUgIW4O',
            objectiveId: 'split',
            scenarioId: 'split.recipe',
            answers: 1,
            medianActiveMs: { value: 4000, sample: 1, isEnough: false },
            confusionPer100: { value: 50, sample: 2, isEnough: false },
            abandonRate: { value: 0.5, sample: 2, isEnough: false },
            distractors: [
                { answer: 'Add a log', share: 0, sample: 1, isRare: false },
                { answer: 'Ship it', share: 1, sample: 1, isRare: false },
                { answer: 'Ask the author', share: 0, sample: 1, isRare: false },
            ],
        }]);
    });

    // Ann is the first player of the history, so her answers come first when the report groups the players.
    it('gives the wrong answers of the newest wording, whatever the player', () => {
        const mapping = [
            { ...MAPPING[4], version: 'xsPUfn9aE1bU' },
            { ...MAPPING[4], version: 'ubvL6DG2CH4q' },
        ];
        const oldWording = wrong(ONE_MINUTE_LATER, { ...RECIPE, playerId: 'bob' });
        const newWording = wrong(ONE_DAY_LATER, { ...RECIPE, chosenAnswer: 'Ship it now', answerOrder: ['Ship it now', KEY, 'Add a log', 'Ask the author'] });

        const { questions } = transferReport(mapping, { answers: [right(NOON, RECIPE), oldWording, newWording] });

        expect(questions[0]?.answers).toBe(3);
        expect(questions[0]?.distractors?.map(distractor => distractor.answer)).toEqual(['Ship it now', 'Add a log', 'Ask the author']);
    });

    it('gives no value to a question that nobody answered', () => {
        const { questions } = transferReport(MAPPING.slice(4), { answers: [], displays: [], reports: [] });
        expect(questions[0]).toMatchObject({
            answers: 0,
            medianActiveMs: { value: undefined, sample: 0 },
            confusionPer100: { value: undefined, sample: 0 },
            abandonRate: { value: undefined, sample: 0 },
            distractors: undefined,
        });
    });

    it('says that a measure is unavailable when nobody recorded its data', () => {
        const report = transferReport(MAPPING.slice(4), { answers: [right(NOON, RECIPE)] });
        expect(report.questions[0]).toMatchObject({ confusionPer100: 'unavailable', abandonRate: 'unavailable' });
        expect(report.voluntaryReplay).toBe('unavailable');
    });
});

describe('transferReport on the mapping', () => {
    it('reports each objective alone', () => {
        const { objectives } = transferReport(MAPPING, { answers: [wrong(NOON, DEMO), right(NOON, RECIPE)] });
        const samples = objectives.map(({ objectiveId, firstAttempts }) => [objectiveId, firstAttempts.accuracy.value]);
        expect(samples).toEqual([['verify', 0], ['split', 1]]);
    });

    it('refuses a question with two objectives', () => {
        const mapping = [MAPPING[0], { ...MAPPING[1], objectiveId: 'split' }];
        expect(() => transferReport(mapping, { answers: [] })).toThrow('two objectives or two scenarios to the question 2+TGoCEsx7fr');
    });

    it('refuses a question with two scenarios', () => {
        const mapping = [MAPPING[0], { ...MAPPING[1], scenarioId: 'verify.release' }];
        expect(() => transferReport(mapping, { answers: [] })).toThrow('two scenarios to the question 2+TGoCEsx7fr');
    });
});
