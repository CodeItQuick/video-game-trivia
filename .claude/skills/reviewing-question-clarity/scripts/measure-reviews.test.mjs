import assert from 'node:assert/strict';
import { test } from 'node:test';
import { comparisonText, gradeProblems, gradingOf, partText, runCounts, spread } from './measure-reviews.mjs';

const finding = (category, severity = 'major') => ({ part: 'setup', category, severity, explanation: 'It is wrong.', recommendation: 'Change it.' });
const defect = (category, visibleBlind = true) => ({ category, text: 'A known defect.', visibleBlind });
const QUESTIONS = [
    { source: 'good.ts#1', verdict: 'good', defects: [] },
    { source: 'bad.ts#2', verdict: 'reword', defects: [defect('comprehension'), defect('factual-correctness', false)] },
];
const REVIEWS = { 1: { findings: [finding('brevity')] }, 2: { findings: [finding('comprehension'), finding('brevity', 'minor')] } };
const GRADES = [{ position: 1, matches: [{ finding: 1, defect: 0 }] }, { position: 2, matches: [{ finding: 1, defect: 1 }, { finding: 2, defect: 0 }] }];
const RESULTS = [{ position: 1, verdict: 'reword' }, { position: 2, verdict: 'keep' }];
const countsOf = ({ reviews = REVIEWS, grades = GRADES, results = RESULTS } = {}) => ({ promptVersion: 'brief-1', ...runCounts(gradingOf(QUESTIONS, reviews), grades, results, QUESTIONS) });

test('the grader gets the defects that a blind reader can see, and no verdict', () => {
    const [, second] = gradingOf(QUESTIONS, REVIEWS);

    assert.deepEqual(second, {
        position: 2,
        expected: [{ id: 1, category: 'comprehension', text: 'A known defect.' }],
        findings: [
            { id: 1, part: 'setup', category: 'comprehension', severity: 'major', explanation: 'It is wrong.' },
            { id: 2, part: 'setup', category: 'brevity', severity: 'minor', explanation: 'It is wrong.' },
        ],
    });
});

test('complete grades have no problem', () => {
    assert.deepEqual(gradeProblems(gradingOf(QUESTIONS, REVIEWS), GRADES), []);
});

test('a missing question, a missing finding and an unknown defect are problems', () => {
    const grades = [{ position: 2, matches: [{ finding: 1, defect: 7 }] }];

    assert.deepEqual(gradeProblems(gradingOf(QUESTIONS, REVIEWS), grades), [
        'question 1 has no grade',
        'question 2: the matches do not hold each finding one time',
        'question 2: no defect 7',
        '1 grades for 2 questions',
    ]);
});

test('a found defect and a warning are counted apart, and a minor finding is no warning', () => {
    const counts = countsOf();

    assert.equal(counts.expected, 1);
    assert.equal(counts.found, 1);
    assert.equal(counts.warnings, 1);
    assert.deepEqual(counts.byCategory, {
        brevity: { expected: 0, found: 0, findings: 1, right: 0 },
        comprehension: { expected: 1, found: 1, findings: 1, right: 1 },
    });
});

test('a defect that only a minor finding states is not found', () => {
    const counts = countsOf({ reviews: { ...REVIEWS, 2: { findings: [finding('comprehension', 'minor'), finding('brevity', 'minor')] } } });

    assert.equal(counts.found, 0);
    assert.equal(counts.foundAsMinor, 1);
});

test('a finding with another category than its defect counts for the recall of the defect', () => {
    const counts = countsOf({ reviews: { ...REVIEWS, 2: { findings: [finding('guess-resistance'), finding('brevity', 'minor')] } } });

    assert.deepEqual(counts.byCategory.comprehension, { expected: 1, found: 1, findings: 0, right: 0 });
    assert.deepEqual(counts.byCategory['guess-resistance'], { expected: 0, found: 0, findings: 1, right: 1 });
});

test('a rejected good question and a kept defective question are reported', () => {
    const counts = countsOf();

    assert.deepEqual(counts.goodRejected, ['good.ts#1']);
    assert.equal(counts.defectiveKept, 1);
});

test('the spread is the mean, the lowest and the highest run', () => {
    assert.equal(spread([6, 8, 7]), '7 (6 to 8)');
    assert.equal(spread([undefined]), '-');
});

test('the report names the version, the changed verdicts and each rejected good question', () => {
    const text = partText('held-out-questions', [countsOf(), countsOf({ results: [{ position: 1, verdict: 'keep' }, { position: 2, verdict: 'keep' }] })]);

    assert.match(text, /^held-out-questions: 2 question\(s\), 2 run\(s\), brief-1$/m);
    assert.match(text, /^ {2}questions whose verdict changed between the runs: 1 of 2$/m);
    assert.match(text, /^ {4}good\.ts#1, in 1 of 2 run\(s\)$/m);
});

test('a comparison shows more defects found apart from more warnings', () => {
    const before = new Map([['part', [{ found: 4, warnings: 3 }, { found: 6, warnings: 3 }]]]);
    const after = new Map([['part', [{ found: 5, warnings: 9 }]]]);

    assert.equal(comparisonText(before, after), 'part: +0 known defects found, +6 warnings that state no known defect');
});
