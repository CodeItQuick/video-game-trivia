import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { defending, defense, VALID } from './review.fixture.mjs';
import { CRITICAL, overlapDefects, RUBRIC, verdictOf } from './verdict-reviews.mjs';

const SCRIPT = fileURLToPath(new URL('./verdict-reviews.mjs', import.meta.url));
const REVEAL = fileURLToPath(new URL('./reveal-reviews.mjs', import.meta.url));
const COMPARE = fileURLToPath(new URL('./compare-reviews.mjs', import.meta.url));
const ROW = { position: 3, questionKey: 'one', agreesWithKey: true, selectedAnswer: 'D', verdict: 'keep', contextFailures: [], categories: [], seriousCategories: [], intentFindings: [] };
const scored = score => ({ score, dimensions: [{ name: 'Distractor quality', points: 8, of: 10, reasons: ['minor: answer A: Nobody picks it.'] }] });
const failure = reason => ({ reason, text: 'A fact.', resolvedBy: 'The date.' });
const blocked = (reasons, investigation) => ({ status: 'blocked', conflicts: [], first: { contextFailures: reasons.map(failure) }, second: { contextFailures: reasons.map(failure) }, investigation });
const investigation = cause => ({ cause, explanation: 'The study says less.', fix: 'Change the key.' });
const verdict = (score, others = {}) => verdictOf({ row: ROW, score: scored(score), ...others }, RUBRIC);
const kindsOf = result => result.critical.map(one => one.kind);

for (const [score, expected, why] of [
    [100, 'keep', 'The score is 100 of 100, and that gives keep.'],
    [90, 'keep', 'The score is 90 of 100, and that gives keep.'],
    [89.9, 'keep', 'The score is 89.9 of 100, and that gives keep with small improvements.'],
    [80, 'keep', 'The score is 80 of 100, and that gives keep with small improvements.'],
    [79.9, 'reword', 'The score is 79.9 of 100, and that gives reword. The blind reviewer said keep.'],
    [70, 'reword', 'The score is 70 of 100, and that gives reword. The blind reviewer said keep.'],
    [69.9, 'replace', 'The score is 69.9 of 100, and that gives replace. The blind reviewer said keep.'],
]) {
    test(`a score of ${score} gives ${expected}, with the reason`, () => {
        const result = verdict(score);

        assert.equal(result.verdict, expected);
        assert.equal(result.why, why);
        assert.deepEqual(result.improvements, ['Distractor quality: minor: answer A: Nobody picks it.']);
    });
}

const scope = (fields = {}) => ({ flags: [], overstated: [], notes: [], ...fields });
const flag = (aspect, standing) => ({ aspect, standing, explanation: 'No.', suggestedFix: 'Yes.' });

for (const [name, others, kind, expected] of [
    ['two blind reviews that defend a second answer', { second: blocked(['second-answer']) }, 'two-defensible-answers', 'reword'],
    ['two blind reviews that defend no answer', { second: blocked(['no-answer']) }, 'no-defensible-answer', 'reword'],
    ['an investigation that finds a wrong key', { second: blocked([], investigation('factual-defect')) }, 'key-is-wrong', 'replace'],
    ['two blind reviews with a missing fact', { second: blocked(['assumption-missing']) }, 'context-missing', 'reword'],
    ['two blind reviews that need a hidden study result', { second: blocked(['study-result-hidden']) }, 'hidden-study-result', 'reword'],
    ['an investigation that finds a key that only the study shows', { second: blocked([], investigation('evidence-unknown-to-reviewer')) }, 'hidden-study-result', 'reword'],
    ['an objective review that finds a hidden study result', { objective: { flags: [{ kind: 'research-trivia', explanation: 'No.', suggestedFix: 'Yes.' }] } }, 'hidden-study-result', 'reword'],
    ['two blind reviews that see a giveaway', { second: blocked(['answer-given-away']) }, 'answer-given-away', 'reword'],
    ['an investigation that finds a giveaway', { second: blocked([], investigation('answer-given-away')) }, 'answer-given-away', 'reword'],
    ['evidence with the other direction', { scope: scope({ flags: [flag('direction', 'different')] }) }, 'evidence-contradicts-key', 'replace'],
    ['a population that is wider than the evidence', { scope: scope({ flags: [flag('population', 'wider')] }) }, 'research-misstated', 'reword'],
    ['a material overstatement', { scope: scope({ overstated: [{ kind: 'cause', explanation: 'No.', suggestedFix: 'Yes.' }] }) }, 'research-misstated', 'reword'],
    ['answers whose ranges overlap', { overlaps: [{ kind: 'numeric-ranges-overlap', reason: 'QQ002' }] }, 'numeric-ranges-overlap', 'reword'],
    ['an explanation that contradicts the key', { explanation: { failures: [{ check: 'agrees-with-key', reason: 'No.', suggestedFix: 'Yes.' }] } }, 'explanation-contradicts-key', 'reword'],
    ['a premise that only the explanation gives', { explanation: { failures: [{ check: 'adds-no-premise', reason: 'No.', suggestedFix: 'Yes.' }] } }, 'premise-not-disclosed', 'reword'],
    ['an explanation that belongs to other words', { explanation: { failures: [{ check: 'agrees-with-text', reason: 'No.', suggestedFix: 'Yes.' }] } }, 'explanation-contradicts-key', 'reword'],
    ['a cause that the explanation invents', { explanation: { failures: [{ check: 'adds-no-cause', reason: 'No.', suggestedFix: 'Yes.' }] } }, 'premise-not-disclosed', 'reword'],
    ['an objective that is not the written one', { objective: { flags: [{ kind: 'different-concept', explanation: 'No.', suggestedFix: 'Yes.' }] } }, 'different-objective', 'reword'],
]) {
    test(`${name} overrides 100 points`, () => {
        const result = verdict(100, others);

        assert.equal(result.verdict, expected);
        assert.deepEqual([...new Set(kindsOf(result))], [kind]);
        assert.match(result.why, new RegExp(`A critical defect overrides the score: ${kind}\\.`));
    });
}

const clarityScore = points => ({ score: 80 + points, dimensions: [{ name: 'Question clarity', points, of: 20, reasons: ['setup: The first sentence changes nothing.'] }] });

for (const [name, points, expected] of [
    ['a major finding on clarity', 8, 'reword'],
    ['a blocker on clarity', 0, 'reword'],
    ['a minor finding on clarity', 16, 'keep'],
]) {
    test(`${name} gives ${expected}, also with ${80 + points} points`, () => {
        const result = verdictOf({ row: { ...ROW, verdict: expected }, score: clarityScore(points) }, RUBRIC);

        assert.equal(result.verdict, expected);
        assert.equal(result.why.includes('A serious finding on "Question clarity" overrides the score.'), expected === 'reword');
    });
}

test('a serious finding on clarity does not make a replace better', () => {
    const result = verdict(100, { score: clarityScore(8), scope: scope({ flags: [flag('direction', 'different')] }) });

    assert.equal(result.verdict, 'replace');
});

test('the twelve critical defects are the ones that the script knows', () => {
    assert.equal(Object.keys(CRITICAL).length, 12);
});

test('a critical defect does not make a low score better', () => {
    const result = verdict(60, { second: blocked(['second-answer']) });

    assert.equal(result.verdict, 'replace');
    assert.match(result.why, /It also has a critical defect: two-defensible-answers\./);
});

test('a defect that one blind review states gives no verdict before a second review', () => {
    const row = { ...ROW, contextFailures: [failure('second-answer')] };

    assert.deepEqual(verdictOf({ row, score: scored(92) }, RUBRIC), { position: 3, questionKey: 'one', missing: 'a second blind review, because the question fails' });
});

test('a conflict with no investigation gives no verdict', () => {
    assert.equal(verdict(92, { second: { status: 'to-investigate', conflicts: ['the reviewers chose different answers'] } }).missing, 'an investigation, because the reviewers chose different answers');
});

test('a factual disagreement that stays open gives escalate, also with a critical defect', () => {
    const second = { status: 'for-the-user', conflicts: [], investigation: { cause: 'open', explanation: 'Two studies disagree.' } };
    const result = verdict(95, { second, scope: scope({ flags: [flag('limits', 'wider')] }) });

    assert.equal(result.verdict, 'escalate');
    assert.match(result.why, /The user decides, because the investigation did not: Two studies disagree\./);
    assert.deepEqual(kindsOf(result), ['research-misstated']);
});

test('a cleared conflict and a minor overstatement leave the verdict to the score', () => {
    const result = verdict(92, { second: { status: 'cleared', investigation: { explanation: 'One reader misread it.' } }, scope: scope({ notes: [{ kind: 'cause' }] }) });

    assert.equal(result.verdict, 'keep');
    assert.match(result.why, /An investigation cleared the conflict, so the rejected claims take no points: One reader misread it\./);
    assert.deepEqual(result.notReviewed, ['objective', 'explanation']);
});

test('the overlap of two answers is read from the blind labels', async () => {
    const answers = ['Over 80 percent', 'About 40 percent', 'Over 90 percent', 'About 60 percent'].map((text, index) => ({ label: 'ABCD'[index], text }));
    const found = await overlapDefects({ setup: '', question: 'How many alerts were real?', answers }, { slots: { A: 'c', B: 'a', C: 'e', D: 'b' } });

    assert.deepEqual(found, [{ kind: 'numeric-ranges-overlap', reason: "QQ002: the answer 'Over 90 percent' overlaps the answer c, 'Over 80 percent'" }]);
});

let folder;

beforeEach(() => {
    folder = mkdtempSync(join(tmpdir(), 'verdict-reviews-'));
    mkdirSync(join(folder, 'reviews'));
    const answers = ['Bug', 'Jitter', 'Coverage', 'Leftover data'].map((text, index) => ({ label: 'ABCD'[index], text }));
    writeFileSync(join(folder, 'blind.json'), JSON.stringify({ bank: 'demo-questions', file: 'junior.ts', seed: '7', questions: [{ position: 3, questionKey: VALID.questionKey, setup: '', question: 'Why?', answers }] }));
    writeFileSync(join(folder, 'key.json'), JSON.stringify({ questions: [{ position: 3, questionKey: VALID.questionKey, slots: { A: 'e', B: 'b', C: 'a', D: 'c' }, correct: 'D', tags: [] }] }));
});

afterEach(() => rmSync(folder, { recursive: true, force: true }));

test('the command gives no verdict to a question that nobody reviewed, and it writes one after the review', () => {
    const run = () => spawnSync(process.execPath, [SCRIPT, folder], { encoding: 'utf8' });
    const unreviewed = run();
    writeFileSync(join(folder, 'reviews', '3.json'), JSON.stringify(VALID));
    spawnSync(process.execPath, [REVEAL, folder]);
    const reviewed = run();

    assert.equal(unreviewed.status, 1);
    assert.match(unreviewed.stderr, /results\.json: does not exist/);
    assert.equal(reviewed.status, 0);
    const [written] = JSON.parse(readFileSync(join(folder, 'verdicts.json'), 'utf8')).verdicts;
    assert.deepEqual([written.verdict, written.score, written.notReviewed], ['keep', 85, ['evidence', 'objective', 'explanation']]);
});

test('the command reads both blind reviews, and refuses a comparison that is older than a review', () => {
    const run = script => spawnSync(process.execPath, [script, folder], { encoding: 'utf8' });
    mkdirSync(join(folder, 'second-reviews'));
    const finding = { part: 'answers', category: 'one-defensible-answer', severity: 'major', explanation: 'B is correct too.', recommendation: 'Change B.' };
    const two = { ...VALID, verdict: 'reword', findings: [finding], answerDefenses: defending(defense('B', 'defensible', { resolvedBy: 'The clock.' }), defense('D', 'defensible', { resolvedBy: 'The clock.' })) };
    for (const name of ['reviews', 'second-reviews']) writeFileSync(join(folder, name, '3.json'), JSON.stringify(two));
    run(REVEAL);
    run(COMPARE);
    const blockedRun = run(SCRIPT);
    const [written] = JSON.parse(readFileSync(join(folder, 'verdicts.json'), 'utf8')).verdicts;
    writeFileSync(join(folder, 'second-reviews', '3.json'), JSON.stringify(VALID));
    const stale = run(SCRIPT);

    assert.equal(blockedRun.status, 0);
    assert.deepEqual([written.verdict, written.critical[0].kind], ['reword', 'two-defensible-answers']);
    assert.equal(stale.status, 1);
    assert.match(stale.stderr, /second-results\.json: does not agree with the reviews/);
});

test('a difference from the intent is an improvement with its fix, and it does not change the verdict', () => {
    const row = { ...ROW, intentFindings: [{ about: 'difficulty', explanation: 'The reviewer judged Beginner, and the tier mid asks for Intermediate.', recommendation: 'Change it.' }] };
    const result = verdictOf({ row, score: { score: 100, dimensions: [] } }, RUBRIC);

    assert.equal(result.verdict, 'keep');
    assert.deepEqual(result.improvements, ['Against the intent, difficulty: The reviewer judged Beginner, and the tier mid asks for Intermediate. Fix: Change it.']);
});

const FINDING = { part: 'answers', category: 'guess-resistance', severity: 'major', explanation: 'D is twice as long.', recommendation: 'Shorten D.' };
const RANKING = { text: 'The study ranks one partner above the other.', kind: 'study-result', changesAnswer: true, resolvedBy: 'Give the scores.' };
const DATA = { text: 'The setup gives the scores of both partners.', kind: 'stated', changesAnswer: true, resolvedBy: '' };

/** The verdict that the scripts give to a question that each blind reviewer reads in this way. */
function verdictOfReviews(fields) {
    for (const name of ['reviews', 'second-reviews', 'scope']) mkdirSync(join(folder, name), { recursive: true });
    for (const name of ['reviews', 'second-reviews']) writeFileSync(join(folder, name, '3.json'), JSON.stringify({ ...VALID, ...fields }));
    writeFileSync(join(folder, 'scope', 'scope-results.json'), JSON.stringify({ results: [{ questionKey: VALID.questionKey, ...scope() }] }));
    for (const script of [REVEAL, COMPARE, SCRIPT]) spawnSync(process.execPath, [script, folder]);
    const [written] = JSON.parse(readFileSync(join(folder, 'verdicts.json'), 'utf8')).verdicts;
    return [written.verdict, written.score, [...new Set(kindsOf(written))]];
}

for (const [name, fields, expected] of [
    ['a fair easy question that needs no knowledge', { solutionMethod: 'stated-facts', assumedKnowledge: [], confidence: 1 }, ['keep', 100, []]],
    ['a question that gives the data and asks what it supports', { solutionMethod: 'stated-facts', assumptions: [DATA] }, ['keep', 100, []]],
    ['a style giveaway', { solutionMethod: 'giveaway', answerShownByForm: 'D', findings: [FINDING], verdict: 'reword' }, ['reword', 97, ['answer-given-away']]],
    ['an underdetermined ranking', { solutionMethod: 'study-result', assumptions: [RANKING], findings: [{ ...FINDING, category: 'sufficient-information' }], verdict: 'reword' }, ['reword', 91, ['hidden-study-result']]],
    ['a sound alternative answer', { answerDefenses: defending(defense('B', 'defensible', { resolvedBy: 'The clock.' })), findings: [{ ...FINDING, category: 'one-defensible-answer' }], verdict: 'reword' }, ['reword', 88, ['two-defensible-answers']]],
]) {
    test(`the scripts give ${expected[0]} to ${name}`, () => {
        assert.deepEqual(verdictOfReviews(fields), expected);
    });
}

test('the command refuses the reviews of an older brief, and leaves their verdicts as they are', () => {
    writeFileSync(join(folder, 'reviews', '3.json'), JSON.stringify({ ...VALID, promptVersion: 'reviewer-brief-8' }));
    writeFileSync(join(folder, 'results.json'), '{}');
    writeFileSync(join(folder, 'verdicts.json'), 'the verdicts of rubric-1');
    const { status, stderr } = spawnSync(process.execPath, [SCRIPT, folder], { encoding: 'utf8' });

    assert.equal(status, 1);
    assert.match(stderr, /review\.promptVersion is 'reviewer-brief-8', not one of 'reviewer-brief-9'/);
    assert.equal(readFileSync(join(folder, 'verdicts.json'), 'utf8'), 'the verdicts of rubric-1');
});

test('the command refuses a scope folder that holds no result', () => {
    writeFileSync(join(folder, 'reviews', '3.json'), JSON.stringify(VALID));
    spawnSync(process.execPath, [REVEAL, folder]);
    const { status, stderr } = spawnSync(process.execPath, [SCRIPT, folder, '--scope', join(folder, 'typo')], { encoding: 'utf8' });

    assert.equal(status, 1);
    assert.match(stderr, /scope-results\.json: holds no result for a question/);
});
