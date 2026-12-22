import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shortFormReasons } from './short-form-stats.mjs';
import { question, REVIEW, runOn } from './test-support.mjs';
import { loadBudgets } from './word-budgets.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(HERE, 'short-form-stats.mjs');
const EXAMPLES = join(HERE, '..', 'examples', 'formats.ts');
const BUDGETS = loadBudgets();

const PARENT = mkdtempSync(join(tmpdir(), 'short-form-stats-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

function bankOf(answers) {
    return `const questions = [
    {
        setup: 'Your test passes alone. In the suite it fails.',
        question: 'What is the most likely cause?',
        a: '${answers[0]}',
        b: '${answers[1]}',
        c: '${answers[2]}',
        e: '${answers[3]}',
    },
];
export default questions;
`;
}

test('a short-form question that passes each check has no reason', () => {
    assert.deepEqual(shortFormReasons(question(), BUDGETS), []);
});

test('a question with one answer of four words is standard, so its short answers get a warning and no shape flag', () => {
    const mixed = question({ options: { a: 'Runner bug', b: 'Timing jitter', c: 'Data that a test left', e: 'Rerun the suite' } });

    assert.deepEqual(shortFormReasons(mixed, BUDGETS), [
        { level: 'warning', budget: true, text: 'outside the recommended 3 to 10 words for standard: a (2w), b (2w)' },
    ]);
});

test('a stated short-form question with an answer of six words gets a warning and a spread flag', () => {
    const stated = question({ format: 'short', options: { a: 'Runner bug', b: 'Timing jitter', c: 'Data that an earlier test left', e: 'Duplicate coverage' } });

    assert.deepEqual(shortFormReasons(stated, BUDGETS), [
        { level: 'warning', budget: true, text: 'outside the recommended 1 to 5 words for short form: c (6w)' },
        { level: 'flag', text: 'word band spread 4' },
    ]);
});

test('a stated short-form answer of nine words is a flag past the maximum', () => {
    const stated = question({
        format: 'short',
        options: { a: 'One two three four five six seven eight nine', b: 'One two three four five six seven eight', c: 'One two three four five six seven eight', e: 'One two three four five six seven eight' },
    });

    assert.deepEqual(shortFormReasons(stated, BUDGETS).filter(reason => reason.budget), [
        { level: 'flag', budget: true, text: `over 8 words for short form: a (9w): ${REVIEW}` },
        { level: 'warning', budget: true, text: 'outside the recommended 1 to 5 words for short form: b (8w), c (8w), e (8w)' },
    ]);
});

test('a short-form answer of another shape is a flag', () => {
    const mixed = question({ options: { a: 'Runner bug', b: 'Timing jitter', c: 'Leftover data', e: 'Rerun it' } });

    assert.deepEqual(shortFormReasons(mixed, BUDGETS), [
        { level: 'flag', text: 'mixed shape: e is action, the rest noun-phrase' },
    ]);
});

test('two answers that differ only by synonyms are a flag', () => {
    const collapsed = question({ options: { a: 'Flaky test', b: 'Intermittent test', c: 'Leftover data', e: 'Duplicate coverage' } });

    assert.deepEqual(shortFormReasons(collapsed, BUDGETS), [
        { level: 'flag', text: 'a/b are near-synonyms ("Flaky test" / "Intermittent test")' },
    ]);
});

test('two standard answers that are the same answer are a flag', () => {
    const repeated = question({
        format: 'standard',
        options: { a: 'The data of the test', b: 'The test data', c: 'A wait of fixed length', e: 'A call to the network' },
    });

    assert.deepEqual(shortFormReasons(repeated, BUDGETS), [
        { level: 'flag', text: 'a/b are the same answer ("The data of the test" / "The test data")' },
    ]);
});

test('a question of two sentences is a flag', () => {
    assert.deepEqual(shortFormReasons(question({ question: 'The suite fails. What is the cause?' }), BUDGETS), [
        { level: 'flag', text: 'stem is 2 sentences' },
    ]);
});

test('a short question with no setup is a flag in the short form', () => {
    assert.deepEqual(shortFormReasons(question({ setup: '' }), BUDGETS), [
        { level: 'flag', text: 'bare stem with no setup' },
    ]);
});

test('a short question with no setup is not a flag in the standard format', () => {
    const standard = question({
        setup: '',
        options: { a: 'A bug in the runner', b: 'A change in the timing', c: 'Data that a test left', e: 'A test that runs twice' },
    });

    assert.deepEqual(shortFormReasons(standard, BUDGETS), []);
});

test('the command passes each worked example of the skill, with no warning', () => {
    const run = spawnSync(process.execPath, [SCRIPT, EXAMPLES], { encoding: 'utf8' });

    assert.equal(run.status, 0);
    assert.equal(run.stdout.trim(), '0/5 questions flagged, 0 with a warning only, 0 with a recorded exception');
});

test('the command exits 0 on a warning', () => {
    const run = runOn(SCRIPT, bankOf(['Runner bug', 'Timing jitter', 'Data that a test left', 'Rerun the suite']), PARENT);

    assert.equal(run.status, 0);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '0/1 questions flagged, 1 with a warning only, 0 with a recorded exception');
});

test('the command exits 1 on a flag', () => {
    const run = runOn(SCRIPT, bankOf(['Flaky test', 'Intermittent test', 'Leftover data', 'Duplicate coverage']), PARENT);

    assert.equal(run.status, 1);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '1/1 questions flagged, 0 with a warning only, 0 with a recorded exception');
});
