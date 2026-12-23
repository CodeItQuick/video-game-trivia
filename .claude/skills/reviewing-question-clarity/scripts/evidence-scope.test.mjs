import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { ASPECTS, evidenceOf, OVERSTATEMENTS, scopeProblems, scopeQuestion, scopeResults } from './evidence-scope.mjs';

const SCRIPT = fileURLToPath(new URL('./evidence-scope.mjs', import.meta.url));
const REVIEWED = fileURLToPath(new URL('../../../../docs/question-quality/fixtures/reviewed-questions.ts', import.meta.url));

const CLAIM = {
    id: 'demo_area-1', claim: 'Reviewers miss defects in large changes', grade: 'moderate', boundary: 'One company',
    sources: [4], questions: [{ file: 'junior.ts', index: 2, role: 'key', raw: 'junior.ts#2:key' }],
};
const FOLKLORE = {
    id: 'demo_area-2', claim: 'A second reader finds everything', grade: 'folklore', boundary: '',
    sources: [], questions: [{ file: 'junior.ts', index: 2, role: 'distractor', raw: 'junior.ts#2:distractor' }],
};
const claimsOf = area => (area === 'demo_area' ? [CLAIM, FOLKLORE] : []);
const RAW = { setup: 'The change is large.', question: 'What is likely?', a: 'one', b: 'two', c: 'Missed defects', e: 'four', explanation: 'Because.' };
const QUESTION = { position: 2, questionKey: 'second', claims: [{ id: 'demo_area-1' }] };

const matching = aspect => ({ aspect, inQuestion: 'A large change', inEvidence: 'Large changes', standing: 'match', explanation: 'The same.', suggestedFix: '' });
const unstated = kind => ({ kind, inQuestion: 'Reviewers miss defects', inEvidence: 'Reviewers missed defects', severity: 'none', explanation: 'The same.', suggestedFix: '' });
const MATCH = {
    questionKey: 'second',
    promptVersion: 'evidence-scope-brief-2',
    checks: ASPECTS.map(matching),
    design: { kind: 'observational', basis: 'One company' },
    overstatements: OVERSTATEMENTS.map(unstated),
};
const withCheck = fields => ({ ...MATCH, checks: MATCH.checks.map(one => (one.aspect === fields.aspect ? { ...one, ...fields } : one)) });
const withOverstatement = fields => ({ ...MATCH, overstatements: MATCH.overstatements.map(one => (one.kind === fields.kind ? { ...one, ...fields } : one)) });
const WIDER = withCheck({ aspect: 'population', standing: 'wider', explanation: 'The study read one company.', suggestedFix: 'Name the company.' });
const CAUSE = withOverstatement({ kind: 'cause', severity: 'material', explanation: 'An association is stated as a cause.', suggestedFix: 'Say what the study found.' });

const folders = [];
after(() => folders.forEach(folder => rmSync(folder, { recursive: true, force: true })));

function newFolder() {
    const folder = mkdtempSync(join(tmpdir(), 'evidence-scope-'));
    folders.push(folder);
    return folder;
}

const run = (...given) => spawnSync(process.execPath, ['--no-warnings', SCRIPT, ...given], { encoding: 'utf8' });

function preparedFolder() {
    const folder = newFolder();
    const prepared = run('--prepare', REVIEWED, '--out', folder, '--only', '8');
    assert.equal(prepared.status, 0, prepared.stderr);
    return folder;
}

const answer = (folder, review) => writeFileSync(join(folder, 'scope-reviews/8.json'), JSON.stringify({ ...review, questionKey: 'bnElw15Ba1W9' }));

test('the claims of the intent are the evidence of a question', () => {
    const raw = { ...RAW, intent: { evidenceClaimIds: ['demo_area-1'] } };

    const evidence = evidenceOf(raw, 'other-questions/mid.ts#9', claimsOf);

    assert.deepEqual(evidence, { claims: [CLAIM], problems: [] });
});

test('a question with no claim in its intent gets the ledger rows that key it, and no folklore row', () => {
    const evidence = evidenceOf(RAW, 'demo-area-questions/junior.ts#2', claimsOf);

    assert.deepEqual(evidence, { claims: [CLAIM], problems: [] });
});

test('the source of a fixture wins over the place of the fixture', () => {
    const raw = { ...RAW, source: 'domain/src/demo-area-questions/junior.ts#2' };

    const evidence = evidenceOf(raw, 'fixtures/reviewed-questions.ts#1', claimsOf);

    assert.deepEqual(evidence.claims.map(one => one.id), ['demo_area-1']);
});

test('the question before the referenced one has no claim, because the index of a reference starts at 1', () => {
    const evidence = evidenceOf(RAW, 'demo-area-questions/junior.ts#1', claimsOf);

    assert.deepEqual(evidence, { claims: [], problems: [] });
});

test('an unknown claim and a claim with no source are problems', () => {
    const raw = { ...RAW, intent: { evidenceClaimIds: ['demo_area-9', 'demo_area-2'] } };

    const evidence = evidenceOf(raw, 'demo-area-questions/junior.ts#2', claimsOf);

    assert.deepEqual(evidence.problems, ["the claim 'demo_area-9' is not in a ledger", "the claim 'demo_area-2' names no source"]);
});

test('the reviewer sees the key and the boundary, and not the explanation', () => {
    const question = scopeQuestion(2, { ...RAW, id: 'Ejt4I3JOPmor' }, [CLAIM]);

    assert.deepEqual(question, {
        position: 2,
        questionKey: 'Ejt4I3JOPmor',
        setup: 'The change is large.',
        question: 'What is likely?',
        correctAnswer: 'Missed defects',
        wrongAnswers: ['one', 'two', 'four'],
        claims: [{ id: 'demo_area-1', claim: 'Reviewers miss defects in large changes', grade: 'moderate', boundary: 'One company' }],
    });
});

test('a review of the six aspects and the five overstatements has no problem', () => {
    assert.deepEqual(scopeProblems(MATCH, QUESTION), []);
});

test('a review with a missing aspect, a wrong key or no fix is refused', () => {
    const fiveAspects = { ...MATCH, checks: MATCH.checks.slice(1) };
    const otherKey = { ...MATCH, questionKey: 'third' };
    const noFix = withCheck({ aspect: 'outcome', standing: 'different' });

    const problems = [fiveAspects, otherKey, noFix].flatMap(review => scopeProblems(review, QUESTION));

    assert.deepEqual(problems, [
        "review.checks has 'conditions,outcome,direction,limits,certainty', not each of 'population,conditions,outcome,direction,limits,certainty' one time",
        "review.questionKey is 'third', and the question has 'second'",
        'review names no fix for the outcome, which is different',
    ]);
});

test('a review with a missing overstatement, or a material one with no fix, is refused', () => {
    const fourWays = { ...MATCH, overstatements: MATCH.overstatements.slice(1) };
    const noFix = withOverstatement({ kind: 'diagnosis', severity: 'material' });

    const problems = [fourWays, noFix].flatMap(review => scopeProblems(review, QUESTION));

    assert.deepEqual(problems, [
        "review.overstatements has 'individual,likelihood,diagnosis,generalization', not each of 'cause,individual,likelihood,diagnosis,generalization' one time",
        'review names no fix for the diagnosis, which is material',
    ]);
});

test('a review with a minor overstatement and no fix is refused', () => {
    const review = withOverstatement({ kind: 'likelihood', severity: 'minor' });

    assert.deepEqual(scopeProblems(review, QUESTION), ['review names no fix for the likelihood, which is minor']);
});

test('a review with a design that is not one of the five is refused', () => {
    const review = { ...MATCH, design: { kind: 'survey', basis: 'One company' } };

    assert.deepEqual(scopeProblems(review, QUESTION), ["review.design.kind is 'survey', not one of 'experimental', 'observational', 'benchmark', 'mixed', 'unknown'"]);
});

test('a material overstatement fails a question whose six aspects match', () => {
    const [row] = scopeResults([QUESTION], { 2: CAUSE });

    assert.equal(row.passes, false);
    assert.deepEqual(row.overstated.map(one => one.kind), ['cause']);
});

test('a minor overstatement is a note, and the question passes', () => {
    const minor = withOverstatement({ kind: 'likelihood', severity: 'minor', suggestedFix: 'Say "usually".' });

    const [row] = scopeResults([QUESTION], { 2: minor });

    assert.equal(row.passes, true);
    assert.deepEqual(row.notes.map(one => one.kind), ['likelihood']);
});

test('the result names the design of the research', () => {
    const [row] = scopeResults([QUESTION], { 2: MATCH });

    assert.deepEqual(row.design, { kind: 'observational', basis: 'One company' });
});

test('a question that is wider than its evidence fails, and a match passes', () => {
    const rows = [WIDER, MATCH].flatMap(review => scopeResults([QUESTION], { 2: review }));

    assert.deepEqual(rows.map(row => row.passes), [false, true]);
    assert.deepEqual(rows[0].flags.map(one => one.aspect), ['population']);
});

test('--prepare gives the fixture its ledger claim, and writes no file of the blind review', () => {
    const folder = preparedFolder();

    const { questions } = JSON.parse(readFileSync(join(folder, 'scope.json'), 'utf8'));

    assert.deepEqual(questions.map(one => [one.questionKey, one.correctAnswer, one.claims[0].id]), [['bnElw15Ba1W9', 'Stale assertions', 'ai_code_review-69']]);
    assert.deepEqual(readdirSync(folder).toSorted(), ['scope-reviews', 'scope.json']);
});

test('the check exits 1 with the reason for a question outside its evidence', () => {
    const folder = preparedFolder();
    answer(folder, WIDER);

    const checked = run(folder);

    assert.equal(checked.stdout,
        '#8  fails  ai_code_review-69  observational\n' +
        '      population is wider: The study read one company. Fix: Name the company.\n' +
        '1 question(s) reviewed, 1 outside the evidence, 0 only overstated, 0 with no claim\n');
    assert.equal(checked.status, 1);
});

test('the check exits 0 for a question inside its evidence', () => {
    const folder = preparedFolder();
    answer(folder, MATCH);

    const checked = run(folder);

    assert.equal(checked.stdout, '#8  passes  ai_code_review-69  observational\n1 question(s) reviewed, 0 outside the evidence, 0 only overstated, 0 with no claim\n');
    assert.equal(checked.status, 0);
});

test('the check exits 1 with the reason for a material overstatement', () => {
    const folder = preparedFolder();
    answer(folder, CAUSE);

    const checked = run(folder);

    assert.equal(checked.stdout,
        '#8  fails  ai_code_review-69  observational\n' +
        '      cause is overstated, material: An association is stated as a cause. Fix: Say what the study found.\n' +
        '1 question(s) reviewed, 0 outside the evidence, 1 only overstated, 0 with no claim\n');
    assert.equal(checked.status, 1);
});

test('the check exits 0 for a minor overstatement, and prints it', () => {
    const folder = preparedFolder();
    answer(folder, withOverstatement({ kind: 'likelihood', severity: 'minor', explanation: 'It says "will".', suggestedFix: 'Say "usually".' }));

    const checked = run(folder);

    assert.equal(checked.stdout,
        '#8  passes  ai_code_review-69  observational\n' +
        '      likelihood is overstated, minor: It says "will". Fix: Say "usually".\n' +
        '1 question(s) reviewed, 0 outside the evidence, 0 only overstated, 0 with no claim\n');
    assert.equal(checked.status, 0);
});

test('the check exits 1 while a review is missing, and writes no result', () => {
    const folder = preparedFolder();

    const checked = run(folder);

    assert.match(checked.stderr, /8\.json: does not exist/);
    assert.equal(checked.status, 1);
    assert.deepEqual(readdirSync(folder).toSorted(), ['scope-reviews', 'scope.json']);
});

test('--prepare refuses a folder that holds reviews, and a position that the bank does not have', () => {
    const folder = preparedFolder();
    answer(folder, MATCH);

    const again = run('--prepare', REVIEWED, '--out', folder, '--only', '8');
    const unknown = run('--prepare', REVIEWED, '--out', newFolder(), '--only', '11');

    assert.match(again.stderr, /holds the reviews of an earlier run/);
    assert.match(unknown.stderr, /does not have: 11/);
    assert.deepEqual([again.status, unknown.status], [1, 1]);
});

test('the command refuses --only with no positions, and prepares nothing', () => {
    const folder = newFolder();

    const prepared = run('--prepare', REVIEWED, '--out', folder, '--only');

    assert.match(prepared.stderr, /^usage: /);
    assert.equal(prepared.status, 1);
    assert.deepEqual(readdirSync(folder), []);
});
