import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { defending, defense, VALID } from './review.fixture.mjs';
import { clearedReview, compareScores, rubricProblems, scoreOf } from './score-reviews.mjs';

const SCRIPT = fileURLToPath(new URL('./score-reviews.mjs', import.meta.url));
const REVEAL = fileURLToPath(new URL('./reveal-reviews.mjs', import.meta.url));
const COMPARE = fileURLToPath(new URL('./compare-reviews.mjs', import.meta.url));
const RUBRIC = JSON.parse(readFileSync(new URL('../../../../docs/question-quality/rubric.json', import.meta.url), 'utf8'));
const ROW = { position: 3, questionKey: 'one', agreesWithKey: true, selectedAnswer: 'D', verdict: 'keep', contextFailures: [] };
const PASSES = { questionKey: 'one', passes: true, flags: [], overstated: [], notes: [] };
const finding = (category, severity, explanation = 'It is wrong.') => ({ part: 'setup', category, severity, explanation, recommendation: 'Name it.' });
const score = (review = {}, { row = {}, scope = PASSES } = {}) => scoreOf({ row: { ...ROW, ...row }, review: { ...VALID, ...review }, correct: 'D', scope }, RUBRIC);
const lost = ({ dimensions }) => dimensions.filter(one => one.points < one.of).map(one => [one.name, one.points, one.reasons]);

test('a question with no finding gets 100, with the version of the rubric', () => {
    const result = score();

    assert.equal(result.score, 100);
    assert.equal(result.rubricVersion, 'rubric-3');
    assert.deepEqual(lost(result), []);
});

test('each lost point has the reason of its finding', () => {
    const result = score({ findings: [finding('comprehension', 'minor', 'A term is hard.'), finding('distractor-quality', 'major', 'Nobody picks two of them.')] });

    assert.equal(result.score, 90);
    assert.deepEqual(lost(result), [
        ['Question clarity', 16, ['minor: setup: A term is hard. Fix: Name it.']],
        ['Distractor quality', 4, ['major: setup: Nobody picks two of them. Fix: Name it.']],
    ]);
});

test('the worst finding of a dimension takes its points one time, and each reason stays', () => {
    const result = score({ findings: [finding('comprehension', 'minor', 'First.'), finding('brevity', 'major', 'Second.')] });

    assert.equal(result.score, 88);
    assert.deepEqual(lost(result), [['Question clarity', 8, ['minor: setup: First. Fix: Name it.', 'major: setup: Second. Fix: Name it.']]]);
});

test('an answer that is not the key takes each point for one defensible answer', () => {
    const result = score({}, { row: { agreesWithKey: false, selectedAnswer: 'A' } });

    assert.equal(result.score, 80);
    assert.deepEqual(lost(result), [['Exactly one defensible answer', 0, ['blocker: The blind reviewer chose A, and the key is D.']]]);
});

test('a second defensible answer and a missing fact take points with no finding', () => {
    const result = score({
        answerDefenses: defending(defense('B', 'defensible', { reason: 'B is true also.' })),
        assumptions: [{ text: 'The API is new.', kind: 'missing', changesAnswer: true, resolvedBy: 'The cutoff.' }],
    });

    assert.deepEqual(lost(result), [
        ['Sufficient context', 6, ['major: assumption-missing: The API is new.']],
        ['Exactly one defensible answer', 8, ['major: second-answer: B: B is true also.']],
    ]);
});

test('a hidden study result and a giveaway take points with no finding', () => {
    const result = score({
        assumptions: [{ text: 'One partner scored higher.', kind: 'study-result', changesAnswer: true, resolvedBy: 'The scores.' }],
        giveaways: [{ kind: 'leaked-key', explanation: 'The setup says it.', resolvedBy: 'Delete it.' }],
    });

    assert.deepEqual(lost(result), [
        ['Sufficient context', 6, ['major: study-result-hidden: One partner scored higher.']],
        ['Resistance to guesses', 2, ['major: answer-given-away: leaked-key: The setup says it.']],
    ]);
});

test('a deduction from the stated facts that needs no knowledge takes no points', () => {
    assert.equal(score({ solutionMethod: 'stated-facts', assumedKnowledge: [] }).score, 100);
});

test('a flag of the evidence scope review takes points for the evidence', () => {
    const scope = { ...PASSES, flags: [{ aspect: 'population', standing: 'wider', explanation: 'Only students.' }], notes: [{ kind: 'cause', explanation: 'A little.' }] };

    assert.deepEqual(lost(score({}, { scope })), [['Evidence alignment', 6, [
        "major: population of the question against its evidence, 'wider': Only students.",
        'minor: The question overstates the evidence a little (cause): A little.',
    ]]]);
});

test('a question with no evidence scope review gets no points for the evidence, and says so', () => {
    const result = scoreOf({ row: ROW, review: VALID, correct: 'D', scope: undefined }, RUBRIC);

    assert.equal(result.score, 85);
    assert.equal(result.dimensions.find(one => one.name === 'Evidence alignment').isUnmeasured, true);
});

test('the rubric fails when its points do not sum to 100', () => {
    const dimensions = RUBRIC.dimensions.map(one => one.name === 'Natural language' ? { ...one, points: 6 } : one);

    assert.deepEqual(rubricProblems({ ...RUBRIC, dimensions }), ['the points sum to 101, not to 100']);
});

test('the rubric fails when a category of a review has no dimension', () => {
    const dimensions = RUBRIC.dimensions.map(one => one.name === 'Question clarity' ? { ...one, categories: ['comprehension'] } : one);

    assert.deepEqual(rubricProblems({ ...RUBRIC, dimensions }), ["the category 'brevity' is not in exactly one dimension"]);
});

const recordOf = (scores, fields = {}) => ({ rubricVersion: 'rubric-3', promptVersion: 'reviewer-brief-9', scores, ...fields });

test('a comparison leaves out a dimension that one side did not measure', () => {
    const then = scoreOf({ row: ROW, review: { ...VALID, findings: [finding('comprehension', 'major')] }, correct: 'D', scope: undefined }, RUBRIC);

    assert.deepEqual(compareScores(recordOf([then]), recordOf([score()])).changes, [
        { position: 3, before: 73, after: 85, of: 85, changed: ['Question clarity 8 to 20'], notCompared: ['Evidence alignment, because one side has no review of it'] },
    ]);
});

test('a comparison of two rubric versions is refused', () => {
    const { problems, changes } = compareScores(recordOf([score()], { rubricVersion: 'rubric-0' }), recordOf([score()]));

    assert.deepEqual(problems, ['the rubricVersion differs: rubric-0 and rubric-3. Score both again with one version.']);
    assert.equal(changes, undefined);
});

test('a comparison leaves out the evidence when the versions of its brief differ', () => {
    const overstated = score({}, { scope: { ...PASSES, overstated: [{ kind: 'cause', explanation: 'It is a link.' }] } });
    const [change] = compareScores(recordOf([score()], { scopePromptVersion: 'brief-1' }), recordOf([overstated], { scopePromptVersion: 'brief-2' })).changes;

    assert.deepEqual([change.before, change.after, change.of], [85, 85, 85]);
    assert.deepEqual(change.notCompared, ['Evidence alignment, because the two sides have brief-1 and brief-2']);
});

test('a comparison names each question that only one side holds', () => {
    const at = position => ({ ...score(), position });

    assert.deepEqual(compareScores(recordOf([at(1), at(2)]), recordOf([at(2), at(4)])).unpaired, [{ position: 1, side: 'before' }, { position: 4, side: 'after' }]);
});

test('a review that an investigation rejected takes no points', () => {
    const finding = { category: 'factual-correctness', severity: 'blocker' };
    const odd = { row: { ...ROW, agreesWithKey: false }, review: { name: 'odd', findings: [finding] } };
    const clean = { row: ROW, review: { name: 'clean', findings: [] } };

    assert.equal(clearedReview(odd, clean).review.name, 'clean');
    assert.deepEqual(clearedReview({ ...odd, row: ROW }, clean), { row: { ...ROW, agreesWithKey: true }, review: { name: 'odd', findings: [] } });
});

let folder;

beforeEach(() => {
    folder = mkdtempSync(join(tmpdir(), 'score-reviews-'));
    mkdirSync(join(folder, 'reviews'));
    const question = { position: 3, questionKey: VALID.questionKey, setup: '', question: 'Why?', answers: [] };
    writeFileSync(join(folder, 'blind.json'), JSON.stringify({ bank: 'demo-questions', file: 'junior.ts', seed: '7', questions: [question] }));
    writeFileSync(join(folder, 'key.json'), JSON.stringify({ questions: [{ position: 3, questionKey: VALID.questionKey, slots: { A: 'e', B: 'b', C: 'a', D: 'c' }, correct: 'D', tags: [] }] }));
    writeFileSync(join(folder, 'reviews', '3.json'), JSON.stringify(VALID));
    spawnSync(process.execPath, [REVEAL, folder]);
});

afterEach(() => rmSync(folder, { recursive: true, force: true }));

test('the command writes scores.json, and refuses to compare it with another version', () => {
    const other = join(folder, 'other');
    mkdirSync(other);
    const run = spawnSync(process.execPath, [SCRIPT, folder], { encoding: 'utf8' });
    const record = JSON.parse(readFileSync(join(folder, 'scores.json'), 'utf8'));
    writeFileSync(join(other, 'scores.json'), JSON.stringify({ ...record, rubricVersion: 'rubric-0' }));

    const compared = spawnSync(process.execPath, [SCRIPT, '--compare', other, folder], { encoding: 'utf8' });

    assert.equal(run.status, 0);
    assert.equal(record.scores[0].score, 85);
    assert.equal(compared.status, 1);
    assert.match(compared.stderr, /the rubricVersion differs/);
});

test('the command refuses a scope folder with no result, and keeps scores.json', () => {
    writeFileSync(join(folder, 'scores.json'), 'earlier');
    const { status, stderr } = spawnSync(process.execPath, [SCRIPT, folder, '--scope', join(folder, 'typo')], { encoding: 'utf8' });

    assert.equal(status, 1);
    assert.match(stderr, /scope-results\.json: holds no result for a question/);
    assert.equal(readFileSync(join(folder, 'scores.json'), 'utf8'), 'earlier');
});

test('scores.json names the version of the evidence scope brief', () => {
    const scope = join(folder, 'scope');
    mkdirSync(scope);
    writeFileSync(join(scope, 'scope-results.json'), JSON.stringify({ promptVersion: 'evidence-scope-brief-2', results: [{ ...PASSES, questionKey: VALID.questionKey }] }));
    spawnSync(process.execPath, [SCRIPT, folder]);
    const record = JSON.parse(readFileSync(join(folder, 'scores.json'), 'utf8'));

    assert.deepEqual([record.scopePromptVersion, record.scores[0].score], ['evidence-scope-brief-2', 100]);
});

test('a conflict that an investigation cleared gives the points of the review that counts', () => {
    const investigation = { questionKey: VALID.questionKey, cause: 'odd-review', sameObjective: true, explanation: 'The first reader misread it.', fix: '' };
    for (const name of ['second-reviews', 'investigations']) mkdirSync(join(folder, name));
    writeFileSync(join(folder, 'reviews', '3.json'), JSON.stringify({ ...VALID, selectedAnswer: 'B', answerDefenses: defending(defense('B', 'defensible'), defense('D')), strongestCompetitor: 'D' }));
    writeFileSync(join(folder, 'second-reviews', '3.json'), JSON.stringify(VALID));
    writeFileSync(join(folder, 'investigations', '3.json'), JSON.stringify(investigation));
    for (const script of [REVEAL, COMPARE, SCRIPT]) assert.equal(spawnSync(process.execPath, [script, folder]).status, 0);

    assert.equal(JSON.parse(readFileSync(join(folder, 'scores.json'), 'utf8')).scores[0].score, 85);
});
