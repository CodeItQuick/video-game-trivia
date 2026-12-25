import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { compareReviews, investigationProblems } from './compare-reviews.mjs';
import { VALID } from './review.fixture.mjs';

const SCRIPT = fileURLToPath(new URL('./compare-reviews.mjs', import.meta.url));
const REVEAL = fileURLToPath(new URL('./reveal-reviews.mjs', import.meta.url));

const FAILURE = { reason: 'assumption-missing', text: 'The API is new.', resolvedBy: 'The training cutoff.' };
const ROW = {
    position: 3,
    questionKey: 'Ejt4I3JOPmor',
    selectedAnswer: 'D',
    selectedSlot: 'c',
    agreesWithKey: true,
    verdict: 'reword',
    inferredObjective: 'Diagnose shared state.',
    contextFailures: [],
    missingFacts: [],
    categories: [],
};
const OTHER = { ...ROW, selectedAnswer: 'B', selectedSlot: 'b', agreesWithKey: false };
const FAILS = { ...ROW, contextFailures: [FAILURE] };
const FACTUAL = { ...ROW, categories: ['factual-correctness'] };
const INVESTIGATION = { questionKey: 'Ejt4I3JOPmor', cause: 'odd-review', sameObjective: true, explanation: 'The setup names the order.', fix: '' };

test('two reviews that agree and do not fail are agreed', () => {
    const { status, conflicts } = compareReviews(ROW, ROW);

    assert.deepEqual([status, conflicts], ['agreed', []]);
});

test('a comparison holds the answers, the objectives and the failures of both reviews', () => {
    const { first, second } = compareReviews(FAILS, OTHER);

    assert.deepEqual([first, second], [
        { selectedAnswer: 'D', selectedSlot: 'c', agreesWithKey: true, verdict: 'reword', inferredObjective: 'Diagnose shared state.', contextFailures: [FAILURE], missingFacts: [] },
        { selectedAnswer: 'B', selectedSlot: 'b', agreesWithKey: false, verdict: 'reword', inferredObjective: 'Diagnose shared state.', contextFailures: [], missingFacts: [] },
    ]);
});

test('different answers start an investigation', () => {
    const { status, conflicts } = compareReviews(OTHER, ROW);

    assert.deepEqual([status, conflicts], ['to-investigate', ['the reviewers chose different answers']]);
});

test('two reviews that agree on an answer that is not the key start an investigation', () => {
    const { status, conflicts } = compareReviews(OTHER, OTHER);

    assert.deepEqual([status, conflicts], ['to-investigate', ['both reviewers chose an answer that is not the key']]);
});

test('a question that one review fails is not blocked', () => {
    const { status, conflicts } = compareReviews(FAILS, ROW);

    assert.deepEqual([status, conflicts], ['to-investigate', ['one review fails the question, and one does not']]);
});

test('a question that both reviews fail is blocked', () => {
    const { status, conflicts } = compareReviews(FAILS, FAILS);

    assert.deepEqual([status, conflicts], ['blocked', []]);
});

test('two reviews that fail a question for different answers start an investigation', () => {
    const { status, conflicts } = compareReviews(FAILS, { ...OTHER, contextFailures: [FAILURE] });

    assert.deepEqual([status, conflicts], ['to-investigate', ['the reviewers chose different answers']]);
});

test('an open conflict on a question that both reviews fail goes to the user, and a cleared one stays blocked', () => {
    const otherFails = { ...OTHER, contextFailures: [FAILURE] };

    const statuses = ['open', 'odd-review'].map(cause => compareReviews(FAILS, otherFails, { ...INVESTIGATION, cause }).status);

    assert.deepEqual(statuses, ['for-the-user', 'blocked']);
});

test('an investigation does not clear a question that both reviews fail', () => {
    const { status } = compareReviews(FAILS, FAILS, INVESTIGATION);

    assert.equal(status, 'blocked');
});

test('one escalate verdict and two escalate verdicts start an investigation', () => {
    const escalated = { ...ROW, verdict: 'escalate' };

    const conflicts = [compareReviews(escalated, ROW), compareReviews(escalated, escalated)].map(one => [one.status, one.conflicts]);

    assert.deepEqual(conflicts, [['to-investigate', ['one verdict is escalate']], ['to-investigate', ['both verdicts are escalate']]]);
});

test('reviewers that agree do not clear a factual defect that the first or the second one states', () => {
    const conflicts = [compareReviews(FACTUAL, ROW), compareReviews(ROW, FACTUAL)].map(one => [one.status, one.conflicts]);

    assert.deepEqual(conflicts, [['to-investigate', ['a review states a factual defect']], ['to-investigate', ['a review states a factual defect']]]);
});

test('the cause of an investigation decides the status', () => {
    const causes = ['fact-missing', 'two-defensible-answers', 'factual-defect', 'evidence-unknown-to-reviewer', 'answer-given-away', 'odd-review', 'open'];

    const statuses = causes.map(cause => compareReviews(OTHER, ROW, { ...INVESTIGATION, cause }).status);

    assert.deepEqual(statuses, ['blocked', 'blocked', 'blocked', 'blocked', 'blocked', 'cleared', 'for-the-user']);
});

test('an investigation that blocks a question names the fix', () => {
    const problems = ['fact-missing', 'evidence-unknown-to-reviewer', 'open'].map(cause => investigationProblems({ ...INVESTIGATION, cause }, ROW));

    assert.deepEqual(problems, [['investigation blocks the question, and names no fix'], ['investigation blocks the question, and names no fix'], []]);
});

test('an investigation does not clear a question with two objectives', () => {
    const problems = ['odd-review', 'open'].map(cause => investigationProblems({ ...INVESTIGATION, cause, sameObjective: false }, ROW));

    assert.deepEqual(problems, [['investigation clears the question, and the two reviewers read two objectives'], []]);
});

test('an investigation of a different question or with an unknown cause is a problem', () => {
    const problems = [{ questionKey: 'other' }, { cause: 'bad luck' }].flatMap(fields => investigationProblems({ ...INVESTIGATION, ...fields }, ROW));

    assert.deepEqual(problems, [
        "investigation.questionKey is 'other', and the question has 'Ejt4I3JOPmor'",
        "investigation.cause is 'bad luck', not one of 'fact-missing', 'two-defensible-answers', 'factual-defect', " +
        "'evidence-unknown-to-reviewer', 'answer-given-away', 'odd-review', 'open'",
    ]);
});

const PARENT = mkdtempSync(join(tmpdir(), 'second-review-folders-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

const save = (root, path, value) => writeFileSync(join(root, path), JSON.stringify(value));

function runScript(script, root) {
    const { status, stdout, stderr } = spawnSync(process.execPath, [script, root], { encoding: 'utf8' });
    return { status, stdout, stderr };
}

/** A folder with two recorded reviews. The key of #3 is D, as the review says. The key of #4 is A. */
function recordedFolder() {
    const root = mkdtempSync(join(PARENT, 'folder-'));
    for (const name of ['reviews', 'second-reviews', 'investigations']) mkdirSync(join(root, name));
    const slots = { A: 'a', B: 'b', C: 'e', D: 'c' };
    save(root, 'blind.json', { bank: 'demo-questions', file: 'junior.ts', seed: '7', questions: [
        { position: 3, questionKey: 'third', question: 'Why?', answers: [] }, { position: 4, questionKey: 'fourth', question: 'Why?', answers: [] },
    ] });
    save(root, 'key.json', { questions: [
        { position: 3, questionKey: 'third', slots, correct: 'D', tags: [] },
        { position: 4, questionKey: 'fourth', slots: { ...slots, A: 'c', D: 'a' }, correct: 'A', tags: [] },
    ] });
    save(root, 'reviews/3.json', { ...VALID, questionKey: 'third' });
    save(root, 'reviews/4.json', { ...VALID, questionKey: 'fourth' });
    runScript(REVEAL, root);
    return root;
}

test('reveal-reviews.mjs names only the question that needs a second review', () => {
    const { stdout } = runScript(REVEAL, recordedFolder());

    assert.match(stdout, /1 question\(s\) need a second review\n {2}#4: the answer is not the key\n$/);
});

test('the script asks for the second review of the conflicting question only', () => {
    const root = recordedFolder();

    const { status, stderr } = runScript(SCRIPT, root);

    assert.deepEqual([status, stderr], [1, `${join(root, 'second-reviews', '4.json')}: does not exist\n`]);
});

test('the script fails until a conflict has an investigation, and then gives an open one to the user', () => {
    const root = recordedFolder();
    save(root, 'second-reviews/4.json', { ...VALID, questionKey: 'fourth' });

    const before = runScript(SCRIPT, root);
    save(root, 'investigations/4.json', { ...INVESTIGATION, questionKey: 'fourth', cause: 'open' });
    const after = runScript(SCRIPT, root);
    const { results } = JSON.parse(readFileSync(join(root, 'second-results.json'), 'utf8'));

    assert.deepEqual([before.status, after.status, results.map(row => [row.position, row.status])], [1, 0, [[4, 'for-the-user']]]);
    const handover = after.stdout.split('\n').filter(line => line.includes('give the user'));
    assert.deepEqual(handover, [`      give the user ${join(root, 'reviews', '4.json')} and ${join(root, 'second-reviews', '4.json')}`]);
});

test('the script refuses an investigation that does not fit its schema', () => {
    const root = recordedFolder();
    save(root, 'second-reviews/4.json', { ...VALID, questionKey: 'fourth' });
    save(root, 'investigations/4.json', { ...INVESTIGATION, questionKey: 'fourth', cause: 'fact-missing' });

    const { status, stderr } = runScript(SCRIPT, root);

    assert.deepEqual([status, stderr], [1, `${join(root, 'investigations', '4.json')}: investigation blocks the question, and names no fix\n`]);
});

test('the script refuses an investigation of a question with no second review', () => {
    const root = recordedFolder();
    save(root, 'second-reviews/4.json', { ...VALID, questionKey: 'fourth' });
    save(root, 'investigations/3.json', { ...INVESTIGATION, questionKey: 'third', cause: 'factual-defect', fix: 'Change the key.' });

    const { status, stderr } = runScript(SCRIPT, root);

    assert.deepEqual([status, stderr], [1, `${join(root, 'investigations', '3.json')}: this question has no second review, so nothing reads the investigation\n`]);
});

test('the script prints a missing fact that does not change the answer', () => {
    const root = recordedFolder();
    const missing = { text: 'The version.', kind: 'missing', changesAnswer: false, resolvedBy: 'Name it.' };
    save(root, 'second-reviews/4.json', { ...VALID, questionKey: 'fourth', assumptions: [missing] });

    const { stdout } = runScript(SCRIPT, root);

    assert.match(stdout, /missing, and the answer stays: The version\. Resolved by: Name it\./);
});

test('the script refuses to run before the first reviews are recorded', () => {
    const root = recordedFolder();
    rmSync(join(root, 'results.json'));

    const { status, stderr } = runScript(SCRIPT, root);

    assert.equal(status, 1);
    assert.match(stderr, /results\.json: does not exist\. Run reveal-reviews\.mjs first/);
});
