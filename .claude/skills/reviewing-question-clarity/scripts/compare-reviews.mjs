// Compares the first and the second blind review of a question. QUIZ-1224.
//
//   node .claude/skills/reviewing-question-clarity/scripts/compare-reviews.mjs <review folder>
//
// reveal-reviews.mjs names the questions that need a second review. This script
// checks one second-reviews/<position>.json for each of them, by the schema of the
// first review, and compares the two. A question that both reviews fail is blocked.
// Each conflict starts an investigation, and a person or a session that can
// read the evidence writes it to investigations/<position>.json.
//
// It writes second-results.json. It exits 1 when a file is missing or does not fit
// its schema, and while a conflict has no investigation.

import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readRecorded, reveal, secondReviewReasons } from './reveal-reviews.mjs';
import { readEach, reviewProblems, schemaProblems } from './review-schema.mjs';

const text = { type: 'string', minLength: 1 };
// What an investigation can find, and what each finding does to the question. A key that only the
// evidence shows is a hidden study result, so that cause blocks. QUIZ-1325. When the text gives the
// data and a reviewer misread it, the cause is `odd-review`.
export const CAUSES = {
    'fact-missing': 'blocked',
    'two-defensible-answers': 'blocked',
    'factual-defect': 'blocked',
    'evidence-unknown-to-reviewer': 'blocked',
    'answer-given-away': 'blocked',
    'odd-review': 'cleared',
    open: 'for-the-user',
};

// Each property is required, and no other property is allowed.
export const INVESTIGATION_SCHEMA = {
    type: 'object',
    properties: {
        questionKey: text,
        cause: { type: 'string', enum: Object.keys(CAUSES) },
        sameObjective: { type: 'boolean' },
        explanation: text,
        fix: { type: 'string' },
    },
};

/** The problems of one investigation of one question. */
export function investigationProblems(investigation, question) {
    const problems = schemaProblems(INVESTIGATION_SCHEMA, investigation, 'investigation');
    if (problems.length > 0) return problems;
    if (investigation.questionKey !== question.questionKey) {
        problems.push(`investigation.questionKey is '${investigation.questionKey}', and the question has '${question.questionKey}'`);
    }
    if (CAUSES[investigation.cause] === 'blocked' && investigation.fix.trim() === '') problems.push('investigation blocks the question, and names no fix');
    if (CAUSES[investigation.cause] === 'cleared' && !investigation.sameObjective) problems.push('investigation clears the question, and the two reviewers read two objectives');
    return problems;
}

const statesFactualDefect = row => row.categories.includes('factual-correctness');

/** The conflicts between two reviews of one question, and between a review and the key. */
function conflictsOf(first, second) {
    const conflicts = [];
    if (first.selectedAnswer !== second.selectedAnswer) conflicts.push('the reviewers chose different answers');
    else if (!first.agreesWithKey) conflicts.push('both reviewers chose an answer that is not the key');
    if (first.contextFailures.length > 0 !== second.contextFailures.length > 0) conflicts.push('one review fails the question, and one does not');
    if ((first.verdict === 'escalate') !== (second.verdict === 'escalate')) conflicts.push('one verdict is escalate');
    if (first.verdict === 'escalate' && second.verdict === 'escalate') conflicts.push('both verdicts are escalate');
    if (statesFactualDefect(first) || statesFactualDefect(second)) conflicts.push('a review states a factual defect');
    return conflicts;
}

/**
 * One comparison of two result rows. The reviewers cannot see the evidence, so
 * their agreement does not clear a factual defect: that starts an investigation too.
 * An investigation does not clear a question that both reviews fail, and such a
 * question with no other conflict needs none.
 */
export function compareReviews(first, second, investigation) {
    const conflicts = conflictsOf(first, second);
    const bothFail = first.contextFailures.length > 0 && second.contextFailures.length > 0;
    const decided = investigation ? CAUSES[investigation.cause] : 'to-investigate';
    const settled = conflicts.length === 0 ? 'agreed' : decided;
    const status = bothFail && ['agreed', 'cleared'].includes(settled) ? 'blocked' : settled;
    const side = ({ selectedAnswer, selectedSlot, agreesWithKey, verdict, inferredObjective, contextFailures, missingFacts }) =>
        ({ selectedAnswer, selectedSlot, agreesWithKey, verdict, inferredObjective, contextFailures, missingFacts });
    return {
        position: first.position,
        questionKey: first.questionKey,
        status,
        conflicts,
        first: side(first),
        second: side(second),
        ...(investigation && { investigation }),
    };
}

function fail(lines) {
    for (const line of lines) console.error(line);
    process.exit(1);
}

function print(row, folder) {
    console.log(`#${row.position}  ${row.status}  ${row.conflicts.join('; ')}`);
    for (const [name, review] of [['first', row.first], ['second', row.second]]) {
        console.log(`      ${name}: chose ${review.agreesWithKey ? 'the key' : `slot ${review.selectedSlot}, not the key`}, ${review.verdict}. Objective: ${review.inferredObjective}`);
        for (const one of review.contextFailures) console.log(`        fails, ${one.reason}: ${one.text} Resolved by: ${one.resolvedBy}`);
        const failing = review.contextFailures.map(one => one.text);
        for (const one of review.missingFacts.filter(fact => !failing.includes(fact.text))) console.log(`        missing, and the answer stays: ${one.text} Resolved by: ${one.resolvedBy}`);
    }
    if (row.investigation) console.log(`      ${row.investigation.cause}: ${row.investigation.explanation} Fix: ${row.investigation.fix || 'none'}`);
    if (row.status === 'for-the-user') {
        console.log(`      give the user ${join(folder, 'reviews', `${row.position}.json`)} and ${join(folder, 'second-reviews', `${row.position}.json`)}`);
    }
}

/** The comparisons of a folder, from the reviews and the investigations on disk, or the problems. */
export function secondResults(folder) {
    const { blind, key, rows, problems } = readRecorded(folder);
    if (problems.length > 0) return { problems };
    const positions = new Set(rows.filter(row => secondReviewReasons(row).length > 0).map(row => row.position));
    const questions = blind.questions.filter(one => positions.has(one.position));
    const second = readEach(join(folder, 'second-reviews'), questions, reviewProblems);
    const investigations = join(folder, 'investigations');
    const names = existsSync(investigations) ? readdirSync(investigations) : [];
    const unasked = names.filter(name => !questions.some(one => `${one.position}.json` === name));
    if (unasked.length > 0) return { problems: unasked.map(name => `${join(investigations, name)}: this question has no second review, so nothing reads the investigation`) };
    const investigated = questions.filter(one => existsSync(join(investigations, `${one.position}.json`)));
    const found = readEach(investigations, investigated, investigationProblems);
    if (second.problems.length + found.problems.length > 0) return { problems: [...second.problems, ...found.problems] };
    const secondRows = reveal(blind, { questions: key.questions.filter(one => positions.has(one.position)) }, second.values);
    const results = secondRows.map(row => compareReviews(rows.find(one => one.position === row.position), row, found.values[row.position]));
    return { problems: [], blind, secondRows, secondReviews: second.values, results };
}

function run(folder) {
    const { problems, blind, results } = secondResults(folder);
    if (problems.length > 0) fail(problems);
    writeFileSync(join(folder, 'second-results.json'), JSON.stringify({ bank: blind.bank, file: blind.file, results }, undefined, 2) + '\n');
    for (const row of results) print(row, folder);
    const left = results.filter(row => row.status === 'to-investigate').length;
    console.log(`${results.length} question(s) with a second review, ${left} to investigate`);
    if (left > 0) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    if (!process.argv[2]) fail(['usage: node compare-reviews.mjs <review folder>']);
    run(resolve(process.argv[2]));
}
