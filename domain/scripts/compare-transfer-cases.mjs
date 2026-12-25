#!/usr/bin/env node
// Prepares the transfer cases for any reviewer, and compares its reviews with the expected outcomes. QUIZ-1328.
//
//     node domain/scripts/compare-transfer-cases.mjs --prepare <folder> [--seed <text>]
//     node domain/scripts/compare-transfer-cases.mjs <folder> [--json]
//     node domain/scripts/compare-transfer-cases.mjs --stored
//
// docs/question-quality/transfer-cases.md describes the cases. The first form writes `<folder>/1/blind.json` and
// `<folder>/2/blind.json`. A case and its variant are never in the same file, because a reviewer that reads both
// sees what changed. The folder holds no key. The second form makes the key again from the seed in blind.json,
// and reads `<folder>/<set>/reviews/<position>.json`.
//
// `--stored` compares the run in docs/question-quality/transfer-run, and also exits 1 when an older brief gave it.
// `npm run questions:check` runs this form, so a new brief needs a new run. QUIZ-1332.
//
// It exits 1 when a review is a false pass, a false rejection or missing. A known miss does not count. It exits 2 when it cannot run.
import { execFileSync } from 'node:child_process';
import { hash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { PROMPT_VERSION } from '../../.claude/skills/reviewing-question-clarity/scripts/review-schema.mjs';
import { readBankFile, wordsOf } from './read-bank.mjs';
import { compareCases, comparisonText, expectedProblems, reviewProblems } from './transfer-cases/compare.mjs';

const DOMAIN = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FIXTURES = path.join(DOMAIN, '../docs/question-quality/fixtures');
const QUESTIONS = path.join(FIXTURES, 'transfer-questions.ts');
const STORED = path.join(DOMAIN, '../docs/question-quality/transfer-run');
const USAGE = 'usage: compare-transfer-cases.mjs --prepare <folder> [--seed <text>] | <folder> [--json] | --stored';

function readJson(file) {
    try {
        return JSON.parse(readFileSync(file, 'utf8'));
    } catch (error) {
        throw new Error(`cannot read ${file}: ${error.message}`, { cause: error });
    }
}

const wordsHash = question => hash('sha256', wordsOf(question), 'hex').slice(0, 12);

function readCases() {
    const questions = readBankFile(QUESTIONS).questions.map((one, index) => ({ ...one, position: index + 1 }));
    const { cases } = readJson(path.join(FIXTURES, 'transfer-expected.json'));
    const problems = expectedProblems(questions, cases, wordsHash);
    if (problems.length > 0) {throw new Error(problems.join('\n'));}
    return { sets: Map.groupBy(questions, one => String(one.set)), cases };
}

/**
The blind form and the key of some cases, from the script that writes them for a bank.
*/
function blindFormOf(questions, seed) {
    const folder = mkdtempSync(path.join(tmpdir(), 'transfer-cases-'));
    try {
        const command = ['--no-deprecation', 'node_modules/ts-node/dist/bin.js', '--transpile-only', '--project', 'scripts/tsconfig.json', 'scripts/blind-questions.ts'];
        const positions = questions.map(one => one.position).join(',');
        execFileSync(process.execPath, [...command, QUESTIONS, '--out', folder, '--only', positions, '--seed', seed], { cwd: DOMAIN, stdio: ['ignore', 'ignore', 'inherit'] });
        return { blind: readJson(path.join(folder, 'blind.json')), key: readJson(path.join(folder, 'key.json')) };
    } finally {
        rmSync(folder, { recursive: true, force: true });
    }
}

function prepare(folder, seed) {
    const { sets } = readCases();
    const files = new Map(sets.keys().map(set => [set, path.join(folder, set, 'blind.json')]));
    const present = files.values().find(file => existsSync(file));
    if (present) {throw new Error(`${present} exists. Use a new folder, because the reviews of a folder belong to its blind form`);}
    for (const [set, file] of files) {
        const { blind } = blindFormOf(sets.get(set), seed);
        mkdirSync(path.join(folder, set), { recursive: true });
        writeFileSync(file, `${JSON.stringify(blind, undefined, 2)}\n`);
        console.log(`${blind.questions.length} blind question(s) written to ${file}`);
    }
}

function readReview(folder, { position, questionKey }) {
    const file = path.join(folder, 'reviews', `${position}.json`);
    if (!existsSync(file)) {return;}
    const review = readJson(file);
    const problems = reviewProblems(review, questionKey);
    if (problems.length > 0) {throw new Error(`${file}: ${problems.join(', ')}`);}
    return review;
}

/**
The label of the key and the review of each case of one set.
*/
function readSet(folder, questions) {
    const given = readJson(path.join(folder, 'blind.json'));
    const { blind, key } = blindFormOf(questions, String(given.seed));
    if (!isDeepStrictEqual(given, blind)) {throw new Error(`${path.join(folder, 'blind.json')} is not the blind form of the present cases. Prepare a new folder`);}
    return questions.map(({ case: name, position }) => {
        const entry = key.questions.find(one => one.position === position);
        return { name, correct: entry.correct, review: readReview(folder, entry) };
    });
}

function compare(folder, { isJson, version }) {
    const { sets, cases } = readCases();
    const read = [...sets].flatMap(([set, questions]) => readSet(path.join(folder, set), questions));
    const correct = Object.fromEntries(read.map(one => [one.name, one.correct]));
    const reviews = Object.fromEntries(read.map(one => [one.name, one.review]));
    const rows = compareCases(cases, correct, reviews);
    const versions = [...new Set(read.filter(one => one.review).map(one => one.review.promptVersion ?? 'no version'))];
    console.log(isJson ? JSON.stringify({ promptVersions: versions, cases: rows }, undefined, 2) : `Reviewer: ${versions.join(', ') || 'no review'}\n${comparisonText(rows)}`);
    const isPresent = version === undefined || versions.every(one => one === version);
    if (!isPresent) {console.log(`The stored run is not of ${version}. Run the cases again, as docs/question-quality/transfer-cases.md says`);}
    return isPresent && rows.every(one => ['correct', 'known miss'].includes(one.result)) ? 0 : 1;
}

function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: { prepare: { type: 'string' }, seed: { type: 'string', default: 'transfer-cases-1' }, json: { type: 'boolean' }, stored: { type: 'boolean' } },
    });
    if ([values.prepare, values.stored, ...positionals].filter(Boolean).length !== 1) {throw new Error(USAGE);}
    if (values.stored) {return compare(STORED, { version: PROMPT_VERSION });}
    if (!values.prepare) {return compare(positionals[0], { isJson: values.json });}
    prepare(values.prepare, values.seed);
    return 0;
}

try {
    process.exitCode = main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
