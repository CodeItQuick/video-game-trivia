import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { frictionReasons } from './question-friction.mjs';
import { BUDGETS, question, REVIEW, runOn, words } from './test-support.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(HERE, 'question-friction.mjs');
const EXAMPLES = join(HERE, '..', 'examples', 'formats.ts');
const PAIRS = join(HERE, '..', 'examples', 'short-pairs.ts');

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
export default questions;
`;

const ANSWERS = "a: 'Runner bug', b: 'Timing jitter', c: 'Leftover data', e: 'Duplicate coverage'";

const PARENT = mkdtempSync(join(tmpdir(), 'question-friction-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

test('a short-form question inside every budget has no reason', () => {
    assert.deepEqual(frictionReasons(question(), BUDGETS), []);
});

test('a block is no sentence of the setup, and it ends the sentence before it', () => {
    const block = '```log\nOne. Two. Three. Four.\n```';
    assert.deepEqual(frictionReasons(question({ setup: `${block}\nThe log says this:\n${block}\nThe job stops.` }), BUDGETS), []);
    assert.deepEqual(frictionReasons(question({ setup: `The job runs. The log says:\n${block}\nThe job stops.` }), BUDGETS), [
        { level: 'warning', text: 'setup is 3 sentences (recommended 2 for short form)' },
    ]);
});

test('a table is no sentence of the setup, and each step of a list is one', () => {
    const table = '| Plan | Cost |\n| --- | --- |\n| A. One. Two. | $5 |';
    assert.deepEqual(frictionReasons(question({ setup: `Your team compares two plans:\n${table}\nThe budget is $5.` }), BUDGETS), []);
    assert.deepEqual(frictionReasons(question({ setup: '1. The deploy starts\n2. The check fails.\n3. The site stops' }), BUDGETS), [
        { level: 'warning', text: 'setup is 3 sentences (recommended 2 for short form)' },
    ]);
});

test('a setup past the target is a warning', () => {
    assert.deepEqual(frictionReasons(question({ setup: words(41) }), BUDGETS), [
        { level: 'warning', text: 'setup is 41w (target 25 to 40)' },
    ]);
});

test('a setup past the limit needs a written reason', () => {
    assert.deepEqual(frictionReasons(question({ setup: words(61) }), BUDGETS), [
        { level: 'warning', pastLimit: true, text: `setup is 61w (limit 60): ${REVIEW}` },
    ]);
});

test('a short-form setup of three sentences is a warning', () => {
    assert.deepEqual(frictionReasons(question({ setup: 'One fact. Two facts. Three facts.' }), BUDGETS), [
        { level: 'warning', text: 'setup is 3 sentences (recommended 2 for short form)' },
    ]);
});

test('a scenario setup of three sentences has no reason', () => {
    assert.deepEqual(frictionReasons(question({ format: 'scenario', setup: 'One fact. Two facts. Three facts.' }), BUDGETS), []);
});

test('a short-form question sentence of 11 words is a warning', () => {
    assert.deepEqual(frictionReasons(question({ question: words(11) }), BUDGETS), [
        { level: 'warning', text: 'stem is 11w (recommended 10)' },
    ]);
});

test('a short-form question sentence of 10 words has no reason', () => {
    assert.deepEqual(frictionReasons(question({ question: words(10) }), BUDGETS), []);
});

test('a standard question sentence of 25 words has no reason', () => {
    assert.deepEqual(frictionReasons(question({ format: 'standard', question: words(25) }), BUDGETS), []);
});

test('a standard question sentence of 26 words is a warning', () => {
    assert.deepEqual(frictionReasons(question({ format: 'standard', question: words(26) }), BUDGETS), [
        { level: 'warning', text: 'stem is 26w (recommended 25)' },
    ]);
});

test('a standard question sentence of 11 words has no reason', () => {
    assert.deepEqual(frictionReasons(question({ format: 'standard', question: words(11) }), BUDGETS), []);
});

test('a short-form question of 10 words with no setup has no reason', () => {
    assert.deepEqual(frictionReasons(question({ setup: '', question: words(10) }), BUDGETS), []);
});

test('a standard question at the limit with no setup has no reason', () => {
    assert.deepEqual(frictionReasons(question({ format: 'standard', setup: '', question: words(12) }), BUDGETS), []);
});

test('a standard question past the limit with no setup is flagged as a scenario in the stem', () => {
    assert.deepEqual(frictionReasons(question({ format: 'standard', setup: '', question: words(13) }), BUDGETS), [
        { level: 'flag', text: 'no setup, stem carries the scenario (13w)' },
    ]);
});

test('a setup of spaces is no setup', () => {
    const reasons = frictionReasons(question({ format: 'standard', setup: ' ', question: words(20) }), BUDGETS);

    assert.ok(reasons.some(({ level, text }) => level === 'flag' && text === 'no setup, stem carries the scenario (20w)'));
});

test('a scenario question at the limit with no setup has no reason', () => {
    assert.deepEqual(frictionReasons(question({ format: 'scenario', setup: '', question: words(14) }), BUDGETS), []);
});

test('a scenario question past the limit with no setup is flagged as a scenario in the stem', () => {
    assert.deepEqual(frictionReasons(question({ format: 'scenario', setup: '', question: words(15) }), BUDGETS), [
        { level: 'flag', text: 'no setup, stem carries the scenario (15w)' },
    ]);
});

test('a long question sentence with no setup is flagged as a scenario in the stem', () => {
    assert.deepEqual(frictionReasons(question({ setup: '', question: words(11) }), BUDGETS), [
        { level: 'flag', text: 'no setup, stem carries the scenario (11w)' },
        { level: 'warning', text: 'stem is 11w (recommended 10)' },
    ]);
});

test('an unknown format is a flag', () => {
    assert.deepEqual(frictionReasons(question({ format: 'essay' }), BUDGETS), [
        { level: 'flag', text: "unknown format 'essay' (use one of short, standard, scenario)" },
    ]);
});

test('the command passes each worked example of the skill, with no flag', () => {
    const run = spawnSync(process.execPath, [SCRIPT, EXAMPLES], { encoding: 'utf8' });

    assert.equal(run.status, 0);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '0/5 questions flagged, 0 with a warning only, 0 with a recorded exception');
});

test('the long form of each pair has a warning, and its short form has none', () => {
    const run = spawnSync(process.execPath, [SCRIPT, PAIRS], { encoding: 'utf8' });

    assert.deepEqual(run.stdout.match(/^~ +\d+/gm), ['~  1', '~  3', '~  5']);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '0/6 questions flagged, 3 with a warning only, 0 with a recorded exception');
});

test('the command exits 0 on a setup and a total past their limits', () => {
    const run = runOn(SCRIPT, BANK.replace('Your test passes alone. In the suite it fails.', words(101)), PARENT);

    assert.equal(run.status, 0);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '0/3 questions flagged, 1 with a warning only, 0 with a recorded exception');
});

test('the command exits 1 on a flag', () => {
    const run = runOn(SCRIPT, BANK.replace("format: 'scenario'", "format: 'essay'"), PARENT);

    assert.equal(run.status, 1);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '1/3 questions flagged, 0 with a warning only, 0 with a recorded exception');
});

test('a recorded exception accepts a length past its limit', () => {
    const exceptions = [{ file: 'demo-questions/junior.ts', question: 'What is the most likely cause?', reason: 'the dates are necessary' }];
    const run = runOn(SCRIPT, BANK.replace('Your test passes alone. In the suite it fails.', words(61)), PARENT, { ...BUDGETS, exceptions });

    assert.equal(run.status, 0);
    assert.match(run.stdout, /excepted \(the dates are necessary\): setup is 61w/);
    assert.equal(run.stdout.trimEnd().split('\n').at(-1), '0/3 questions flagged, 0 with a warning only, 1 with a recorded exception');
});

test('the command counts the code of a setup apart', () => {
    const run = runOn(SCRIPT, `export default [{ setup: 'It fails.\\n\`\`\`\\nnpm run build\\n\`\`\`', question: 'Why?', ${ANSWERS} }];`, PARENT);

    assert.match(run.stdout, /^ {2} 1 +short +2 +1 +11 {2}and 3 of code or cells$/m);
});

test('the command exits 2 on an exception with no reason, and prints one line', () => {
    const exceptions = [{ file: 'demo-questions/junior.ts', question: 'What is the most likely cause?', reason: '' }];
    const run = runOn(SCRIPT, BANK, PARENT, { ...BUDGETS, exceptions });

    assert.equal(run.status, 2);
    assert.equal(run.stdout, '');
    assert.match(run.stderr, /^\S.*budgets\.json: the exception for 'What is the most likely cause\?' in demo-questions\/junior\.ts has no reason\n$/);
});

test('the command flags a standard question of 20 words with no setup, with the budgets of the skill', () => {
    const file = join(mkdtempSync(join(PARENT, 'bank-')), 'junior.ts');
    writeFileSync(file, `export default [{ format: 'standard', question: '${words(20)}', ${ANSWERS} }];`);
    const run = spawnSync(process.execPath, [SCRIPT, file], { encoding: 'utf8' });

    assert.equal(run.status, 1);
    assert.match(run.stdout, /no setup, stem carries the scenario \(20w\)/);
});

// QUIZ-1258. The parser of lines skipped each of these inputs, or gave it a wrong count.
// A row of the table holds the number, the format, and the words of the setup, the question and the total.

test('the command counts an answer in backticks', () => {
    const run = runOn(SCRIPT, "export default [{ question: 'Why?', a: `Runner bug`, b: 'Timing jitter', c: 'Leftover data', e: 'Duplicate coverage' }];", PARENT);

    assert.match(run.stdout, /^ {2} 1 +short +0 +1 +9$/m);
});

test('the command counts a question in backticks', () => {
    const run = runOn(SCRIPT, `export default [{ question: \`Why does it fail?\`, ${ANSWERS} }];`, PARENT);

    assert.match(run.stdout, /^ {2} 1 +short +0 +4 +12$/m);
});

test('the command counts an answer with a comment after it', () => {
    const run = runOn(SCRIPT, "export default [{\n question: 'Why?',\n a: 'Runner bug', // not the runner\n b: 'Timing jitter',\n c: 'Leftover data',\n e: 'Duplicate coverage',\n}];", PARENT);

    assert.match(run.stdout, /^ {2} 1 +short +0 +1 +9$/m);
});

test('the command reads a format with `as const`', () => {
    const run = runOn(SCRIPT, `export default [{ format: 'scenario' as const, question: 'Why?', ${ANSWERS} }];`, PARENT);

    assert.match(run.stdout, /^ {2} 1 +scenario +0 +1 +9$/m);
});

test('the command reads a format with a comment after it', () => {
    const run = runOn(SCRIPT, `export default [{\n format: 'scenario', // a workplace case\n question: 'Why?',\n ${ANSWERS},\n}];`, PARENT);

    assert.match(run.stdout, /^ {2} 1 +scenario +0 +1 +9$/m);
});

test('the command counts each line of a setup that continues with a plus sign', () => {
    const run = runOn(SCRIPT, `export default [{\n format: 'scenario',\n setup: '${words(20)} '\n  + '${words(20)} '\n  + '${words(20)}',\n question: 'Why?',\n ${ANSWERS},\n}];`, PARENT);

    assert.match(run.stdout, /^~ {2}1 +scenario +60 +1 +69$/m);
});

test('the command gives a format to its own question when two questions share a line', () => {
    const run = runOn(SCRIPT, `export default [{\n question: 'Why?', ${ANSWERS},\n}, { format: 'scenario',\n question: 'Why?', ${ANSWERS},\n}];`, PARENT);

    assert.match(run.stdout, /^ {2} 1 +short +0 +1 +9\n {3}2 +scenario +0 +1 +9$/m);
});

test('the command gives a setup below its question to that question', () => {
    const run = runOn(SCRIPT, `export default [{\n question: 'Why?',\n setup: 'It fails.',\n ${ANSWERS},\n}, {\n question: 'Why?',\n ${ANSWERS},\n}];`, PARENT);

    assert.match(run.stdout, /^ {2} 1 +short +2 +1 +11\n {3}2 +short +0 +1 +9$/m);
});

test('the command exits 2 on a setup that is not a text, and names the file and the question in one line', () => {
    const run = runOn(SCRIPT, `export default [{ question: 'Why?', ${ANSWERS} }, { setup: 42, question: 'Why?', ${ANSWERS} }];`, PARENT);

    assert.equal(run.status, 2);
    assert.equal(run.stdout, '');
    assert.match(run.stderr, /^cannot read .*junior\.ts: question #2 has a setup that is not a text\n$/);
});

test('the command exits 2 on a setup that names an unknown constant, and names the file in one line', () => {
    const run = runOn(SCRIPT, `export default [{ setup: SETUP, question: 'Why?', ${ANSWERS} }];`, PARENT);

    assert.equal(run.status, 2);
    assert.match(run.stderr, /^cannot read .*junior\.ts: line 1: SETUP is not defined\n$/);
});

test('the command flags a format with the name of an object property', () => {
    const run = runOn(SCRIPT, `export default [{ format: 'constructor', question: 'Why?', ${ANSWERS} }];`, PARENT);

    assert.equal(run.status, 1);
    assert.match(run.stdout, /unknown format 'constructor'/);
});

test('the command exits 2 on a question that it cannot read, and names the file', () => {
    const run = runOn(SCRIPT, BANK.replace("a: 'Runner bug',", ''), PARENT);

    assert.equal(run.status, 2);
    assert.equal(run.stdout, '');
    assert.match(run.stderr, /cannot read .*junior\.ts: question #1 has no text in the answer a/);
});

test('the command exits 2 on a survey', () => {
    const run = runOn(SCRIPT, "export default [{ question: 'I finish what I start.', factor: 'ownership' }];", PARENT);

    assert.equal(run.status, 2);
    assert.match(run.stderr, /junior\.ts is a survey/);
});
