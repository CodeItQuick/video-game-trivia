// Checks the explanation reviews of a folder, and records which ones are approved. QUIZ-1226 and QUIZ-1327.
//
//   node .claude/skills/reviewing-question-clarity/scripts/explanation-reviews.mjs <review folder>
//
// The folder holds explanations.json, from `npm run explanation-input`, and one
// explanation-reviews/<position>.json for each question. The script writes
// explanation-results.json. Rule QQ031 of check-questions.ts reads its `status` by
// `explanationKey`, so a rewrite of the question or the explanation has no approval.
// A row of an older brief stays in explanation-results.json and counts for the text that it
// read. A new review must fit the present brief, so no changed text gets an old approval.
//
// Exits 1 when a review is missing or does not fit the schema, and when an
// explanation is blocked.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readEach, schemaProblems } from './review-schema.mjs';

export const EXPLANATION_PROMPT_VERSION = 'explanation-brief-2';
// A failure of one of these is a contradictory or a stale explanation, or one that invents a fact or a cause.
const BLOCKING = ['agrees-with-key', 'agrees-with-text', 'adds-no-premise', 'adds-no-cause'];
export const CHECKS = [
    ...BLOCKING, 'explains-key', 'answers-distractor', 'separates-inference', 'states-limits', 'states-lesson', 'starts-with-principle', 'transfers',
];
const TRANSFERRED = 'new-situation';
export const TRANSFER_KINDS = [TRANSFERRED, 'paraphrase', 'paper-ranking', 'no-principle'];

const text = { type: 'string', minLength: 1 };

// Each property is required, and no other property is allowed.
export const EXPLANATION_SCHEMA = {
    type: 'object',
    properties: {
        explanationKey: text,
        promptVersion: { type: 'string', enum: [EXPLANATION_PROMPT_VERSION] },
        strongestDistractor: { type: 'string', enum: ['a', 'b', 'e'] },
        transfer: {
            type: 'object',
            properties: { principle: text, situation: text, action: text, difference: text, stopsWhere: text, kind: { type: 'string', enum: TRANSFER_KINDS } },
        },
        checks: {
            type: 'array',
            items: {
                type: 'object',
                properties: { check: { type: 'string', enum: CHECKS }, passes: { type: 'boolean' }, reason: text, suggestedFix: { type: 'string' } },
            },
        },
    },
};

/** The problems of one review of one explanation. */
export function explanationReviewProblems(review, question) {
    const problems = schemaProblems(EXPLANATION_SCHEMA, review, 'review');
    if (problems.length > 0) return problems;
    if (review.explanationKey !== question.explanationKey) {
        problems.push(`review.explanationKey is '${review.explanationKey}', and the question has '${question.explanationKey}'`);
    }
    const checked = review.checks.map(one => one.check);
    if ([...checked].sort().join() !== [...CHECKS].sort().join()) {
        problems.push(`review.checks has '${checked.join()}', not each of '${CHECKS.join()}' one time`);
    }
    const { kind } = review.transfer;
    if (review.checks.some(one => one.check === 'transfers' && one.passes !== (kind === TRANSFERRED))) {
        problems.push(`review.checks and review.transfer disagree: transfers passes only for '${TRANSFERRED}', and the kind is '${kind}'`);
    }
    const withoutFix = review.checks.filter(one => !one.passes && one.suggestedFix.trim() === '');
    problems.push(...withoutFix.map(one => `review.checks fails ${one.check}, and it has no suggestedFix`));
    return problems;
}

/** `blocked` for a failure of a blocking check, `revise` for another failure, or `approved`. */
export function statusOf(review) {
    const failed = review.checks.filter(one => !one.passes);
    if (failed.some(one => BLOCKING.includes(one.check))) return 'blocked';
    return failed.length > 0 ? 'revise' : 'approved';
}

/** One result row for each reviewed explanation. */
export function explanationResults(questions, reviews) {
    return questions.map(({ position, questionKey, explanationKey }) => {
        const review = reviews[position];
        const failures = review.checks.filter(one => !one.passes).map(({ check, reason, suggestedFix }) => ({ check, reason, suggestedFix }));
        const { promptVersion, strongestDistractor, transfer } = review;
        return { position, questionKey, explanationKey, promptVersion, status: statusOf(review), strongestDistractor, transfer, failures };
    });
}

/** The rows of the earlier runs of a folder, with the new row in place of an old row for the same text. */
export function mergedResults(earlier, results) {
    const renewed = new Set(results.map(row => row.explanationKey));
    return [...earlier.filter(row => !renewed.has(row.explanationKey)), ...results];
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const folder = resolve(process.argv[2] ?? '');
    const inputFile = join(folder, 'explanations.json');
    if (!process.argv[2] || !existsSync(inputFile)) {
        console.error(`usage: node explanation-reviews.mjs <review folder>, and the folder needs explanations.json: ${inputFile}`);
        process.exit(1);
    }
    const { bank, file, questions } = JSON.parse(readFileSync(inputFile, 'utf8'));
    const { values, problems } = readEach(join(folder, 'explanation-reviews'), questions, explanationReviewProblems);
    if (problems.length > 0) {
        for (const problem of problems) console.error(problem);
        process.exit(1);
    }
    const resultsFile = join(folder, 'explanation-results.json');
    const earlier = existsSync(resultsFile) ? JSON.parse(readFileSync(resultsFile, 'utf8')).results : [];
    const results = explanationResults(questions, values);
    writeFileSync(resultsFile, JSON.stringify({ bank, file, results: mergedResults(earlier, results) }, undefined, 2) + '\n');
    for (const row of results) {
        console.log(`#${row.position}  ${row.status}`);
        for (const { check, reason, suggestedFix } of row.failures) console.log(`      fails ${check}: ${reason} Fix: ${suggestedFix}`);
    }
    const blocked = results.filter(row => row.status === 'blocked').length;
    console.log(`${results.length} explanation(s) reviewed, ${results.filter(row => row.status === 'approved').length} approved, ${blocked} blocked`);
    if (blocked > 0) process.exit(1);
}
