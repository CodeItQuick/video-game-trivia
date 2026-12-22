import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { explanationReviewProblems, mergedResults, statusOf } from './explanation-reviews.mjs';

const SCRIPT = fileURLToPath(new URL('./explanation-reviews.mjs', import.meta.url));
const BRIEF = fileURLToPath(new URL('../references/explanation-brief.md', import.meta.url));
const NAMES = [
    'agrees-with-key', 'agrees-with-text', 'explains-key', 'answers-distractor',
    'separates-inference', 'states-limits', 'states-lesson', 'adds-no-premise',
];
const QUESTION = { position: 3, questionKey: 'question', explanationKey: 'text' };

/** A review that fails only the named checks. */
const failing = (...failed) => ({
    explanationKey: 'text',
    promptVersion: 'explanation-brief-1',
    strongestDistractor: 'b',
    checks: NAMES.map(check => ({ check, passes: !failed.includes(check), reason: 'The words show it.', suggestedFix: 'Change one word.' })),
});

const PARENT = mkdtempSync(join(tmpdir(), 'explanation-folders-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

function folderWith(review) {
    const root = mkdtempSync(join(PARENT, 'folder-'));
    mkdirSync(join(root, 'explanation-reviews'));
    writeFileSync(join(root, 'explanations.json'), JSON.stringify({ bank: 'demo', file: 'junior.ts', questions: [QUESTION] }));
    writeFileSync(join(root, 'explanation-reviews', '3.json'), JSON.stringify(review));
    return root;
}

function run(root) {
    const { status, stdout, stderr } = spawnSync(process.execPath, [SCRIPT, root], { encoding: 'utf8' });
    return { status, stdout, stderr };
}

test('a review with each check one time has no problem', () => {
    assert.deepEqual(explanationReviewProblems(failing(), QUESTION), []);
});

test('a review of an earlier text is a problem', () => {
    assert.deepEqual(explanationReviewProblems({ ...failing(), explanationKey: 'old' }, QUESTION), [
        "review.explanationKey is 'old', and the question has 'text'",
    ]);
});

test('a review that leaves out a check is a problem', () => {
    const review = { ...failing(), checks: failing().checks.slice(1) };

    const [problem] = explanationReviewProblems(review, QUESTION);

    assert.match(problem, /^review\.checks has 'agrees-with-text,.*', not each of 'agrees-with-key,/);
});

test('a failed check with no fix is a problem', () => {
    const review = failing();
    review.checks[2] = { check: 'explains-key', passes: false, reason: 'It repeats the answer.', suggestedFix: ' ' };

    assert.deepEqual(explanationReviewProblems(review, QUESTION), ['review.checks fails explains-key, and it has no suggestedFix']);
});

test('a contradictory or a stale explanation is blocked, and another failure asks for a revision', () => {
    const statuses = NAMES.map(name => statusOf(failing(name)));

    assert.deepEqual(statuses, ['blocked', 'blocked', 'revise', 'revise', 'revise', 'revise', 'revise', 'revise']);
    assert.equal(statusOf(failing()), 'approved');
    assert.equal(statusOf(failing('states-limits', 'agrees-with-text')), 'blocked');
});

test('a new result replaces the result of the same text, and keeps the others', () => {
    const earlier = [{ explanationKey: 'text', status: 'revise' }, { explanationKey: 'other', status: 'approved' }];

    assert.deepEqual(mergedResults(earlier, [{ explanationKey: 'text', status: 'approved' }]), [
        { explanationKey: 'other', status: 'approved' },
        { explanationKey: 'text', status: 'approved' },
    ]);
});

test('the script exits 1 for a blocked explanation, and records it', () => {
    const root = folderWith(failing('agrees-with-key'));

    const { status, stdout } = run(root);

    assert.deepEqual([status, stdout], [1,
        '#3  blocked\n' +
        '      fails agrees-with-key: The words show it. Fix: Change one word.\n' +
        '1 explanation(s) reviewed, 0 approved, 1 blocked\n',
    ]);
    assert.equal(JSON.parse(readFileSync(join(root, 'explanation-results.json'), 'utf8')).results[0].status, 'blocked');
});

test('the script exits 0 for an approved explanation', () => {
    const { status, stdout } = run(folderWith(failing()));

    assert.deepEqual([status, stdout], [0, '#3  approved\n1 explanation(s) reviewed, 1 approved, 0 blocked\n']);
});

test('the script exits 1 and records nothing for a review that does not fit the schema', () => {
    const root = folderWith({ ...failing(), promptVersion: 'explanation-brief-0' });

    const { status, stderr } = run(root);

    assert.equal(status, 1);
    assert.match(stderr, /review\.promptVersion is 'explanation-brief-0'/);
    assert.throws(() => readFileSync(join(root, 'explanation-results.json')), { code: 'ENOENT' });
});

test('the brief names the version and each check of the schema', () => {
    const brief = readFileSync(BRIEF, 'utf8');
    const checks = [...brief.matchAll(/^\d\. `([a-z-]+)`:/gm)].map(match => match[1]);

    assert.deepEqual(checks, NAMES);
    assert.match(brief, /"promptVersion": "explanation-brief-1"/);
});
