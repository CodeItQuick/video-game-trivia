import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, test } from 'node:test';
import { contextFailures, readReviews, reviewProblems } from './review-schema.mjs';

const QUESTION = { position: 3, questionKey: 'Ejt4I3JOPmor' };

const VALID = {
    questionKey: 'Ejt4I3JOPmor',
    promptVersion: 'reviewer-brief-2',
    paraphrase: 'A test fails only when it runs after one other test. Why?',
    inferredObjective: 'Diagnose state that one test leaves for the next test.',
    givenInformation: ['The test passes alone', 'It fails after test_create_user'],
    missingContext: [],
    explanationOnly: [],
    selectedAnswer: 'D',
    selectedReason: 'Only leftover data explains a failure that depends on the order.',
    confidence: 0.9,
    answerableWithoutKnowledge: false,
    defensibleAnswers: ['D'],
    assumptions: [],
    otherReadings: [],
    wrongAnswerConditions: [],
    secondReadWords: [],
    answerShownByForm: '',
    findings: [],
    verdict: 'keep',
};

const FINDING = {
    part: 'setup',
    category: 'sufficient-information',
    severity: 'major',
    explanation: 'The setup does not say what the first test writes.',
    recommendation: 'Say that test_create_user writes a row.',
};

const MISSING = { text: 'The two tests share a database.', kind: 'missing', changesAnswer: true, resolvedBy: 'Say which database each test uses.' };
const SECOND = {
    answer: 'B',
    circumstances: 'The two tests run at the same time.',
    fitsScenario: true,
    equallyDefensible: true,
    resolvedBy: 'Say that the tests run one after the other.',
};

function write(root, path, text) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
}

const PARENT = mkdtempSync(join(tmpdir(), 'review-folders-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

/** A review folder with the blind form of one question, and no review. */
function blindFolder() {
    const root = mkdtempSync(join(PARENT, 'folder-'));
    write(root, 'blind.json', JSON.stringify({ bank: 'demo-questions', file: 'junior.ts', seed: '7', questions: [QUESTION] }));
    return root;
}

/** A review folder with the blind form of one question, and this text as its review. */
function folderWith(review) {
    const root = blindFolder();
    write(root, 'reviews/3.json', review);
    return root;
}

test('a complete review has no problem', () => {
    assert.deepEqual(reviewProblems(VALID, QUESTION), []);
});

test('a review with a finding of each field has no problem', () => {
    const review = { ...VALID, findings: [FINDING], verdict: 'reword' };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('a missing field is a problem', () => {
    const { confidence, ...review } = VALID;

    assert.deepEqual([confidence, reviewProblems(review, QUESTION)], [0.9, ['review.confidence is missing']]);
});

test('a field that the schema does not have is a problem', () => {
    const review = { ...VALID, correct: 'D' };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.correct is not a field of the schema']);
});

test('a verdict that is not one of the four is a problem', () => {
    const review = { ...VALID, verdict: 'fine' };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review.verdict is 'fine', not one of 'keep', 'reword', 'replace', 'escalate'",
    ]);
});

test('a confidence above 1 is a problem', () => {
    const review = { ...VALID, confidence: 90 };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.confidence is 90, not from 0 to 1']);
});

test('a confidence below 0 is a problem', () => {
    const review = { ...VALID, confidence: -0.1 };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.confidence is -0.1, not from 0 to 1']);
});

test('a confidence of 0 and a confidence of 1 are not problems', () => {
    const problems = [0, 1].flatMap(confidence => reviewProblems({ ...VALID, confidence }, QUESTION));

    assert.deepEqual(problems, []);
});

test('an answer that is a slot name is a problem', () => {
    const review = { ...VALID, selectedAnswer: 'c' };

    assert.deepEqual(reviewProblems(review, QUESTION), ["review.selectedAnswer is 'c', not one of 'A', 'B', 'C', 'D'"]);
});

test('a text of spaces only is a problem', () => {
    const review = { ...VALID, paraphrase: '  ' };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.paraphrase is empty']);
});

test('a list that is a string is a problem', () => {
    const review = { ...VALID, missingContext: 'the training cutoff' };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.missingContext is string, not array']);
});

test('a finding with no recommendation and an unknown category is two problems', () => {
    const { recommendation, ...finding } = { ...FINDING, category: 'grammar' };
    const review = { ...VALID, findings: [FINDING, finding], verdict: 'reword' };

    const problems = reviewProblems(review, QUESTION);

    assert.deepEqual([recommendation.length, problems], [39, [
        'review.findings[1].recommendation is missing',
        "review.findings[1].category is 'grammar', not one of 'factual-correctness', 'one-defensible-answer', " +
        "'sufficient-information', 'comprehension', 'practical-relevance', 'distractor-quality', 'guess-resistance', " +
        "'brevity', 'consistent-style'",
    ]]);
});

test('a review of a different question is a problem', () => {
    const review = { ...VALID, questionKey: 'QieSQduqyWE3' };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review.questionKey is 'QieSQduqyWE3', and the question has 'Ejt4I3JOPmor'",
    ]);
});

test('a keep verdict with a blocker finding is a problem', () => {
    const review = { ...VALID, findings: [{ ...FINDING, severity: 'blocker' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.verdict is keep, and a finding is a blocker']);
});

test('a keep verdict with a major finding is not a problem', () => {
    const review = { ...VALID, findings: [FINDING] };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('a missing assumption that changes the answer fails the question', () => {
    const review = { ...VALID, assumptions: [MISSING] };

    assert.deepEqual(contextFailures(review), [
        { reason: 'assumption-missing', text: 'The two tests share a database.', resolvedBy: 'Say which database each test uses.' },
    ]);
});

test('a missing assumption that does not change the answer does not fail the question', () => {
    const review = { ...VALID, assumptions: [{ ...MISSING, changesAnswer: false }] };

    assert.deepEqual(contextFailures(review), []);
});

test('stated facts and prior knowledge do not fail the question, although the answer needs them', () => {
    const review = { ...VALID, assumptions: [{ ...MISSING, kind: 'stated' }, { ...MISSING, kind: 'prior-knowledge' }] };

    assert.deepEqual(contextFailures(review), []);
});

test('a second answer that fits the scenario and is equally defensible fails the question', () => {
    const review = { ...VALID, wrongAnswerConditions: [SECOND] };

    assert.deepEqual(contextFailures(review), [{
        reason: 'second-answer',
        text: 'B: The two tests run at the same time.',
        resolvedBy: 'Say that the tests run one after the other.',
    }]);
});

test('an edge case outside the scenario does not fail the question', () => {
    const review = { ...VALID, wrongAnswerConditions: [{ ...SECOND, fitsScenario: false }] };

    assert.deepEqual(contextFailures(review), []);
});

test('a condition that fits but leaves the answer weaker does not fail the question', () => {
    const review = { ...VALID, wrongAnswerConditions: [{ ...SECOND, equallyDefensible: false }] };

    assert.deepEqual(contextFailures(review), []);
});

test('a keep verdict on a question that fails for context is a problem', () => {
    const review = { ...VALID, assumptions: [MISSING] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        'review.verdict is keep, and the review fails for context: The two tests share a database.',
    ]);
});

test('a keep verdict with two defensible answers is a problem', () => {
    const review = { ...VALID, defensibleAnswers: ['B', 'D'] };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.verdict is keep, and 2 answers are defensible']);
});

test('a keep verdict with no defensible answer is a problem', () => {
    const review = { ...VALID, defensibleAnswers: [] };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.verdict is keep, and 0 answers are defensible']);
});

test('a reword verdict on a question that fails for context is not a problem', () => {
    const review = { ...VALID, assumptions: [MISSING], wrongAnswerConditions: [SECOND], verdict: 'reword' };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('an assumption of an unknown kind is a problem', () => {
    const review = { ...VALID, assumptions: [{ ...MISSING, kind: 'obvious' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review.assumptions[0].kind is 'obvious', not one of 'stated', 'prior-knowledge', 'missing'",
    ]);
});

test('a missing assumption with no information that resolves it is a problem', () => {
    const review = { ...VALID, assumptions: [{ ...MISSING, changesAnswer: false, resolvedBy: ' ' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review names no information that resolves 'The two tests share a database.'",
    ]);
});

test('a second answer with no information that resolves it is a problem', () => {
    const review = { ...VALID, wrongAnswerConditions: [{ ...SECOND, resolvedBy: '' }], verdict: 'reword' };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review names no information that resolves 'B: The two tests run at the same time.'",
    ]);
});

test('stated facts and edge cases need no information that resolves them', () => {
    const review = {
        ...VALID,
        assumptions: [{ ...MISSING, kind: 'stated', resolvedBy: '' }],
        wrongAnswerConditions: [{ ...SECOND, fitsScenario: false, resolvedBy: '' }],
    };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('a wrong-answer condition on the selected answer is a problem', () => {
    const review = { ...VALID, wrongAnswerConditions: [{ ...SECOND, answer: 'D', fitsScenario: false }] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        'review.wrongAnswerConditions names D, which is the selected answer',
    ]);
});

test('a review that is null is a problem', () => {
    assert.deepEqual(reviewProblems(null, QUESTION), ['review is null, not object']);
});

test('a folder with a valid review gives the review by its position', () => {
    const root = folderWith(JSON.stringify(VALID));

    const { reviews, problems } = readReviews(root);

    assert.deepEqual([Object.keys(reviews), problems], [['3'], []]);
});

test('a folder with no review for a question is a problem', () => {
    const root = blindFolder();

    const { reviews, problems } = readReviews(root);

    assert.deepEqual([reviews, problems], [{}, [`${join(root, 'reviews', '3.json')}: does not exist`]]);
});

test('a review that is not JSON is a problem', () => {
    const root = folderWith('Here is my review: {');

    const { problems } = readReviews(root);

    assert.equal(problems.length, 1);
    assert.match(problems[0], /3\.json: is not JSON \(/);
});

test('a review that does not fit the schema is not given, and its problem names the file', () => {
    const root = folderWith(JSON.stringify({ ...VALID, verdict: 'fine' }));

    const { reviews, problems } = readReviews(root);

    assert.deepEqual([reviews, problems], [{}, [
        `${join(root, 'reviews', '3.json')}: review.verdict is 'fine', not one of 'keep', 'reword', 'replace', 'escalate'`,
    ]]);
});

test('a folder with no blind file is a problem', () => {
    const root = mkdtempSync(join(PARENT, 'empty-'));

    const { problems } = readReviews(root);

    assert.deepEqual(problems, [`${join(root, 'blind.json')}: does not exist`]);
});
