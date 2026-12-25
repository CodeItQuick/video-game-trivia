import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shortFormReasons } from './short-form-stats.mjs';
import { BUDGETS, question, REVIEW, runOn, words } from './test-support.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(HERE, 'short-form-stats.mjs');
const EXAMPLES = join(HERE, '..', 'examples', 'formats.ts');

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

test('a question with one answer of five words is standard, so its short answers get a warning on the budget and none on the shape', () => {
    const mixed = question({ options: { a: 'Runner bug', b: 'Timing jitter', c: 'Data that a test left', e: 'Rerun the suite' } });

    assert.deepEqual(shortFormReasons(mixed, BUDGETS), [
        { level: 'warning', budget: true, text: 'outside the recommended 3 to 10 words for standard: a (2w), b (2w)' },
    ]);
});

test('a stated short-form question with an answer of six words gets a warning on the budget and on the spread', () => {
    const stated = question({ format: 'short', options: { a: 'Runner bug', b: 'Timing jitter', c: 'Data that an earlier test left', e: 'Duplicate coverage' } });

    assert.deepEqual(shortFormReasons(stated, BUDGETS), [
        { level: 'warning', budget: true, text: 'outside the recommended 1 to 5 words for short form: c (6w)' },
        { level: 'warning', text: 'word band spread 4' },
    ]);
});

test('a stated short-form answer of nine words is a flag past the maximum', () => {
    const stated = question({
        format: 'short',
        options: {
            a: 'Leftover data that an earlier test in suite wrote',
            b: 'Timing jitter from a slow and busy server',
            c: 'Runner bug that skips a cleanup step twice',
            e: 'Duplicate coverage of one branch in both files',
        },
    });

    assert.deepEqual(shortFormReasons(stated, BUDGETS), [
        { level: 'flag', budget: true, text: `over 8 words for short form: a (9w): ${REVIEW}` },
        { level: 'warning', budget: true, text: 'outside the recommended 1 to 5 words for short form: b (8w), c (8w), e (8w)' },
    ]);
});

test('a short-form answer of another shape is a warning', () => {
    const mixed = question({ options: { a: 'Runner bug', b: 'Timing jitter', c: 'Leftover data', e: 'Rerun it' } });

    assert.deepEqual(shortFormReasons(mixed, BUDGETS), [
        { level: 'warning', text: 'mixed shape: e is action, the rest noun-phrase' },
    ]);
});

test('two short-form answers of each shape are a warning', () => {
    const split = question({ options: { a: 'Runner bug', b: 'Timing jitter', c: 'Reset it', e: 'Rerun it' } });

    assert.deepEqual(shortFormReasons(split, BUDGETS), [
        { level: 'warning', text: 'mixed shape: c is action, e is action, the rest noun-phrase' },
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
        options: { a: 'The data of the test', b: 'Data in a test', c: 'A wait of fixed length', e: 'A call to the network' },
    });

    assert.deepEqual(shortFormReasons(repeated, BUDGETS), [
        { level: 'flag', text: 'a/b are the same answer ("The data of the test" / "Data in a test")' },
    ]);
});

test('two answers with the same words in another order are a warning', () => {
    const swapped = question({
        format: 'standard',
        options: { a: 'Fewer pictures and more texts', b: 'More pictures and fewer texts', c: 'A wait of fixed length', e: 'A call to the network' },
    });

    assert.deepEqual(shortFormReasons(swapped, BUDGETS), [
        { level: 'warning', text: 'a/b have the same words in another order ("Fewer pictures and more texts" / "More pictures and fewer texts")' },
    ]);
});

test('a question of two sentences is a flag', () => {
    assert.deepEqual(shortFormReasons(question({ question: 'The suite fails. What is the cause?' }), BUDGETS), [
        { level: 'flag', text: 'stem is 2 sentences' },
    ]);
});

test('a standard question of two sentences is a flag', () => {
    const standard = question({
        format: 'standard',
        question: 'The suite fails. What is the cause?',
        options: { a: 'A bug in the runner', b: 'A change in the timing', c: 'Data that a test left', e: 'A test that runs twice' },
    });

    assert.deepEqual(shortFormReasons(standard, BUDGETS), [{ level: 'flag', text: 'stem is 2 sentences' }]);
});

test('a question sentence of 25 words has no reason', () => {
    assert.deepEqual(shortFormReasons(question({ question: words(25) }), BUDGETS), []);
});

test('a question sentence of 26 words is a flag', () => {
    assert.deepEqual(shortFormReasons(question({ question: words(26) }), BUDGETS), [
        { level: 'flag', text: 'stem is 26w' },
    ]);
});

test('a short-form question of 8 words with no setup is a flag', () => {
    assert.deepEqual(shortFormReasons(question({ setup: '', question: words(8) }), BUDGETS), [
        { level: 'flag', text: 'bare stem with no setup' },
    ]);
});

test('a short-form question of 9 words with no setup has no reason', () => {
    assert.deepEqual(shortFormReasons(question({ setup: '', question: words(9) }), BUDGETS), []);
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

test('the command exits 0 on a flag that has a recorded exception', () => {
    const exceptions = [{ file: 'demo-questions/junior.ts', question: 'What is the most likely cause?', reason: 'the dates are necessary' }];
    const run = runOn(SCRIPT, bankOf([words(16), 'A change in the timing', 'Data that a test left', 'A test that runs twice']), PARENT, { ...BUDGETS, exceptions });

    assert.equal(run.status, 0);
    assert.match(run.stdout, /excepted \(the dates are necessary\): over 15 words for standard: a \(16w\)/);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '0/1 questions flagged, 0 with a warning only, 1 with a recorded exception');
});

test('the command exits 2 on an exception with no reason', () => {
    const exceptions = [{ file: 'demo-questions/junior.ts', question: 'What is the most likely cause?', reason: '' }];
    const run = runOn(SCRIPT, bankOf(['Runner bug', 'Timing jitter', 'Leftover data', 'Duplicate coverage']), PARENT, { ...BUDGETS, exceptions });

    assert.equal(run.status, 2);
    assert.match(run.stderr, /the exception for 'What is the most likely cause\?' in demo-questions\/junior\.ts has no reason/);
});
