import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { batchesOf } from './batch-prompts.mjs';

const SCRIPT = fileURLToPath(new URL('./batch-prompts.mjs', import.meta.url));
const folders = [];
after(() => folders.forEach(folder => rmSync(folder, { recursive: true, force: true })));

function reviewFolder() {
    const folder = mkdtempSync(join(tmpdir(), 'batch-prompts-'));
    folders.push(folder);
    const questions = mark => ({ questions: [3, 5, 8].map(position => ({ position, questionKey: `${mark}-${position}` })) });
    mkdirSync(join(folder, 'scope'));
    writeFileSync(join(folder, 'blind.json'), JSON.stringify(questions('blind')));
    writeFileSync(join(folder, 'scope/scope.json'), JSON.stringify(questions('scope')));
    writeFileSync(join(folder, 'explanations.json'), JSON.stringify(questions('explanation')));
    writeFileSync(join(folder, 'objectives.json'), JSON.stringify(questions('objective')));
    return folder;
}

const run = (folder, ...options) => spawnSync(process.execPath, [SCRIPT, folder, '--out', join(folder, 'prompts'), ...options], { encoding: 'utf8' });
const prompt = (folder, name) => readFileSync(join(folder, 'prompts', name), 'utf8');

test('23 questions make three batches of almost the same length', () => {
    const batches = batchesOf(Array.from({ length: 23 }, (_, index) => index), 10);
    assert.deepEqual(batches.map(one => one.length), [8, 7, 8]);
    assert.deepEqual([batches[0][0], batches[2][7]], [0, 22]);
});

test('a blind prompt holds each question and no placeholder', () => {
    const folder = reviewFolder();
    assert.equal(run(folder, '--kinds', 'blind').status, 0);
    const text = prompt(folder, 'blind-1.md');
    assert.match(text, /blind-3[\s\S]*blind-5[\s\S]*blind-8/);
    assert.match(text, /\/reviews\/<position>\.json/);
    assert.doesNotMatch(text, /<THE QUESTION|<OUTPUT FILE/);
});

test('a prompt shows a table and a list with their line breaks', () => {
    const folder = reviewFolder();
    const setup = '| Plan | Cost |\n| --- | --- |\n| A | $5 |\n1. It starts.\n2. It stops.';
    writeFileSync(join(folder, 'blind.json'), JSON.stringify({ questions: [{ position: 5, setup }] }));
    assert.equal(run(folder, '--kinds', 'blind').status, 0);
    const [, shown] = prompt(folder, 'blind-1.md').split('## Questions')[1].split('\n]\n```\n');
    assert.equal(shown, '\nThe setup of position 5, with its line breaks:\n\n| Plan | Cost |\n| --- | --- |\n| A | $5 |\n1. It starts.\n2. It stops.\n');
});

test('a prompt shows a block with its line breaks, and names its question', () => {
    const folder = reviewFolder();
    const setup = 'The log says:\n```log\n02:00 start\n02:01 stop\n```';
    writeFileSync(join(folder, 'blind.json'), JSON.stringify({ questions: [{ position: 3, setup: 'The job stops.' }, { position: 5, setup }] }));
    assert.equal(run(folder, '--kinds', 'blind').status, 0);
    const [, shown] = prompt(folder, 'blind-1.md').split('## Questions')[1].split('\n]\n```\n');
    assert.equal(shown, '\nThe setup of position 5, with its line breaks:\n\nThe log says:\n```log\n02:00 start\n02:01 stop\n```\n');
});

/** A copy of a review folder below a folder with this name, with one question of a senior file. */
function folderNamed(name) {
    const folder = join(reviewFolder(), name);
    mkdirSync(folder);
    writeFileSync(join(folder, 'blind.json'), JSON.stringify({ bank: 'demo-questions', file: 'senior.ts', questions: [{ position: 1, questionKey: 'one' }] }));
    return folder;
}

test('a blind prompt is refused when the path shows the tier', () => {
    const result = run(folderNamed('senior-90-draft'), '--kinds', 'blind');

    assert.equal(result.status, 1);
    assert.match(result.stderr, /the path shows 'senior', the tier of the questions/);
});

test('a blind prompt with a neutral path does not name the file or the tier', () => {
    const folder = folderNamed('batch-1');

    assert.equal(run(folder, '--kinds', 'blind').status, 0);
    assert.doesNotMatch(prompt(folder, 'blind-1.md'), /senior|demo-questions/);
});

test('one prompt holds the three reviews that show the key', () => {
    const folder = reviewFolder();
    assert.equal(run(folder, '--kinds', 'scope,explanation,objective').status, 0);
    const text = prompt(folder, 'scope-explanation-objective-1.md');
    assert.match(text, /Part 1 of 3[\s\S]*scope-8[\s\S]*Part 2 of 3[\s\S]*explanation-8[\s\S]*Part 3 of 3[\s\S]*objective-8/);
    assert.match(text, /\/scope\/scope-reviews\/<position>\.json[\s\S]*\/explanation-reviews\/<position>\.json[\s\S]*\/comparisons\/<position>\.json/);
    assert.doesNotMatch(text, /<COMPARISONS FOLDER>|<OUTPUT FILE|<objectives\.json|<assessment-types\.md/);
});

test('the blind review shares no prompt with a review that shows the key', () => {
    const folder = reviewFolder();
    const result = run(folder, '--kinds', 'blind,scope');
    assert.equal(result.status, 1);
    assert.match(result.stderr, /the other kinds show the key/);
});

test('a question with a review on disk is not asked for again', () => {
    const folder = reviewFolder();
    mkdirSync(join(folder, 'reviews'));
    writeFileSync(join(folder, 'reviews/5.json'), '{}');
    assert.match(run(folder, '--kinds', 'blind').stdout, /#3, #8/);
    assert.doesNotMatch(prompt(folder, 'blind-1.md'), /blind-5/);
});

test('a kind with no prepared input stops the script', () => {
    const folder = reviewFolder();
    rmSync(join(folder, 'explanations.json'));
    const result = run(folder, '--kinds', 'explanation');
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Prepare the explanation review first/);
});
