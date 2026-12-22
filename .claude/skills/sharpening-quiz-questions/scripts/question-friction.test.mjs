import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { frictionReasons, parseQuestions } from './question-friction.mjs';
import { question, REVIEW, runOn, words } from './test-support.mjs';
import { loadBudgets } from './word-budgets.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(HERE, 'question-friction.mjs');
const EXAMPLES = join(HERE, '..', 'examples', 'formats.ts');
const BUDGETS = loadBudgets();

const BANK = `const questions = [
    {
        setup: 'Your test passes alone. In the suite it fails.',
        question: 'What is the most likely cause?',
        a: 'Runner bug',
        b: 'Timing jitter',
        c: 'Leftover data',
        e: 'Duplicate coverage',
        mmr: 250,
        explanation: 'One test leaves data behind.'
    },
    {
        format: 'scenario',
        setup: 'A teammate\\'s test is slow.',
        question: 'What do you check first?',
        a: 'The test database, for rows that an earlier test left',
        b: 'The build server, for a job that runs at the same time',
        c: 'The test itself, for a wait that has a fixed length',
        e: 'The network, for a call that leaves the machine',
    },
    {
        question: 'Which plan fits?',
        a: 'Plan one',
        b: 'Plan two',
        c: 'Plan three',
        e: 'Plan four',
        format: 'standard',
    },
];
`;

const PARENT = mkdtempSync(join(tmpdir(), 'question-friction-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

test('the parser reads the setup, the question and the four answers', () => {
    const [first] = parseQuestions(BANK);

    assert.deepEqual(first, {
        setup: 'Your test passes alone. In the suite it fails.',
        question: 'What is the most likely cause?',
        format: undefined,
        options: { a: 'Runner bug', b: 'Timing jitter', c: 'Leftover data', e: 'Duplicate coverage' },
    });
});

test('the parser reads a format that is above the question', () => {
    const [, second] = parseQuestions(BANK);

    assert.equal(second.format, 'scenario');
    assert.equal(second.setup, "A teammate's test is slow.");
});

test('the parser reads a format that is below the answers, and gives it to that question', () => {
    const [, , third] = parseQuestions(BANK);

    assert.equal(third.format, 'standard');
    assert.equal(third.setup, '');
});

test('the parser reads a setup on two lines as one setup', () => {
    const bank = `const questions = [
    {
        setup: 'Your test passes alone. ' +
            'In the suite it fails.',
        question: 'What is the most likely cause?',
    },
];
`;

    const [first] = parseQuestions(bank);

    assert.equal(first.setup, 'Your test passes alone. In the suite it fails.');
});

test('the parser stops on a setup that it cannot read', () => {
    const bank = `const questions = [
    {
        setup: SHARED_SETUP,
        question: 'What is the most likely cause?',
    },
];
`;

    assert.throws(() => parseQuestions(bank), { message: 'cannot read this setup: setup: SHARED_SETUP,' });
});

test('a short-form question inside every budget has no reason', () => {
    assert.deepEqual(frictionReasons(question(), BUDGETS), []);
});

test('a setup past the recommended value is a warning', () => {
    assert.deepEqual(frictionReasons(question({ setup: words(23) }), BUDGETS), [
        { level: 'warning', budget: true, text: 'setup is 23w (recommended 22 for short form)' },
    ]);
});

test('a setup past the maximum is a flag, and the total is a warning', () => {
    assert.deepEqual(frictionReasons(question({ setup: words(40) }), BUDGETS), [
        { level: 'flag', budget: true, text: `setup is 40w (maximum 35 for short form): ${REVIEW}` },
        { level: 'warning', budget: true, text: 'setup, question and answers together is 54w (recommended 50 for short form)' },
    ]);
});

test('a short-form setup of three sentences is a flag', () => {
    assert.deepEqual(frictionReasons(question({ setup: 'One fact. Two facts. Three facts.' }), BUDGETS), [
        { level: 'flag', text: 'setup is 3 sentences (max 2)' },
    ]);
});

test('a scenario setup of three sentences has no reason', () => {
    assert.deepEqual(frictionReasons(question({ format: 'scenario', setup: 'One fact. Two facts. Three facts.' }), BUDGETS), []);
});

test('a short-form question sentence of 11 words is a flag', () => {
    assert.deepEqual(frictionReasons(question({ question: words(11) }), BUDGETS), [
        { level: 'flag', text: 'stem is 11w (max 10)' },
    ]);
});

test('a standard question sentence of 11 words has no reason', () => {
    assert.deepEqual(frictionReasons(question({ format: 'standard', question: words(11) }), BUDGETS), []);
});

test('a long question sentence with no setup is flagged as a scenario in the stem', () => {
    assert.deepEqual(frictionReasons(question({ setup: '', question: words(11) }), BUDGETS), [
        { level: 'flag', text: 'no setup, stem carries the scenario (11w)' },
        { level: 'flag', text: 'stem is 11w (max 10)' },
    ]);
});

test('an unknown format is a flag', () => {
    assert.deepEqual(frictionReasons(question({ format: 'essay' }), BUDGETS), [
        { level: 'flag', text: "unknown format 'essay' (use one of short, standard, scenario)" },
    ]);
});

test('the command passes each worked example of the skill, with no warning', () => {
    const run = spawnSync(process.execPath, [SCRIPT, EXAMPLES], { encoding: 'utf8' });

    assert.equal(run.status, 0);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '0/5 questions flagged, 0 with a warning only, 0 with a recorded exception');
});

test('the command exits 0 on a warning', () => {
    const run = runOn(SCRIPT, BANK.replace('Your test passes alone. In the suite it fails.', words(23)), PARENT);

    assert.equal(run.status, 0);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '0/3 questions flagged, 1 with a warning only, 0 with a recorded exception');
});

test('the command exits 1 on a flag', () => {
    const run = runOn(SCRIPT, BANK.replace('Your test passes alone. In the suite it fails.', words(36)), PARENT);

    assert.equal(run.status, 1);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '1/3 questions flagged, 0 with a warning only, 0 with a recorded exception');
});
