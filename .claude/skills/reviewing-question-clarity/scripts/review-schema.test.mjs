import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, test } from 'node:test';
import { defending, defense, VALID } from './review.fixture.mjs';
import { contextFailures, readReviews, REVIEW_SCHEMA, reviewProblems } from './review-schema.mjs';

const QUESTION = { position: 3, questionKey: 'Ejt4I3JOPmor', question: 'What is the cause?' };
const COMPARING = { ...QUESTION, question: 'What is the most likely cause?' };

const FINDING = {
    part: 'setup',
    category: 'sufficient-information',
    severity: 'major',
    explanation: 'The setup does not say what the first test writes.',
    recommendation: 'Say that test_create_user writes a row.',
};

const MISSING = { text: 'The two tests share a database.', kind: 'missing', changesAnswer: true, resolvedBy: 'Say which database each test uses.' };
const SECOND = defense('B', 'defensible', { reason: 'Two tests at the same time also give this failure.', resolvedBy: 'Say that the tests run one after the other.' });
const UNDECIDED = { word: 'most likely', decidedBy: 'how often each cause occurs', isStated: false, changesAnswer: true, resolvedBy: 'Say what the log shows.' };

function write(root, path, text) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
}

const PARENT = mkdtempSync(join(tmpdir(), 'review-folders-'));
after(() => rmSync(PARENT, { recursive: true, force: true }));

/** A review folder with the blind form of one question, and no review. */
function blindFolder() {
    const root = mkdtempSync(join(PARENT, 'folder-'));
    write(root, 'blind.json', JSON.stringify({ bank: 'demo-questions', file: 'junior.ts', seed: '7', questions: [QUESTION] }));
    return root;
}

/** A review folder with the blind form of one question, and this text as its review. */
function folderWith(review) {
    const root = blindFolder();
    write(root, 'reviews/3.json', review);
    return root;
}

test('a complete review has no problem', () => {
    assert.deepEqual(reviewProblems(VALID, QUESTION), []);
});

test('a review with a finding of each field has no problem', () => {
    const review = { ...VALID, findings: [FINDING], verdict: 'reword' };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('a missing field is a problem', () => {
    const { confidence, ...review } = VALID;

    assert.deepEqual([confidence, reviewProblems(review, QUESTION)], [0.9, ['review.confidence is missing']]);
});

test('a field that the schema does not have is a problem', () => {
    const review = { ...VALID, correct: 'D' };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.correct is not a field of the schema']);
});

test('a verdict that is not one of the four is a problem', () => {
    const review = { ...VALID, verdict: 'fine' };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review.verdict is 'fine', not one of 'keep', 'reword', 'replace', 'escalate'",
    ]);
});

test('a confidence above 1 is a problem', () => {
    const review = { ...VALID, confidence: 90 };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.confidence is 90, not from 0 to 1']);
});

test('a confidence below 0 is a problem', () => {
    const review = { ...VALID, confidence: -0.1 };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.confidence is -0.1, not from 0 to 1']);
});

test('a confidence of 0 and a confidence of 1 are not problems', () => {
    const problems = [0, 1].flatMap(confidence => reviewProblems({ ...VALID, confidence }, QUESTION));

    assert.deepEqual(problems, []);
});

test('an answer that is a slot name is a problem', () => {
    const review = { ...VALID, selectedAnswer: 'c' };

    assert.deepEqual(reviewProblems(review, QUESTION), ["review.selectedAnswer is 'c', not one of 'A', 'B', 'C', 'D'"]);
});

test('a text of spaces only is a problem', () => {
    const review = { ...VALID, paraphrase: '  ' };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.paraphrase is empty']);
});

test('a list that is a string is a problem', () => {
    const review = { ...VALID, decisiveClues: 'the training cutoff' };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.decisiveClues is string, not array']);
});

test('a finding with no recommendation and an unknown category is two problems', () => {
    const { recommendation, ...finding } = { ...FINDING, category: 'grammar' };
    const review = { ...VALID, findings: [FINDING, finding], verdict: 'reword' };

    const problems = reviewProblems(review, QUESTION);

    assert.deepEqual([recommendation.length, problems], [39, [
        'review.findings[1].recommendation is missing',
        "review.findings[1].category is 'grammar', not one of 'factual-correctness', 'one-defensible-answer', " +
        "'sufficient-information', 'comprehension', 'practical-relevance', 'distractor-quality', 'guess-resistance', " +
        "'brevity', 'consistent-style'",
    ]]);
});

test('a review of a different question is a problem', () => {
    const review = { ...VALID, questionKey: 'QieSQduqyWE3' };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review.questionKey is 'QieSQduqyWE3', and the question has 'Ejt4I3JOPmor'",
    ]);
});

test('a keep verdict with a blocker finding is a problem', () => {
    const review = { ...VALID, findings: [{ ...FINDING, severity: 'blocker' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.verdict is keep, and a finding is a blocker']);
});

test('a keep verdict with a major finding is a problem', () => {
    const review = { ...VALID, findings: [FINDING] };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.verdict is keep, and a finding is a major']);
});

test('a keep verdict with a minor finding is not a problem', () => {
    const review = { ...VALID, findings: [{ ...FINDING, severity: 'minor' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('a missing assumption that changes the answer fails the question', () => {
    const review = { ...VALID, assumptions: [MISSING] };

    assert.deepEqual(contextFailures(review), [
        { reason: 'assumption-missing', text: 'The two tests share a database.', resolvedBy: 'Say which database each test uses.' },
    ]);
});

test('a missing assumption that does not change the answer does not fail the question', () => {
    const review = { ...VALID, assumptions: [{ ...MISSING, changesAnswer: false }] };

    assert.deepEqual(contextFailures(review), []);
});

test('stated facts and prior knowledge do not fail the question, although the answer needs them', () => {
    const review = { ...VALID, assumptions: [{ ...MISSING, kind: 'stated' }, { ...MISSING, kind: 'prior-knowledge' }] };

    assert.deepEqual(contextFailures(review), []);
});

test('a second defensible answer fails the question', () => {
    const review = { ...VALID, answerDefenses: defending(SECOND) };

    assert.deepEqual(contextFailures(review), [{
        reason: 'second-answer',
        text: 'B: Two tests at the same time also give this failure.',
        resolvedBy: 'Say that the tests run one after the other.',
    }]);
});

test('an edge case and a wrong answer do not fail the question', () => {
    assert.deepEqual(contextFailures(VALID), []);
});

test('a question with no defensible answer fails, with the reason of the selected answer', () => {
    const none = defense('D', 'wrong', { reason: 'Nothing says that the tests share data.', resolvedBy: 'Name the shared table.' });
    const review = { ...VALID, answerDefenses: defending(none) };

    assert.deepEqual(contextFailures(review), [
        { reason: 'no-answer', text: 'D: Nothing says that the tests share data.', resolvedBy: 'Name the shared table.' },
    ]);
});

test('a comparing word that nothing decides fails the question when it changes the answer', () => {
    const review = { ...VALID, comparisons: [UNDECIDED] };

    assert.deepEqual(contextFailures(review), [
        { reason: 'comparison-undecided', text: 'most likely: how often each cause occurs', resolvedBy: 'Say what the log shows.' },
    ]);
});

test('a comparing word that is stated, or that keeps the answer, does not fail the question', () => {
    const review = { ...VALID, comparisons: [{ ...UNDECIDED, isStated: true }, { ...UNDECIDED, changesAnswer: false }] };

    assert.deepEqual(contextFailures(review), []);
});

test('a question with a comparing word and no comparison is a problem', () => {
    assert.deepEqual(reviewProblems(VALID, COMPARING), ["review.comparisons has no entry for 'most likely', and the question says it"]);
});

test('each comparing word of a question needs its own entry', () => {
    const review = { ...VALID, comparisons: [{ ...UNDECIDED, word: 'best', isStated: true, resolvedBy: '' }] };

    const problems = reviewProblems(review, { ...QUESTION, question: 'Which is the Best or most effective step to do first?' });

    assert.deepEqual(problems, [
        "review.comparisons has no entry for 'most effective', and the question says it",
        "review.comparisons has no entry for 'first', and the question says it",
    ]);
});

test('the word first that compares nothing needs no entry', () => {
    const questions = ["How did the first round's winning prices compare?", 'What mainly limited the first-token savings?', 'What is test-first?'];

    assert.deepEqual(questions.flatMap(question => reviewProblems(VALID, { ...QUESTION, question })), []);
});

test('a reword or a replace verdict with no finding is a problem', () => {
    const problems = ['reword', 'replace'].flatMap(verdict => reviewProblems({ ...VALID, verdict }, QUESTION));

    assert.deepEqual(problems, ['review.verdict is reword, and it has no finding', 'review.verdict is replace, and it has no finding']);
});

test('a question with a comparing word and its comparison has no problem', () => {
    const review = { ...VALID, comparisons: [{ ...UNDECIDED, isStated: true, resolvedBy: '' }] };

    assert.deepEqual(reviewProblems(review, COMPARING), []);
});

test('a keep verdict on a question that fails for context is a problem', () => {
    const review = { ...VALID, assumptions: [MISSING] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        'review.verdict is keep, and the review fails the question: The two tests share a database.',
    ]);
});

test('a keep verdict with another reading that the text does not remove is a problem', () => {
    const review = { ...VALID, otherReadings: [{ reading: 'Which test runs first?', answer: 'B', removedByText: false, resolvedBy: 'Name the order.' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        'review.verdict is keep, and the text does not remove another reading: Which test runs first?',
    ]);
});

test('a keep verdict with another reading that the text removes is valid', () => {
    const review = { ...VALID, otherReadings: [{ reading: 'Which test runs first?', answer: 'B', removedByText: true, resolvedBy: 'The setup gives the order.' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('a keep verdict with a comparing word that nothing states and that changes no answer is valid', () => {
    const review = { ...VALID, comparisons: [{ word: 'most useful', decidedBy: 'The shortest time.', isStated: false, changesAnswer: false, resolvedBy: '' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('a keep verdict with two defensible answers is a problem', () => {
    const review = { ...VALID, answerDefenses: defending(SECOND) };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        'review.verdict is keep, and the review fails the question: B: Two tests at the same time also give this failure.',
    ]);
});

test('a keep verdict with no defensible answer is a problem', () => {
    const review = { ...VALID, answerDefenses: defending(defense('D', 'wrong', { resolvedBy: 'Name the shared table.' })) };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        'review.verdict is keep, and the review fails the question: D: The facts decide on D.',
    ]);
});

test('a reword verdict on a question that fails for context is not a problem', () => {
    const review = { ...VALID, assumptions: [MISSING], answerDefenses: defending(SECOND), comparisons: [UNDECIDED], verdict: 'reword', findings: [FINDING] };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('an assumption of an unknown kind is a problem', () => {
    const review = { ...VALID, assumptions: [{ ...MISSING, kind: 'obvious' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review.assumptions[0].kind is 'obvious', not one of 'stated', 'prior-knowledge', 'missing', 'study-result'",
    ]);
});

test('a missing assumption with no information that resolves it is a problem', () => {
    const review = { ...VALID, assumptions: [{ ...MISSING, changesAnswer: false, resolvedBy: ' ' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review names no information that resolves 'The two tests share a database.'",
    ]);
});

test('a second answer with no information that resolves it is a problem', () => {
    const review = { ...VALID, answerDefenses: defending({ ...SECOND, resolvedBy: '' }), verdict: 'reword', findings: [FINDING] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        "review names no information that resolves 'B: Two tests at the same time also give this failure.'",
    ]);
});

test('a stated fact needs no information that resolves it', () => {
    const review = { ...VALID, assumptions: [{ ...MISSING, kind: 'stated', resolvedBy: '' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('a review that defends three answers is a problem', () => {
    const review = { ...VALID, answerDefenses: VALID.answerDefenses.slice(1) };

    assert.deepEqual(reviewProblems(review, QUESTION), ["review.answerDefenses defends 'B,C,D', not each of 'A,B,C,D' one time"]);
});

test('a selected answer that the review does not defend is a problem when it defends another', () => {
    const review = { ...VALID, answerDefenses: defending(SECOND, defense('D')), verdict: 'reword', findings: [FINDING] };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review selects D, and it defends B']);
});

test('a strongest competitor that is the selected answer is a problem', () => {
    const review = { ...VALID, strongestCompetitor: 'D' };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.strongestCompetitor is D, which is the selected answer']);
});

test('a defensible answer that contradicts the scenario is a problem', () => {
    const review = { ...VALID, answerDefenses: defending({ ...SECOND, contradictsScenario: true }), verdict: 'reword', findings: [FINDING] };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review calls B defensible, and its assumptions contradict the scenario']);
});

const HIDDEN = { text: 'The study ranks one partner above the other.', kind: 'study-result', changesAnswer: true, resolvedBy: 'Give the scores of both partners.' };
const LEAKED = { kind: 'leaked-key', explanation: 'The setup says leftover data.', resolvedBy: 'Delete the last sentence.' };
const FORM = { ...FINDING, part: 'answers', category: 'guess-resistance', explanation: 'D is twice as long.', recommendation: 'Shorten D.' };

test('an answer that needs a hidden study result fails the question', () => {
    assert.deepEqual(contextFailures({ ...VALID, assumptions: [HIDDEN] }), [
        { reason: 'study-result-hidden', text: 'The study ranks one partner above the other.', resolvedBy: 'Give the scores of both partners.' },
    ]);
});

test('a keep verdict on a question that needs a hidden study result is a problem', () => {
    const review = { ...VALID, solutionMethod: 'study-result', assumptions: [HIDDEN] };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        'review.verdict is keep, and the review fails the question: The study ranks one partner above the other.',
    ]);
});

test('a hidden study result that does not change the answer passes, and still names what settles it', () => {
    const problems = ['Give the scores.', ''].map(resolvedBy => reviewProblems({ ...VALID, assumptions: [{ ...HIDDEN, changesAnswer: false, resolvedBy }] }, QUESTION));

    assert.deepEqual(problems, [[], ["review names no information that resolves 'The study ranks one partner above the other.'"]]);
});

test('a question that gives the data and asks what it supports can be kept', () => {
    const data = { text: 'Partner A finished 8 of 10 tasks, and partner B finished 3.', kind: 'stated', changesAnswer: true, resolvedBy: '' };
    const review = { ...VALID, solutionMethod: 'stated-facts', decisiveClues: ['A finished 8 of 10 tasks'], assumptions: [data] };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('each sound method can be kept, also when the answer needs no knowledge', () => {
    const problems = ['stated-facts', 'relevant-knowledge', 'elimination'].map(solutionMethod => reviewProblems({ ...VALID, solutionMethod, assumedKnowledge: [] }, QUESTION));

    assert.deepEqual(problems, [[], [], []]);
});

test('a leaked key and implausible alternatives fail the question', () => {
    const jokes = { kind: 'implausible-alternatives', explanation: 'The others are jokes.', resolvedBy: 'Write three real causes.' };

    assert.deepEqual(contextFailures({ ...VALID, giveaways: [LEAKED, jokes] }), [
        { reason: 'answer-given-away', text: 'leaked-key: The setup says leftover data.', resolvedBy: 'Delete the last sentence.' },
        { reason: 'answer-given-away', text: 'implausible-alternatives: The others are jokes.', resolvedBy: 'Write three real causes.' },
    ]);
});

test('a form that shows the selected answer fails the question, with the fix of its finding', () => {
    const review = { ...VALID, answerShownByForm: 'D', findings: [FORM] };

    assert.deepEqual(contextFailures(review), [
        { reason: 'answer-given-away', text: 'style: the form of the answers shows D', resolvedBy: 'Shorten D.' },
    ]);
});

test('a form that points to another answer gives nothing away', () => {
    assert.deepEqual(reviewProblems({ ...VALID, answerShownByForm: 'A' }, QUESTION), []);
});

test('a form that shows the selected answer needs a major finding', () => {
    const review = { ...VALID, answerShownByForm: 'D', findings: [{ ...FORM, severity: 'minor' }], verdict: 'reword' };

    assert.deepEqual(reviewProblems(review, QUESTION), [
        'review says that the form shows the selected answer, and it has no major guess-resistance finding',
        "review names no information that resolves 'style: the form of the answers shows D'",
    ]);
});

test('a solution method that the other fields do not support is a problem', () => {
    const problems = ['stated-facts', 'study-result', 'giveaway', 'guess'].flatMap(solutionMethod => reviewProblems({ ...VALID, solutionMethod, decisiveClues: [] }, QUESTION));

    assert.deepEqual(problems, [
        'review.solutionMethod is stated-facts, and the review names no decisive clue',
        'review.solutionMethod is study-result, and the review names no study-result assumption that changes the answer',
        'review.solutionMethod is giveaway, and the review names no giveaway of the selected answer',
        'review.solutionMethod is guess, and the review names nothing that leaves the answer open',
    ]);
});

test('a solution method that the other fields support has no problem', () => {
    const fields = { verdict: 'reword', findings: [FINDING] };
    const reviews = [
        { ...fields, solutionMethod: 'study-result', assumptions: [HIDDEN] },
        { ...fields, solutionMethod: 'giveaway', giveaways: [LEAKED] },
        { ...fields, solutionMethod: 'guess', comparisons: [UNDECIDED] },
    ];

    assert.deepEqual(reviews.map(one => reviewProblems({ ...VALID, ...one }, QUESTION)), [[], [], []]);
});

// QUIZ-1283: the brief and the schema disagreed about these two cases.
test('another reading always names what removes it, also when the text removes it', () => {
    const review = { ...VALID, otherReadings: [{ reading: 'Which test runs first?', answer: 'B', removedByText: true, resolvedBy: '' }] };

    assert.deepEqual(reviewProblems(review, QUESTION), ['review.otherReadings[0].resolvedBy is empty']);
});

test('an undecided comparing word names what settles it only when it changes the answer', () => {
    const review = { ...VALID, verdict: 'reword', findings: [FINDING] };
    const problems = [true, false].map(changesAnswer => reviewProblems({ ...review, comparisons: [{ ...UNDECIDED, changesAnswer, resolvedBy: '' }] }, QUESTION));

    assert.deepEqual(problems, [["review names no information that resolves 'most likely: how often each cause occurs'"], []]);
});

test('the brief shows each field of the schema, and states the rule for resolvedBy that the schema has', () => {
    const brief = readFileSync(new URL('../references/reviewer-brief.md', import.meta.url), 'utf8').replaceAll('\r\n', '\n');
    const example = JSON.parse(brief.split('```json\n').at(-1).split('\n```')[0]);

    assert.deepEqual(Object.keys(example), Object.keys(REVIEW_SCHEMA.properties));
    assert.equal(example.promptVersion, 'reviewer-brief-9');
    assert.match(brief, /- each other reading, also when the text removes it\./);
    assert.match(brief, /- a comparing word with `isStated` `false` and `changesAnswer` `true`\./);
});

test('a review of an older brief does not pass as a present review', () => {
    const review = { ...VALID, promptVersion: 'reviewer-brief-8' };

    assert.deepEqual(reviewProblems(review, QUESTION), ["review.promptVersion is 'reviewer-brief-8', not one of 'reviewer-brief-9'"]);
});

const LONG = { ...QUESTION, setup: "Your test passes alone. A tool called `runner` found 76 failures.", answers: [{ label: 'A', text: 'The laptop of the builder' }] };

test('a quote that the question has is valid, also with other marks and no last period', () => {
    const review = { ...VALID, removableSentences: [{ quote: 'A tool called runner found 76 failures', reason: 'No answer uses it.' }], unclearPhrases: [{ quote: 'the laptop of the builder', developerSays: "the developer's laptop" }] };

    assert.deepEqual(reviewProblems(review, LONG), []);
});

test('a quote that the question does not have is a problem', () => {
    const review = { ...VALID, removableSentences: [{ quote: 'A tool found 80 failures.', reason: 'No answer uses it.' }], unclearPhrases: [{ quote: 'draw by lot', developerSays: 'randomly sample' }] };

    assert.deepEqual(reviewProblems(review, LONG), [
        "review.removableSentences quotes 'A tool found 80 failures.', and the question does not say it",
        "review.unclearPhrases quotes 'draw by lot', and the question does not say it",
    ]);
});

test('a keep verdict on a question whose answer no developer finds is a problem', () => {
    assert.deepEqual(reviewProblems({ ...VALID, developerFindsAnswer: false }, QUESTION), ['review.verdict is keep, and a developer does not find the answer']);
});

test('an easy question, a high reading effort and an answer that an outsider finds can be kept', () => {
    const review = { ...VALID, difficulty: 'Beginner', readingEffort: 'high', outsiderFindsAnswer: true };

    assert.deepEqual(reviewProblems(review, QUESTION), []);
});

test('an unknown difficulty and an unknown reading effort are problems', () => {
    assert.deepEqual(reviewProblems({ ...VALID, difficulty: 'senior', readingEffort: 'long' }, QUESTION), [
        "review.difficulty is 'senior', not one of 'Beginner', 'Intermediate', 'Advanced', 'Expert'",
        "review.readingEffort is 'long', not one of 'low', 'medium', 'high'",
    ]);
});

test('a review that is null is a problem', () => {
    assert.deepEqual(reviewProblems(null, QUESTION), ['review is null, not object']);
});

test('a folder with a valid review gives the review by its position', () => {
    const root = folderWith(JSON.stringify(VALID));

    const { reviews, problems } = readReviews(root);

    assert.deepEqual([Object.keys(reviews), problems], [['3'], []]);
});

test('a folder with no review for a question is a problem', () => {
    const root = blindFolder();

    const { reviews, problems } = readReviews(root);

    assert.deepEqual([reviews, problems], [{}, [`${join(root, 'reviews', '3.json')}: does not exist`]]);
});

test('a review that is not JSON is a problem', () => {
    const root = folderWith('Here is my review: {');

    const { problems } = readReviews(root);

    assert.equal(problems.length, 1);
    assert.match(problems[0], /3\.json: is not JSON \(/);
});

test('a review that does not fit the schema is not given, and its problem names the file', () => {
    const root = folderWith(JSON.stringify({ ...VALID, verdict: 'fine' }));

    const { reviews, problems } = readReviews(root);

    assert.deepEqual([reviews, problems], [{}, [
        `${join(root, 'reviews', '3.json')}: review.verdict is 'fine', not one of 'keep', 'reword', 'replace', 'escalate'`,
    ]]);
});

test('a folder with no blind file is a problem', () => {
    const root = mkdtempSync(join(PARENT, 'empty-'));

    const { problems } = readReviews(root);

    assert.deepEqual(problems, [`${join(root, 'blind.json')}: does not exist`]);
});
