// QUIZ-1326. A clear natural question passes each gate, and a question with no setup still fails.
//
// A gate sees that the whole setup is gone. No gate sees that one necessary fact is gone from a
// setup that stays, because that needs a reader. The eval `catches-a-removed-fact` tests that case.

import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stemReasons } from './stem-stats.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const PARENT = mkdtempSync(join(tmpdir(), 'natural-wording-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

const ANSWERS = "a: 'Restart it', b: 'Increase the memory', c: 'Roll it back', e: 'Leave it alone'";
const SETUP = "setup: 'The error rate doubled right after a deploy. The old version is still there. Customers cannot pay.',";
const QUESTION = "question: 'What do you do first, before you look for the cause of the errors?',";
const NATURAL = `export default [{ format: 'short', ${SETUP} ${QUESTION} ${ANSWERS} }];`;

function runGate(gate, bank) {
    const file = join(mkdtempSync(join(PARENT, 'bank-')), 'junior.ts');
    writeFileSync(file, bank);
    return spawnSync(process.execPath, [join(HERE, gate), file], { encoding: 'utf8' });
}

for (const gate of ['question-friction.mjs', 'short-form-stats.mjs', 'stem-stats.mjs', 'option-parallelism.mjs']) {
    test(`${gate} passes a short-form question in natural words`, () => {
        const run = runGate(gate, NATURAL);

        assert.equal(run.status, 0);
        assert.match(run.stdout, /^0\/1 (?:questions|stems) flagged/m);
    });
}

test('the friction gate fails the same question when its setup is removed', () => {
    const run = runGate('question-friction.mjs', NATURAL.replace(SETUP, ''));

    assert.equal(run.status, 1);
    assert.match(run.stdout, /no setup, stem carries the scenario \(14w\)/);
});

test('the short-form gate fails a short question when its setup is removed', () => {
    const run = runGate('short-form-stats.mjs', `export default [{ format: 'short', question: 'What do you do first?', ${ANSWERS} }];`);

    assert.equal(run.status, 1);
    assert.match(run.stdout, /bare stem with no setup/);
});

test('two clauses in a short question are advice', () => {
    assert.deepEqual(stemReasons('What do you check when a user who paid sees no order?'), { flags: [], advice: ['clauses (2)'] });
});

test('two commas in a question are advice', () => {
    assert.deepEqual(stemReasons('After the rename, with no other change, what broke?'), {
        flags: [],
        advice: ['commas (2)', 'appositive'],
    });
});

test('a question sentence of 26 words is a flag', () => {
    const stem = `${Array.from({ length: 26 }, () => 'word').join(' ')}?`;

    assert.deepEqual(stemReasons(stem), { flags: ['long sentence (26w)'], advice: [] });
});

test('a key with its own grammar is advice, and the command exits 0', () => {
    const run = runGate('option-parallelism.mjs', `export default [{ ${QUESTION} a: 'Restart it', b: 'Increase the memory', c: 'It must go back', e: 'Leave it alone' }];`);

    assert.equal(run.status, 0);
    assert.match(run.stdout, /advice: opening shape: c is pronoun, the others verb-or-noun/);
    assert.match(run.stdout, /^0\/1 questions flagged, 1 with advice only$/m);
});

test('a key that alone has a colon is a flag, and the command exits 1', () => {
    const run = runGate('option-parallelism.mjs', `export default [{ ${QUESTION} a: 'Restart it', b: 'Increase the memory', c: 'Rollback: use the old version', e: 'Leave it alone' }];`);

    assert.equal(run.status, 1);
    assert.match(run.stdout, /^ {4}punctuation: c is the only option with a colon-gloss$/m);
});

test('stem-stats exits 1 on a sentence that is too long', () => {
    const run = runGate('stem-stats.mjs', `export default [{ question: '${Array.from({ length: 26 }, () => 'word').join(' ')}?', ${ANSWERS} }];`);

    assert.equal(run.status, 1);
    assert.match(run.stdout, /^1\/1 stems flagged, 0 with advice only$/m);
});

for (const [gate, summary] of [
    ['question-friction.mjs', '0/7 questions flagged, '],
    ['short-form-stats.mjs', '0/7 questions flagged, '],
    ['answer-length-stats.mjs', 'when that average is under 10 words): 0/7'],
    ['option-parallelism.mjs', '0/7 questions flagged, 0 with advice only'],
    ['stem-stats.mjs', '0/7 stems flagged, 0 with advice only'],
]) {
    test(`${gate} finds no flag in the examples of the decisive clue`, () => {
        const run = spawnSync(process.execPath, [join(HERE, gate), join(HERE, '..', 'examples', 'decisive-clue.ts')], { encoding: 'utf8' });

        assert.equal(run.status, 0);
        assert.ok(run.stdout.includes(summary), run.stdout);
    });
}
