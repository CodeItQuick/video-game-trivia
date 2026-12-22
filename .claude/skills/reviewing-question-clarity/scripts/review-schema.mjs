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

export const PROMPT_VERSION = 'reviewer-brief-2';
export const LABELS = ['A', 'B', 'C', 'D'];
// The nine requirements of docs/question-quality/precedence.md, in its order.
export const CATEGORIES = [
    'factual-correctness', 'one-defensible-answer', 'sufficient-information', 'comprehension',
    'practical-relevance', 'distractor-quality', 'guess-resistance', 'brevity', 'consistent-style',
];
export const SEVERITIES = ['blocker', 'major', 'minor'];
export const VERDICTS = ['keep', 'reword', 'replace', 'escalate'];
export const ASSUMPTION_KINDS = ['stated', 'prior-knowledge', 'missing'];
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
const otherReading = { type: 'object', properties: { reading: text, answer: label, resolvedBy: text } };
const wrongAnswerCondition = {
    type: 'object',
    properties: { answer: label, circumstances: text, fitsScenario: flag, equallyDefensible: flag, resolvedBy: maybeText },
};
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
        givenInformation: texts,
        missingContext: texts,
        explanationOnly: texts,
        selectedAnswer: label,
        selectedReason: text,
        confidence: { type: 'number', minimum: 0, maximum: 1 },
        answerableWithoutKnowledge: flag,
        defensibleAnswers: { type: 'array', items: label },
        assumptions: { type: 'array', items: assumption },
        otherReadings: { type: 'array', items: otherReading },
        wrongAnswerConditions: { type: 'array', items: wrongAnswerCondition },
        secondReadWords: texts,
        answerShownByForm: { type: 'string', enum: ['', ...LABELS] },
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

/**
 * The reasons that a review fails its question for context. QUIZ-1211. A missing
 * assumption fails it only when it changes the answer, and a wrong answer fails it
 * only when its circumstances fit the scenario and it is equally defensible.
 */
export function contextFailures(review) {
    const missing = review.assumptions
        .filter(one => one.kind === 'missing' && one.changesAnswer)
        .map(one => ({ reason: 'assumption-missing', text: one.text, resolvedBy: one.resolvedBy }));
    const secondAnswers = review.wrongAnswerConditions
        .filter(one => one.fitsScenario && one.equallyDefensible)
        .map(one => ({ reason: 'second-answer', text: `${one.answer}: ${one.circumstances}`, resolvedBy: one.resolvedBy }));
    return [...missing, ...secondAnswers];
}

/** The problems of one review of one blind question. */
export function reviewProblems(review, blindQuestion) {
    const problems = schemaProblems(REVIEW_SCHEMA, review, 'review');
    if (problems.length > 0) return problems;
    if (review.questionKey !== blindQuestion.questionKey) {
        problems.push(`review.questionKey is '${review.questionKey}', and the question has '${blindQuestion.questionKey}'`);
    }
    const hasBlocker = review.findings.some(one => one.severity === 'blocker');
    if (review.verdict === 'keep' && hasBlocker) problems.push('review.verdict is keep, and a finding is a blocker');
    const failures = contextFailures(review);
    if (review.verdict === 'keep' && failures.length > 0) problems.push(`review.verdict is keep, and the review fails for context: ${failures[0].text}`);
    if (review.verdict === 'keep' && review.defensibleAnswers.length !== 1) {
        problems.push(`review.verdict is keep, and ${review.defensibleAnswers.length} answers are defensible`);
    }
    for (const one of review.wrongAnswerConditions) {
        if (one.answer === review.selectedAnswer) problems.push(`review.wrongAnswerConditions names ${one.answer}, which is the selected answer`);
    }
    const unresolved = [...failures, ...review.assumptions.filter(one => one.kind === 'missing' && !one.changesAnswer)]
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
