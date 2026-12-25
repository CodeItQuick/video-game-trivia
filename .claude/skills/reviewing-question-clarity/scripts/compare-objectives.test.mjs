import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { comparisonProblems, objectivePairs, objectiveResults } from './compare-objectives.mjs';
import { defending, defense, VALID } from './review.fixture.mjs';

const SCRIPT = fileURLToPath(new URL('./compare-objectives.mjs', import.meta.url));
const REVEAL = fileURLToPath(new URL('./reveal-reviews.mjs', import.meta.url));

const ANSWERS = [{ label: 'A', text: 'Runner bug' }, { label: 'B', text: 'Leftover data' }];
const BLIND = {
    bank: 'demo-questions',
    file: 'junior.ts',
    questions: [
        { position: 3, questionKey: 'first', setup: 'It fails in the suite.', question: 'Why?', answers: ANSWERS },
        { position: 4, questionKey: 'second', setup: '', question: 'Which one?', answers: ANSWERS },
    ],
};
const INTENT = {
    learningObjective: 'Diagnose shared state between two tests.',
    assessmentType: 'diagnosis',
    intendedAudience: 'a junior tester',
    requiredKnowledge: ['what a test suite is'],
    essentialContext: ['it fails in the suite'],
    evidenceClaimIds: ['software_testing-14'],
};
const KEY = {
    questions: [
        { position: 3, questionKey: 'first', slots: { A: 'a', B: 'c' }, correct: 'B', tags: [], intent: INTENT },
        { position: 4, questionKey: 'second', slots: { A: 'c', B: 'a' }, correct: 'A', tags: [] },
    ],
};
const REVIEW = {
    ...VALID,
    questionKey: 'first',
    inferredObjective: 'Find state that one test leaves for the next.',
    selectedAnswer: 'B',
    selectedReason: 'Only leftover data depends on the order.',
    answerDefenses: defending(defense('B', 'defensible'), defense('D')),
    strongestCompetitor: 'A',
};
const REVIEWS = { 3: REVIEW, 4: { ...REVIEW, questionKey: 'second' } };
const PAIR = {
    position: 3,
    questionKey: 'first',
    setup: 'It fails in the suite.',
    question: 'Why?',
    answers: ANSWERS,
    written: {
        learningObjective: 'Diagnose shared state between two tests.',
        assessmentType: 'diagnosis',
        requiredKnowledge: ['what a test suite is'],
    },
    blindReview: {
        inferredObjective: 'Find state that one test leaves for the next.',
        inferredConcept: 'Shared state couples tests.',
        selectedReason: 'Only leftover data depends on the order.',
        solutionMethod: 'relevant-knowledge',
        decisiveClues: ['It fails after test_create_user'],
        assumedKnowledge: ['A test can leave data behind.'],
        giveaways: [],
    },
};
const SAME = { questionKey: 'first', promptVersion: 'objective-brief-3', sameConcept: true, reason: 'Both name shared state.', flags: [] };
const flagOf = kind => ({ kind, explanation: 'The answers define a term.', suggestedFix: 'Ask for the next step.' });

const PARENT = mkdtempSync(join(tmpdir(), 'objective-folders-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

/** A folder with two blind reviews and the key, before the key is revealed. */
function reviewedFolder() {
    const root = mkdtempSync(join(PARENT, 'folder-'));
    mkdirSync(join(root, 'reviews'));
    mkdirSync(join(root, 'comparisons'));
    writeFileSync(join(root, 'blind.json'), JSON.stringify(BLIND));
    writeFileSync(join(root, 'key.json'), JSON.stringify(KEY));
    writeFileSync(join(root, 'reviews', '3.json'), JSON.stringify(REVIEWS[3]));
    writeFileSync(join(root, 'reviews', '4.json'), JSON.stringify(REVIEWS[4]));
    return root;
}

/** The same folder after reveal-reviews.mjs. */
function revealedFolder() {
    const root = reviewedFolder();
    spawnSync(process.execPath, [REVEAL, root]);
    return root;
}

/** The same folder after reveal-reviews.mjs and --prepare. */
function preparedFolder() {
    const root = revealedFolder();
    run('--prepare', root);
    return root;
}

function run(...args) {
    const { status, stdout, stderr } = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
    return { status, stdout, stderr };
}

function readJson(root, name) {
    return JSON.parse(readFileSync(join(root, name), 'utf8'));
}

test('a pair holds the written and the inferred objective, and no slot, correct label or claim', () => {
    const { questions } = objectivePairs(BLIND, KEY, REVIEWS);

    assert.deepEqual(questions, [PAIR]);
});

test('a question with no intent is named and not compared', () => {
    const { withoutIntent } = objectivePairs(BLIND, KEY, REVIEWS);

    assert.deepEqual(withoutIntent, [4]);
});

test('a comparison with one concept and no flag has no problem', () => {
    assert.deepEqual(comparisonProblems(SAME, PAIR), []);
});

test('a comparison with a different concept and its flag has no problem', () => {
    const comparison = { ...SAME, sameConcept: false, flags: [flagOf('different-concept')] };

    assert.deepEqual(comparisonProblems(comparison, PAIR), []);
});

test('a different concept with no flag is a problem', () => {
    const comparison = { ...SAME, sameConcept: false };

    assert.deepEqual(comparisonProblems(comparison, PAIR), [
        'comparison.sameConcept is false, and the flags do not agree with it',
    ]);
});

test('one concept with a different-concept flag is a problem', () => {
    const comparison = { ...SAME, flags: [flagOf('different-concept')] };

    assert.deepEqual(comparisonProblems(comparison, PAIR), [
        'comparison.sameConcept is true, and the flags do not agree with it',
    ]);
});

test('a comparison that drops the giveaway of the blind reviewer is a problem', () => {
    const pair = { ...PAIR, blindReview: { ...PAIR.blindReview, giveaways: ['leaked-key: The setup says it.'] } };

    assert.deepEqual(comparisonProblems(SAME, pair), [
        'comparison has no giveaway flag, and the blind reviewer saw a giveaway',
    ]);
});

test('a comparison that keeps the giveaway of the blind reviewer has no problem', () => {
    const pair = { ...PAIR, blindReview: { ...PAIR.blindReview, giveaways: ['leaked-key: The setup says it.'] } };

    assert.deepEqual(comparisonProblems({ ...SAME, flags: [flagOf('giveaway')] }, pair), []);
});

test('a sound deduction that needs no knowledge needs no flag', () => {
    const pair = { ...PAIR, blindReview: { ...PAIR.blindReview, solutionMethod: 'stated-facts', assumedKnowledge: [] } };

    assert.deepEqual(comparisonProblems(SAME, pair), []);
});

test('a pair names the giveaway of the blind review', () => {
    const leaked = { kind: 'leaked-key', explanation: 'The setup says it.', resolvedBy: 'Delete it.' };

    const { questions } = objectivePairs(BLIND, KEY, { ...REVIEWS, 3: { ...REVIEW, giveaways: [leaked] } });

    assert.deepEqual(questions[0].blindReview.giveaways, ['leaked-key: The setup says it.']);
});

test('a comparison of an older brief is a problem', () => {
    const comparison = { ...SAME, promptVersion: 'objective-brief-2' };

    assert.deepEqual(comparisonProblems(comparison, PAIR), ["comparison.promptVersion is 'objective-brief-2', not one of 'objective-brief-3'"]);
});

test('a flag with no suggested fix is a problem', () => {
    const comparison = { ...SAME, flags: [{ ...flagOf('vocabulary'), suggestedFix: '' }] };

    assert.deepEqual(comparisonProblems(comparison, PAIR), ['comparison.flags[0].suggestedFix is empty']);
});

test('a comparison of a different question is a problem', () => {
    const comparison = { ...SAME, questionKey: 'second' };

    assert.deepEqual(comparisonProblems(comparison, PAIR), [
        "comparison.questionKey is 'second', and the question has 'first'",
    ]);
});

test('a wrong assessment type on one concept has no problem', () => {
    const comparison = { ...SAME, flags: [flagOf('different-type')] };

    assert.deepEqual(comparisonProblems(comparison, PAIR), []);
});

test('vocabulary, reading and research trivia have the rule QQ030, and the other flags have no rule', () => {
    const flags = ['vocabulary', 'reading', 'research-trivia', 'giveaway', 'different-concept', 'different-type'].map(flagOf);

    const [row] = objectiveResults([PAIR], { 3: { ...SAME, sameConcept: false, flags } });

    assert.deepEqual(row.flags.map(flag => flag.rule), ['QQ030', 'QQ030', 'QQ030', undefined, undefined, undefined]);
});

test('--prepare refuses while the blind reviews are not recorded in results.json', () => {
    const root = reviewedFolder();

    const { status, stderr } = run('--prepare', root);

    assert.equal(status, 1);
    assert.match(stderr, /results\.json: does not exist\. Run reveal-reviews\.mjs first/);
});

test('--prepare writes the pairs, and prints the question with no written objective', () => {
    const root = revealedFolder();

    const { status, stdout } = run('--prepare', root);

    assert.deepEqual([status, stdout], [0, '1 question(s) to compare\nno written objective, not compared: #4\n']);
    assert.deepEqual(readJson(root, 'objectives.json'), { bank: 'demo-questions', file: 'junior.ts', questions: [PAIR], withoutIntent: [4] });
});

test('--prepare refuses when a review changed after the key was revealed', () => {
    const root = revealedFolder();
    writeFileSync(join(root, 'reviews', '3.json'), JSON.stringify({ ...REVIEW, inferredObjective: 'Choose a test runner.' }));

    const { status, stderr } = run('--prepare', root);

    assert.deepEqual([status, stderr], [1, `${join(root, 'results.json')}: does not agree with the reviews. Run reveal-reviews.mjs again.\n`]);
});

test('--prepare refuses while the comparisons of an earlier run are in the folder', () => {
    const root = revealedFolder();
    writeFileSync(join(root, 'comparisons', '3.json'), JSON.stringify(SAME));

    const { status, stderr } = run('--prepare', root);

    assert.deepEqual([status, stderr], [1, `${join(root, 'comparisons')}: holds the comparisons of an earlier run. Delete them first.\n`]);
});

test('the check refuses the comparisons of a review that has a newer version', () => {
    const root = preparedFolder();
    writeFileSync(join(root, 'comparisons', '3.json'), JSON.stringify(SAME));
    writeFileSync(join(root, 'reviews', '3.json'), JSON.stringify({ ...REVIEW, inferredObjective: 'Choose a test runner.' }));
    spawnSync(process.execPath, [REVEAL, root]);

    const { status, stderr } = run(root);

    assert.deepEqual([status, stderr], [1, `${join(root, 'objectives.json')}: does not agree with the reviews. Delete comparisons/ and run --prepare again.\n`]);
});

test('the count of reveal-reviews.mjs does not read objective-results.json', () => {
    const root = preparedFolder();
    writeFileSync(join(root, 'comparisons', '3.json'), JSON.stringify(SAME));
    run(root);

    const { status, stdout } = spawnSync(process.execPath, [REVEAL, '--count', root], { encoding: 'utf8' });

    assert.equal(status, 0);
    assert.match(stdout, /^\nreviewer-brief-9: 2 reviewed question\(s\)/);
});

test('the check fails when a comparison is missing', () => {
    const root = preparedFolder();

    const { status, stderr } = run(root);

    assert.deepEqual([status, stderr], [1, `${join(root, 'comparisons', '3.json')}: does not exist\n`]);
});

test('the check prints each flag with its rule and its fix, and exits 0', () => {
    const root = preparedFolder();
    writeFileSync(join(root, 'comparisons', '3.json'), JSON.stringify({ ...SAME, flags: [flagOf('vocabulary')] }));

    const { status, stdout } = run(root);

    assert.deepEqual([status, stdout], [0,
        '#3  same concept\n' +
        '      QQ030 vocabulary: The answers define a term. Fix: Ask for the next step.\n' +
        '1 question(s) compared, 1 with a flag, 1 with no written objective\n',
    ]);
    assert.equal(readJson(root, 'objective-results.json').results.length, 1);
});
