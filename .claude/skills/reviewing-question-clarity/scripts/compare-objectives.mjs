// Compares the objective that a blind reviewer inferred with the written one. QUIZ-1209.
//
//   node .claude/skills/reviewing-question-clarity/scripts/compare-objectives.mjs --prepare <review folder>
//   node .claude/skills/reviewing-question-clarity/scripts/compare-objectives.mjs <review folder>
//
// The first form writes objectives.json: for each question with an intent, the
// inferred objective next to the written one. It refuses while results.json does
// not exist, because reveal-reviews.mjs writes that file only after each blind
// review is on disk. It also refuses when a review changed after that. The intent
// comes from key.json, which no reviewer reads.
//
// The second form checks one comparisons/<position>.json for each question of
// objectives.json, writes objective-results.json and prints each flag. A flag is a
// finding and does not fail the script. A comparison that is missing or does not
// fit the schema fails it.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { reveal } from './reveal-reviews.mjs';
import { readEach, readReviews, schemaProblems } from './review-schema.mjs';

export const OBJECTIVE_PROMPT_VERSION = 'objective-brief-1';
// Rule QQ030: a question that tests one of these by accident.
const ACCIDENTS = ['vocabulary', 'reading', 'research-trivia'];
export const FLAG_KINDS = ['different-concept', ...ACCIDENTS, 'no-knowledge'];

const text = { type: 'string', minLength: 1 };

// Each property is required, and no other property is allowed.
export const COMPARISON_SCHEMA = {
    type: 'object',
    properties: {
        questionKey: text,
        promptVersion: { type: 'string', enum: [OBJECTIVE_PROMPT_VERSION] },
        sameConcept: { type: 'boolean' },
        reason: text,
        flags: {
            type: 'array',
            items: {
                type: 'object',
                properties: { kind: { type: 'string', enum: FLAG_KINDS }, explanation: text, suggestedFix: text },
            },
        },
    },
};

/** What the comparing agent reads, and the positions of the questions with no intent. */
export function objectivePairs(blind, key, reviews) {
    const questions = [];
    const withoutIntent = [];
    for (const { position, intent } of key.questions) {
        if (!intent) {
            withoutIntent.push(position);
            continue;
        }
        const { questionKey, setup, question, answers } = blind.questions.find(one => one.position === position);
        const { inferredObjective, selectedReason, answerableWithoutKnowledge } = reviews[position];
        const { learningObjective, assessmentType, requiredKnowledge } = intent;
        questions.push({
            position, questionKey, setup, question, answers,
            written: { learningObjective, assessmentType, requiredKnowledge },
            blindReview: { inferredObjective, selectedReason, answerableWithoutKnowledge },
        });
    }
    return { questions, withoutIntent };
}

/** The problems of one comparison of one pair. */
export function comparisonProblems(comparison, pair) {
    const problems = schemaProblems(COMPARISON_SCHEMA, comparison, 'comparison');
    if (problems.length > 0) return problems;
    if (comparison.questionKey !== pair.questionKey) {
        problems.push(`comparison.questionKey is '${comparison.questionKey}', and the question has '${pair.questionKey}'`);
    }
    const kinds = comparison.flags.map(flag => flag.kind);
    if (comparison.sameConcept === kinds.includes('different-concept')) {
        problems.push(`comparison.sameConcept is ${comparison.sameConcept}, and the flags do not agree with it`);
    }
    if (pair.blindReview.answerableWithoutKnowledge && !kinds.includes('no-knowledge')) {
        problems.push('comparison has no no-knowledge flag, and the blind reviewer needed no knowledge');
    }
    return problems;
}

/** One result row for each compared question. */
export function objectiveResults(pairs, comparisons) {
    return pairs.map(({ position, questionKey }) => {
        const { sameConcept, reason, flags } = comparisons[position];
        const named = flags.map(flag => ({ ...flag, ...(ACCIDENTS.includes(flag.kind) && { rule: 'QQ030' }) }));
        return { position, questionKey, sameConcept, reason, flags: named };
    });
}

function fail(lines) {
    for (const line of lines) console.error(line);
    process.exit(1);
}

function save(file, value) {
    writeFileSync(file, JSON.stringify(value, undefined, 2) + '\n');
}

/** The pairs of a folder, from reviews that did not change after results.json recorded them. */
function pairsOf(folder) {
    const resultsFile = join(folder, 'results.json');
    if (!existsSync(resultsFile)) {
        fail([`${resultsFile}: does not exist. Run reveal-reviews.mjs first, so that each blind review is recorded.`]);
    }
    const { blind, reviews, problems } = readReviews(folder);
    if (problems.length > 0) fail(problems);
    const key = JSON.parse(readFileSync(join(folder, 'key.json'), 'utf8'));
    if (!isDeepStrictEqual(JSON.parse(readFileSync(resultsFile, 'utf8')).results, reveal(blind, key, reviews))) {
        fail([`${resultsFile}: does not agree with the reviews. Run reveal-reviews.mjs again.`]);
    }
    return { bank: blind.bank, file: blind.file, ...objectivePairs(blind, key, reviews) };
}

function prepare(folder) {
    const comparisons = join(folder, 'comparisons');
    if (existsSync(comparisons) && readdirSync(comparisons).length > 0) {
        fail([`${comparisons}: holds the comparisons of an earlier run. Delete them first.`]);
    }
    const pairs = pairsOf(folder);
    const { questions, withoutIntent } = pairs;
    save(join(folder, 'objectives.json'), pairs);
    console.log(`${questions.length} question(s) to compare`);
    if (withoutIntent.length > 0) console.log(`no written objective, not compared: ${withoutIntent.map(position => `#${position}`).join(', ')}`);
}

function check(folder) {
    const file = join(folder, 'objectives.json');
    if (!existsSync(file)) fail([`${file}: does not exist. Run this script with --prepare first.`]);
    const pairs = JSON.parse(readFileSync(file, 'utf8'));
    if (!isDeepStrictEqual(pairs, pairsOf(folder))) fail([`${file}: does not agree with the reviews. Delete comparisons/ and run --prepare again.`]);
    const { bank, file: bankFile, questions, withoutIntent } = pairs;
    const { values, problems } = readEach(join(folder, 'comparisons'), questions, comparisonProblems);
    if (problems.length > 0) fail(problems);
    const results = objectiveResults(questions, values);
    save(join(folder, 'objective-results.json'), { bank, file: bankFile, withoutIntent, results });
    for (const row of results) {
        console.log(`#${row.position}  ${row.sameConcept ? 'same concept' : 'different concept'}`);
        for (const { kind, rule, explanation, suggestedFix } of row.flags) {
            console.log(`      ${rule ? `${rule} ` : ''}${kind}: ${explanation} Fix: ${suggestedFix}`);
        }
    }
    console.log(`${results.length} question(s) compared, ${results.filter(row => row.flags.length > 0).length} with a flag, ${withoutIntent.length} with no written objective`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const [first, second] = process.argv.slice(2);
    const folder = first === '--prepare' ? second : first;
    if (!folder) fail(['usage: node compare-objectives.mjs [--prepare] <review folder>']);
    (first === '--prepare' ? prepare : check)(resolve(folder));
}
