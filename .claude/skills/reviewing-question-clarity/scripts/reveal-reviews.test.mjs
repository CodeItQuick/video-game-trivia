import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { counts, intentFindings, resultsRecord, reveal, rowsByVersion, secondReviewReasons } from './reveal-reviews.mjs';
import { defense, VALID } from './review.fixture.mjs';

const SCRIPT = fileURLToPath(new URL('./reveal-reviews.mjs', import.meta.url));
const ANSWERS = ['A bug', 'The timer', 'Low coverage', 'Old data'].map((text, index) => ({ label: 'ABCD'[index], text }));
const BLIND = {
    bank: 'demo-questions', file: 'junior.ts', seed: '7',
    questions: [
        { position: 3, questionKey: 'first', setup: 'Your test passes alone. A log shows one line.', question: 'Why does it fail?', answers: ANSWERS },
        { position: 4, questionKey: 'second', setup: '', question: 'Which one?', answers: ANSWERS },
    ],
};
const KEY = {
    questions: [
        { position: 3, questionKey: 'first', slots: { A: 'e', B: 'b', C: 'a', D: 'c' }, correct: 'D', tags: ['Isolation', 'Order'] },
        { position: 4, questionKey: 'second', slots: { A: 'b', B: 'a', C: 'c', D: 'e' }, correct: 'C', tags: ['Coverage'] },
    ],
};
const finding = (category, severity = 'minor') => ({ category, severity });
const REVIEWS = {
    3: { ...VALID, inferredObjective: 'Diagnose shared state.' },
    4: {
        ...VALID,
        selectedAnswer: 'A',
        answerDefenses: [defense('A', 'defensible'), defense('B'), defense('C', 'defensible', { resolvedBy: 'Name the metric.' }), defense('D')],
        strongestCompetitor: 'C',
        confidence: 0.4,
        verdict: 'reword',
        assumptions: [{ text: 'The API is new.', kind: 'missing', changesAnswer: true, resolvedBy: 'The training cutoff.' }],
        otherReadings: [{ reading: 'Which line runs first?', answer: 'B', resolvedBy: 'Name the metric.' }],
        inferredObjective: 'Read a coverage report.',
        findings: [finding('sufficient-information', 'major'), finding('comprehension'), finding('comprehension')],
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
        strongestCompetitor: 'B',
        confidence: 0.9,
        verdict: 'keep',
        contextFailures: [],
        missingFacts: [],
        otherReadings: [],
        inferredObjective: 'Diagnose shared state.',
        inferredConcept: 'Shared state couples tests.',
        solutionMethod: 'relevant-knowledge',
        decisiveClues: ['It fails after test_create_user'],
        assumedKnowledge: ['A test can leave data behind.'],
        judged: { difficulty: 'Beginner', readingEffort: 'low', developerFindsAnswer: true, outsiderFindsAnswer: false, removableSentences: [], unclearPhrases: [] },
        measured: { setupWords: 9, questionWords: 4, answerWords: 8, totalWords: 21, removableWords: 0 },
        intentFindings: [],
        categories: [],
        seriousCategories: [],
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
        strongestCompetitor: 'C',
        confidence: 0.4,
        verdict: 'reword',
        contextFailures: [
            { reason: 'assumption-missing', text: 'The API is new.', resolvedBy: 'The training cutoff.' },
            { reason: 'second-answer', text: 'C: The facts decide on C.', resolvedBy: 'Name the metric.' },
        ],
        missingFacts: [{ text: 'The API is new.', resolvedBy: 'The training cutoff.' }],
        otherReadings: [{ reading: 'Which line runs first?', answer: 'B', resolvedBy: 'Name the metric.' }],
        inferredObjective: 'Read a coverage report.',
        inferredConcept: 'Shared state couples tests.',
        solutionMethod: 'relevant-knowledge',
        decisiveClues: ['It fails after test_create_user'],
        assumedKnowledge: ['A test can leave data behind.'],
        judged: { difficulty: 'Beginner', readingEffort: 'low', developerFindsAnswer: true, outsiderFindsAnswer: false, removableSentences: [], unclearPhrases: [] },
        measured: { setupWords: 0, questionWords: 2, answerWords: 8, totalWords: 10, removableWords: 0 },
        intentFindings: [],
        categories: ['comprehension', 'sufficient-information'],
        seriousCategories: ['sufficient-information'],
    });
});

test('a review that does not defend the key says so', () => {
    const reviews = { ...REVIEWS, 4: { ...REVIEWS[4], answerDefenses: [defense('A', 'defensible'), defense('B'), defense('C'), defense('D')] } };

    const [, row] = reveal(BLIND, KEY, reviews);

    assert.deepEqual([row.keyIsDefensible, row.defensibleCount], [false, 1]);
});

test('the words of the removable sentences are counted by the script, and the sentences are a judgment of the reviewer', () => {
    const removable = { quote: 'A log shows one line.', reason: 'No answer uses the log.' };

    const [row] = reveal(BLIND, KEY, { ...REVIEWS, 3: { ...REVIEWS[3], removableSentences: [removable] } });

    assert.deepEqual(row.judged.removableSentences, [removable]);
    assert.equal(row.measured.removableWords, 5);
});

test('a difficulty that differs from the tier is a finding, with a reason and a correction', () => {
    const [finding, ...others] = intentFindings({ ...VALID, difficulty: 'Beginner' }, 'devops-questions/sre.ts', undefined);

    assert.deepEqual(others, []);
    assert.equal(finding.about, 'difficulty');
    assert.equal(finding.explanation, 'The reviewer judged Beginner, and the tier mid asks for Intermediate.');
    assert.match(finding.recommendation, /^Change the technical reasoning to Intermediate,/);
});

test('the reading effort never changes the difficulty finding', () => {
    const found = ['low', 'medium', 'high'].map(readingEffort => intentFindings({ ...VALID, readingEffort }, 'demo-questions/junior.ts', undefined));

    assert.deepEqual(found, [[], [], []]);
});

test('a file with no known tier, such as a fixture, has no difficulty finding', () => {
    assert.deepEqual(intentFindings(VALID, 'fixtures/tuning-questions.ts', undefined), []);
});

test('an answer that an outsider finds is a finding only against an intent that asks for software knowledge', () => {
    const review = { ...VALID, outsiderFindsAnswer: true };
    const explanationsOf = intent => intentFindings(review, 'demo-questions/junior.ts', intent).map(one => one.explanation);

    assert.deepEqual(explanationsOf({ needsSoftwareKnowledge: true }), ['The intent has needsSoftwareKnowledge true, and the reviewer says that a reader with no software knowledge finds the answer.']);
    assert.deepEqual(explanationsOf({ needsSoftwareKnowledge: false }), []);
    assert.deepEqual(explanationsOf({}), []);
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

const CLEAR = { agreesWithKey: true, contextFailures: [], verdict: 'reword', categories: ['comprehension'], seriousCategories: ['comprehension'] };

test('a clear review that agrees with the key needs no second review', () => {
    assert.deepEqual(secondReviewReasons(CLEAR), []);
});

test('each conflict or ambiguity of a review is a reason for a second review', () => {
    const row = { agreesWithKey: false, contextFailures: [{}], verdict: 'escalate', categories: ['factual-correctness'], seriousCategories: [] };

    assert.deepEqual(secondReviewReasons(row), [
        'the answer is not the key', 'the question fails', 'the verdict is escalate', 'a finding states a factual defect',
    ]);
});

test('a serious finding on the answers or the information needs a second review, although no assumption fails the question', () => {
    const reasons = ['one-defensible-answer', 'sufficient-information'].map(one => secondReviewReasons({ ...CLEAR, seriousCategories: [one] }));

    assert.deepEqual(reasons, [['a finding states an ambiguity'], ['a finding states an ambiguity']]);
});

test('a question counts one time in each version of the brief, with its last row', () => {
    const row = { bank: 'demo-questions', file: 'junior.ts', questionKey: 'first' };
    const files = [
        { promptVersion: 'reviewer-brief-2', results: [row] },
        { promptVersion: 'reviewer-brief-4', results: [{ ...row, verdict: 'reword' }, { ...row, questionKey: 'second' }] },
        { promptVersion: 'reviewer-brief-4', results: [{ ...row, verdict: 'keep' }] },
    ];

    assert.deepEqual(rowsByVersion(files), {
        'reviewer-brief-2': [row],
        'reviewer-brief-4': [{ ...row, verdict: 'keep' }, { ...row, questionKey: 'second' }],
    });
});

test('a result with a date replaces a later one with no date', () => {
    const row = { bank: 'demo-questions', file: 'junior.ts', questionKey: 'first' };
    const files = [
        { promptVersion: 'reviewer-brief-4', date: '2026-12-22T09:00:00.000Z', results: [{ ...row, verdict: 'keep' }] },
        { promptVersion: 'reviewer-brief-4', results: [{ ...row, verdict: 'reword' }] },
    ];

    assert.deepEqual(rowsByVersion(files), { 'reviewer-brief-4': [{ ...row, verdict: 'keep' }] });
});

test('the content of results.json holds the date and time of the run', () => {
    const { date } = resultsRecord(BLIND, [], () => new Date('2026-12-22T09:30:00.000Z'));

    assert.equal(date, '2026-12-22T09:30:00.000Z');
});

test('a second reveal of the same reviews keeps the date of the first', () => {
    const first = resultsRecord(BLIND, [{ verdict: 'keep' }], () => new Date('2026-12-21T09:30:00.000Z'));

    const { date } = resultsRecord(BLIND, [{ verdict: 'keep' }], () => new Date('2026-12-22T09:30:00.000Z'), first);

    assert.equal(date, '2026-12-21T09:30:00.000Z');
});

test('a reveal of a changed review has its own date', () => {
    const first = resultsRecord(BLIND, [{ verdict: 'keep' }], () => new Date('2026-12-21T09:30:00.000Z'));

    const { date } = resultsRecord(BLIND, [{ verdict: 'reword' }], () => new Date('2026-12-22T09:30:00.000Z'), first);

    assert.equal(date, '2026-12-22T09:30:00.000Z');
});

let root;
before(() => {
    root = mkdtempSync(join(tmpdir(), 'reveal-reviews-'));
});
after(() => {
    rmSync(root, { recursive: true, force: true });
});

function writeResults(folder, date, verdict) {
    const row = { bank: 'demo-questions', file: 'junior.ts', questionKey: 'first', tags: ['Order'], categories: [], agreesWithKey: true, verdict };
    mkdirSync(join(root, folder));
    writeFileSync(join(root, folder, 'results.json'), JSON.stringify({ promptVersion: 'reviewer-brief-4', date, results: [row] }));
}

test('--count keeps the newest result, although its folder comes first', () => {
    writeResults('run-10', '2026-12-22T10:00:00.000Z', 'reword');
    writeResults('run-9', '2026-12-21T10:00:00.000Z', 'keep');

    const { status, stdout } = spawnSync(process.execPath, [SCRIPT, '--count', root], { encoding: 'utf8' });

    assert.equal(status, 0);
    assert.match(stdout, /demo-questions: 1 reviewed, 0 with an answer that is not the key, 1 with a verdict that is not keep/);
});
