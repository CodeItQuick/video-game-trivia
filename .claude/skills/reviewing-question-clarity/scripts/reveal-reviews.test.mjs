import assert from 'node:assert/strict';
import { test } from 'node:test';
import { counts, reveal } from './reveal-reviews.mjs';

const BLIND = { bank: 'demo-questions', file: 'junior.ts', seed: '7' };
const KEY = {
    questions: [
        { position: 3, questionKey: 'first', slots: { A: 'e', B: 'b', C: 'a', D: 'c' }, correct: 'D', tags: ['Isolation', 'Order'] },
        { position: 4, questionKey: 'second', slots: { A: 'b', B: 'a', C: 'c', D: 'e' }, correct: 'C', tags: ['Coverage'] },
    ],
};
const finding = category => ({ category });
const REVIEWS = {
    3: { selectedAnswer: 'D', defensibleAnswers: ['D'], confidence: 0.9, verdict: 'keep', assumptions: [], otherReadings: [], wrongAnswerConditions: [], inferredObjective: 'Diagnose shared state.', answerableWithoutKnowledge: false, findings: [] },
    4: {
        selectedAnswer: 'A',
        defensibleAnswers: ['A', 'C'],
        confidence: 0.4,
        verdict: 'reword',
        assumptions: [{ text: 'The API is new.', kind: 'missing', changesAnswer: true, resolvedBy: 'The training cutoff.' }],
        otherReadings: [{ reading: 'Which line runs first?', answer: 'B', resolvedBy: 'Name the metric.' }],
        wrongAnswerConditions: [],
        inferredObjective: 'Read a coverage report.',
        answerableWithoutKnowledge: true,
        findings: [finding('sufficient-information'), finding('comprehension'), finding('comprehension')],
    },
};

test('a review that picks the correct label agrees with the key', () => {
    const [row] = reveal(BLIND, KEY, REVIEWS);

    assert.deepEqual(row, {
        bank: 'demo-questions',
        file: 'junior.ts',
        position: 3,
        questionKey: 'first',
        tags: ['Isolation', 'Order'],
        selectedAnswer: 'D',
        selectedSlot: 'c',
        agreesWithKey: true,
        keyIsDefensible: true,
        defensibleCount: 1,
        confidence: 0.9,
        verdict: 'keep',
        contextFailures: [],
        otherReadings: [],
        inferredObjective: 'Diagnose shared state.',
        answerableWithoutKnowledge: false,
        categories: [],
    });
});

test('a review that picks a wrong label names its slot, and each category one time', () => {
    const [, row] = reveal(BLIND, KEY, REVIEWS);

    assert.deepEqual(row, {
        bank: 'demo-questions',
        file: 'junior.ts',
        position: 4,
        questionKey: 'second',
        tags: ['Coverage'],
        selectedAnswer: 'A',
        selectedSlot: 'b',
        agreesWithKey: false,
        keyIsDefensible: true,
        defensibleCount: 2,
        confidence: 0.4,
        verdict: 'reword',
        contextFailures: [{ reason: 'assumption-missing', text: 'The API is new.', resolvedBy: 'The training cutoff.' }],
        otherReadings: [{ reading: 'Which line runs first?', answer: 'B', resolvedBy: 'Name the metric.' }],
        inferredObjective: 'Read a coverage report.',
        answerableWithoutKnowledge: true,
        categories: ['comprehension', 'sufficient-information'],
    });
});

test('a review that does not defend the key says so', () => {
    const reviews = { ...REVIEWS, 4: { ...REVIEWS[4], defensibleAnswers: ['A'] } };

    const [, row] = reveal(BLIND, KEY, reviews);

    assert.deepEqual([row.keyIsDefensible, row.defensibleCount], [false, 1]);
});

test('the counts are by bank, by topic and by defect category', () => {
    const rows = reveal(BLIND, KEY, REVIEWS);

    assert.deepEqual(counts(rows), {
        byBank: { 'demo-questions': { reviewed: 2, disagree: 1, notKeep: 1 } },
        byTopic: {
            Isolation: { reviewed: 1, disagree: 0, notKeep: 0 },
            Order: { reviewed: 1, disagree: 0, notKeep: 0 },
            Coverage: { reviewed: 1, disagree: 1, notKeep: 1 },
        },
        byCategory: {
            comprehension: { reviewed: 1, disagree: 1, notKeep: 1 },
            'sufficient-information': { reviewed: 1, disagree: 1, notKeep: 1 },
        },
    });
});

test('no row gives empty counts', () => {
    assert.deepEqual(counts([]), { byBank: {}, byTopic: {}, byCategory: {} });
});
