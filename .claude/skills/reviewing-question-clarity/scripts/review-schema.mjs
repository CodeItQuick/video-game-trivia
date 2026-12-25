// The schema of a blind question review, and the check of a review folder. QUIZ-1222.
//
//   node .claude/skills/reviewing-question-clarity/scripts/review-schema.mjs <review folder>
//
// The folder holds blind.json and one reviews/<position>.json for each question.
// Exits 1 when a review is missing or does not fit the schema. Each problem line
// names the file. This script never reads key.json.

import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const PROMPT_VERSION = 'reviewer-brief-9';
export const LABELS = ['A', 'B', 'C', 'D'];
// The nine requirements of docs/question-quality/precedence.md, in its order.
export const CATEGORIES = [
    'factual-correctness', 'one-defensible-answer', 'sufficient-information', 'comprehension',
    'practical-relevance', 'distractor-quality', 'guess-resistance', 'brevity', 'consistent-style',
];
export const SEVERITIES = ['blocker', 'major', 'minor'];
export const VERDICTS = ['keep', 'reword', 'replace', 'escalate'];
// `study-result` is a measured result that the text does not give. A scored answer cannot need it. QUIZ-1325.
export const ASSUMPTION_KINDS = ['stated', 'prior-knowledge', 'missing', 'study-result'];
// How the reviewer found the answer. The first three are sound, also when they need no knowledge.
export const SOLUTION_METHODS = ['stated-facts', 'relevant-knowledge', 'elimination', 'study-result', 'giveaway', 'guess'];
// The giveaways that the form does not show. `answerShownByForm` holds that one.
export const GIVEAWAY_KINDS = ['implausible-alternatives', 'leaked-key'];
// The levels of docs/question-quality/difficulty.md. The reviewer gives one and never sees the tier. QUIZ-1342.
export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
export const READING_EFFORTS = ['low', 'medium', 'high'];
// How an answer stands under the given facts. `edge-case` is correct only in
// circumstances that the scenario does not suggest.
export const STANDINGS = ['defensible', 'edge-case', 'wrong'];
// The words of rule E95.3 that need a stated basis for the comparison. `first`
// compares only at the end of a question: `the first round` and `test-first` do not.
const COMPARING = /\b(best|most likely|most effective|(?<!-)first(?=\s*\?))\b/gi;
export const PARTS = ['setup', 'question', 'answer A', 'answer B', 'answer C', 'answer D', 'answers'];

const text = { type: 'string', minLength: 1 };
const texts = { type: 'array', items: text };
const label = { type: 'string', enum: LABELS };
const flag = { type: 'boolean' };
const maybeText = { type: 'string' };
const assumption = {
    type: 'object',
    properties: { text, kind: { type: 'string', enum: ASSUMPTION_KINDS }, changesAnswer: flag, resolvedBy: maybeText },
};
const otherReading = { type: 'object', properties: { reading: text, answer: label, removedByText: flag, resolvedBy: text } };
const answerDefense = {
    type: 'object',
    properties: {
        answer: label,
        argument: text,
        assumptions: texts,
        contradictsScenario: flag,
        standing: { type: 'string', enum: STANDINGS },
        reason: text,
        resolvedBy: maybeText,
    },
};
const comparison = { type: 'object', properties: { word: text, decidedBy: text, isStated: flag, changesAnswer: flag, resolvedBy: maybeText } };
const giveaway = { type: 'object', properties: { kind: { type: 'string', enum: GIVEAWAY_KINDS }, explanation: text, resolvedBy: text } };
const removable = { type: 'object', properties: { quote: text, reason: text } };
const unclear = { type: 'object', properties: { quote: text, developerSays: text } };
const finding = {
    type: 'object',
    properties: {
        part: { type: 'string', enum: PARTS },
        category: { type: 'string', enum: CATEGORIES },
        severity: { type: 'string', enum: SEVERITIES },
        explanation: text,
        recommendation: text,
    },
};

// Each property is required, and no other property is allowed.
export const REVIEW_SCHEMA = {
    type: 'object',
    properties: {
        questionKey: text,
        promptVersion: { type: 'string', enum: [PROMPT_VERSION] },
        paraphrase: text,
        inferredObjective: text,
        inferredConcept: text,
        givenInformation: texts,
        selectedAnswer: label,
        selectedReason: text,
        confidence: { type: 'number', minimum: 0, maximum: 1 },
        decisiveClues: texts,
        assumedKnowledge: texts,
        solutionMethod: { type: 'string', enum: SOLUTION_METHODS },
        developerFindsAnswer: flag,
        outsiderFindsAnswer: flag,
        difficulty: { type: 'string', enum: DIFFICULTIES },
        assumptions: { type: 'array', items: assumption },
        otherReadings: { type: 'array', items: otherReading },
        answerDefenses: { type: 'array', items: answerDefense },
        strongestCompetitor: label,
        comparisons: { type: 'array', items: comparison },
        removableSentences: { type: 'array', items: removable },
        unclearPhrases: { type: 'array', items: unclear },
        readingEffort: { type: 'string', enum: READING_EFFORTS },
        answerShownByForm: { type: 'string', enum: ['', ...LABELS] },
        giveaways: { type: 'array', items: giveaway },
        findings: { type: 'array', items: finding },
        verdict: { type: 'string', enum: VERDICTS },
    },
};

const typeOf = value => (Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value);

/** The problems of a value against a schema of this file. `at` names the value. */
export function schemaProblems(schema, value, at) {
    if (typeOf(value) !== schema.type) return [`${at} is ${typeOf(value)}, not ${schema.type}`];
    if (schema.enum && !schema.enum.includes(value)) return [`${at} is '${value}', not one of ${schema.enum.map(one => `'${one}'`).join(', ')}`];
    if (schema.minLength && value.trim().length < schema.minLength) return [`${at} is empty`];
    if (schema.minimum !== undefined && (value < schema.minimum || value > schema.maximum)) {
        return [`${at} is ${value}, not from ${schema.minimum} to ${schema.maximum}`];
    }
    if (schema.items) return value.flatMap((item, index) => schemaProblems(schema.items, item, `${at}[${index}]`));
    if (!schema.properties) return [];
    const names = Object.keys(schema.properties);
    const missing = names.filter(name => !(name in value)).map(name => `${at}.${name} is missing`);
    const extra = Object.keys(value).filter(name => !names.includes(name)).map(name => `${at}.${name} is not a field of the schema`);
    const inside = names.filter(name => name in value).flatMap(name => schemaProblems(schema.properties[name], value[name], `${at}.${name}`));
    return [...missing, ...extra, ...inside];
}

/** The labels that a review defends as fully correct under the stated conditions. */
export const defensibleAnswers = review => review.answerDefenses.filter(one => one.standing === 'defensible').map(one => one.answer);

const isUnstated = assumption => ['missing', 'study-result'].includes(assumption.kind);

/** The finding that states a giveaway of the form. A minor one does not. */
const formFinding = review => review.findings.find(one => one.category === 'guess-resistance' && one.severity !== 'minor');

/** The ways to find the selected answer with no reasoning. QUIZ-1325. The form can also point to another answer, and that gives nothing away. */
export function giveawaysOf(review) {
    const isShownByForm = review.answerShownByForm === review.selectedAnswer;
    return [
        ...(isShownByForm ? [{ text: `style: the form of the answers shows ${review.selectedAnswer}`, resolvedBy: formFinding(review)?.recommendation ?? '' }] : []),
        ...review.giveaways.map(one => ({ text: `${one.kind}: ${one.explanation}`, resolvedBy: one.resolvedBy })),
    ];
}

/**
 * The reasons that a review fails its question. QUIZ-1211, QUIZ-1223 and QUIZ-1325. A hidden
 * study result, a missing assumption or an undecided comparison fails it only when it changes the answer.
 * Zero defensible answers fail it, and so does each one after the selected answer.
 * An edge case does not. A giveaway fails it, and a sound deduction does not.
 */
export function contextFailures(review) {
    const missing = review.assumptions
        .filter(one => isUnstated(one) && one.changesAnswer)
        .map(one => ({ reason: one.kind === 'missing' ? 'assumption-missing' : 'study-result-hidden', text: one.text, resolvedBy: one.resolvedBy }));
    const undecided = review.comparisons
        .filter(one => !one.isStated && one.changesAnswer)
        .map(one => ({ reason: 'comparison-undecided', text: `${one.word}: ${one.decidedBy}`, resolvedBy: one.resolvedBy }));
    const failsAsAnswer = defensibleAnswers(review).length === 0
        ? one => one.answer === review.selectedAnswer
        : one => one.standing === 'defensible' && one.answer !== review.selectedAnswer;
    const reason = defensibleAnswers(review).length === 0 ? 'no-answer' : 'second-answer';
    const answers = review.answerDefenses
        .filter(failsAsAnswer)
        .map(one => ({ reason, text: `${one.answer}: ${one.reason}`, resolvedBy: one.resolvedBy }));
    const giveaways = giveawaysOf(review).map(one => ({ reason: 'answer-given-away', ...one }));
    return [...missing, ...undecided, ...answers, ...giveaways];
}

/** The problems of a solution method that the other fields do not support. QUIZ-1325. */
function methodProblems(review) {
    const failures = contextFailures(review);
    const has = (...reasons) => failures.some(one => reasons.includes(one.reason));
    const needs = {
        'stated-facts': [review.decisiveClues.length > 0, 'no decisive clue'],
        'study-result': [has('study-result-hidden'), 'no study-result assumption that changes the answer'],
        giveaway: [has('answer-given-away'), 'no giveaway of the selected answer'],
        guess: [has('study-result-hidden', 'assumption-missing', 'comparison-undecided', 'second-answer', 'no-answer'), 'nothing that leaves the answer open'],
    };
    const [isSupported, lack] = needs[review.solutionMethod] ?? [true];
    return isSupported ? [] : [`review.solutionMethod is ${review.solutionMethod}, and the review names ${lack}`];
}

/** The problems of the defense of each answer. QUIZ-1223. */
function defenseProblems(review) {
    const defended = review.answerDefenses.map(one => one.answer).sort();
    if (defended.join() !== LABELS.join()) return [`review.answerDefenses defends '${defended.join()}', not each of '${LABELS.join()}' one time`];
    const problems = [];
    const defensible = defensibleAnswers(review);
    if (defensible.length > 0 && !defensible.includes(review.selectedAnswer)) {
        problems.push(`review selects ${review.selectedAnswer}, and it defends ${defensible.join(' and ')}`);
    }
    if (review.strongestCompetitor === review.selectedAnswer) {
        problems.push(`review.strongestCompetitor is ${review.selectedAnswer}, which is the selected answer`);
    }
    for (const one of review.answerDefenses) {
        if (one.standing === 'defensible' && one.contradictsScenario) problems.push(`review calls ${one.answer} defensible, and its assumptions contradict the scenario`);
    }
    return problems;
}

// A reviewer can copy a quote with other quotation marks, or without the last period.
const plain = words => words.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replaceAll('`', '').replace(/\s+/g, ' ').replace(/[\s.,;:?!]+$/, '').trim();

/** A quote that the question does not have, so nothing is there to remove or to measure. QUIZ-1342. */
function quoteProblems(review, { setup = '', question, answers = [] }) {
    const shown = plain([setup, question, ...answers.map(one => one.text)].join('\n'));
    return ['removableSentences', 'unclearPhrases'].flatMap(field => review[field]
        .filter(one => !shown.includes(plain(one.quote)))
        .map(one => `review.${field} quotes '${one.quote}', and the question does not say it`));
}

/** The problems of one review of one blind question. */
export function reviewProblems(review, blindQuestion) {
    const problems = schemaProblems(REVIEW_SCHEMA, review, 'review');
    if (problems.length > 0) return problems;
    if (review.questionKey !== blindQuestion.questionKey) {
        problems.push(`review.questionKey is '${review.questionKey}', and the question has '${blindQuestion.questionKey}'`);
    }
    problems.push(...defenseProblems(review), ...methodProblems(review), ...quoteProblems(review, blindQuestion));
    if (review.answerShownByForm === review.selectedAnswer && !formFinding(review)) {
        problems.push('review says that the form shows the selected answer, and it has no major guess-resistance finding');
    }
    const compared = review.comparisons.map(one => one.word.toLowerCase());
    const skipped = (blindQuestion.question.match(COMPARING) ?? []).filter(word => !compared.some(one => one.includes(word.toLowerCase())));
    problems.push(...skipped.map(word => `review.comparisons has no entry for '${word}', and the question says it`));
    if (['reword', 'replace'].includes(review.verdict) && review.findings.length === 0) problems.push(`review.verdict is ${review.verdict}, and it has no finding`);
    const serious = review.findings.find(one => one.severity !== 'minor');
    if (review.verdict === 'keep' && serious) problems.push(`review.verdict is keep, and a finding is a ${serious.severity}`);
    const failures = contextFailures(review);
    if (review.verdict === 'keep' && failures.length > 0) problems.push(`review.verdict is keep, and the review fails the question: ${failures[0].text}`);
    if (review.verdict === 'keep' && !review.developerFindsAnswer) problems.push('review.verdict is keep, and a developer does not find the answer');
    const openReading = review.otherReadings.find(one => !one.removedByText);
    if (review.verdict === 'keep' && openReading) problems.push(`review.verdict is keep, and the text does not remove another reading: ${openReading.reading}`);
    const unresolved = [...failures, ...review.assumptions.filter(one => isUnstated(one) && !one.changesAnswer)]
        .filter(one => one.resolvedBy.trim() === '');
    problems.push(...unresolved.map(one => `review names no information that resolves '${one.text}'`));
    return problems;
}

/** Reads one JSON file for each question. Returns the values by position and the problems. */
export function readEach(folder, questions, problemsOf) {
    const values = {};
    const problems = [];
    for (const question of questions) {
        const file = join(folder, `${question.position}.json`);
        if (!existsSync(file)) {
            problems.push(`${file}: does not exist`);
            continue;
        }
        let value;
        try {
            value = JSON.parse(readFileSync(file, 'utf8'));
        } catch (error) {
            problems.push(`${file}: is not JSON (${error.message})`);
            continue;
        }
        const found = problemsOf(value, question);
        problems.push(...found.map(problem => `${file}: ${problem}`));
        if (found.length === 0) values[question.position] = value;
    }
    return { values, problems };
}

/** Reads the reviews of a folder. Returns the blind file, the reviews by position and the problems. */
export function readReviews(folder) {
    const blindFile = join(folder, 'blind.json');
    if (!existsSync(blindFile)) return { blind: undefined, reviews: {}, problems: [`${blindFile}: does not exist`] };
    const blind = JSON.parse(readFileSync(blindFile, 'utf8'));
    const { values: reviews, problems } = readEach(join(folder, 'reviews'), blind.questions, reviewProblems);
    return { blind, reviews, problems };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const folder = process.argv[2];
    if (!folder) {
        console.error('usage: node review-schema.mjs <review folder>');
        process.exit(1);
    }
    const { blind, problems } = readReviews(resolve(folder));
    for (const problem of problems) console.error(problem);
    console.log(`${blind?.questions.length ?? 0} question(s) checked, ${problems.length} problem(s)`);
    if (problems.length > 0) process.exit(1);
}
