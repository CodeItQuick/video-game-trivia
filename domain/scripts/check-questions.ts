#!/usr/bin/env node
// Fails the domain build when a bank breaks an id rule of ADR 0006 (QUIZ-1262)
// or holds an intent that is not valid (QUIZ-1207), such as one that names a claim
// that is not in the ledger (rule QQ029, QUIZ-1225). It also fails a block, a table or a list of a
// setup that the app cannot show, and a JavaScript, TypeScript or JSON block that does not parse (QUIZ-1344).
//
// With `--since <git ref>` it also runs rules QQ027 and QQ028: a bank question that is new
// or changed since the branch left that ref must state a learning objective,
// and a rationale for each wrong answer. A wrong answer that changed needs a new
// rationale, unless the `id` of the question pins its old key (a cosmetic edit).
//     npm run check-questions -- --since main
// Rule QQ037 asks if it needs software knowledge, and which reasoning it needs. Without `--since` it
// fails a question of the senior or staff tier that asks only for recall.
// Rule QQ031 asks for an explanation too, with a review of the present brief that approved the present words and claims.
//
// With `--keys <bank file>` it prints the key of each question of that file, and
// checks nothing. An author copies a key into an `id` before a cosmetic edit.
//     npm run check-questions -- --keys src/devops-questions/rookie.ts
//
// It reads domain/src through ts-node, not the compiled dist (QUIZ-879).
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { changedWithoutDepth, changedWithoutObjective, changedWithoutRationale, idProblems, intentProblems, keyOf, type BankFile } from './checks/question-check.js';
import { EXPLANATION_PROMPT_VERSION } from '../../.claude/skills/reviewing-question-clarity/scripts/explanation-reviews.mjs';
import { mergeBase, movedQuestions, questionsAt } from './bank-history.mjs';
import { setupProblems } from './checks/setup-check.js';
import { explanationProblems, explanationStatuses } from './checks/explanation-check.js';
import { questionsOf, questionsOfText } from './load-bank.js';
import { BANKS_FOLDER } from './read-bank.mjs';

const DOMAIN = path.join(__dirname, '..');
// A test gives `--root`, a repository of its own.
const rootAt = process.argv.indexOf('--root');
const ROOT = rootAt === -1 ? path.join(DOMAIN, '..') : path.resolve(process.argv[rootAt + 1] ?? '');
const SRC = path.join(ROOT, BANKS_FOLDER);
const LEDGERS = path.join(ROOT, 'docs/research/practice');
const BANK_FOLDER = /-questions$/;

/**
Each claim of the ledger of the area, with its grade.
*/
function claimGradesOf(folder: string): Map<string, string> {
    const area = folder.replace(BANK_FOLDER, '').replaceAll('-', '_');
    const ledger = path.join(LEDGERS, `${area}.md`);
    if (!existsSync(ledger)) {return new Map();}
    const rows = readFileSync(ledger, 'utf8').matchAll(new RegExp(String.raw`^\| (${area}-\d+) \|.*`, 'gm'));
    // The cells: an empty one, the id, the claim, the grade.
    return new Map([...rows].map(row => [row[1]!, row[0].split('|', 4)[3]?.trim() ?? '']));
}

const keysAt = process.argv.indexOf('--keys');
if (keysAt !== -1) {
    const bankFile = path.resolve(process.argv[keysAt + 1] ?? '');
    if (!bankFile.endsWith('.ts') || !existsSync(bankFile)) {
        console.error(`--keys needs a bank file, and '${process.argv[keysAt + 1] ?? ''}' is not one`);
        process.exit(1);
    }
    const questions = questionsOfText(readFileSync(bankFile, 'utf8'));
    if (questions.length === 0) {
        console.error(`'${bankFile}' is not a bank: its default export must be a list of questions that each have an answer c`);
        process.exit(1);
    }
    for (const [index, raw] of questions.entries()) {console.log(`#${index + 1}  ${keyOf(raw)}  ${raw.question}`);}
    process.exit(0);
}

const folders = readdirSync(SRC).filter(name => BANK_FOLDER.test(name));
const sinceAt = process.argv.indexOf('--since');
let since: string | undefined;
if (sinceAt !== -1) {
    const gitReference = process.argv[sinceAt + 1] ?? '';
    try {
        since = mergeBase(ROOT, gitReference);
    } catch (error) {
        console.error((error as Error).message);
        process.exit(1);
    }
}
const problems: string[] = [];
const statuses = explanationStatuses(path.join(ROOT, 'docs/question-quality/reviews'), EXPLANATION_PROMPT_VERSION);
const movedTo = since ? movedQuestions(ROOT, since) : undefined;
let questionCount = 0;

for (const folder of folders) {
    const files: BankFile[] = readdirSync(path.join(SRC, folder))
        .filter(name => name.endsWith('.ts'))
        .map(name => ({ file: `${folder}/${name}`, questions: questionsOf(path.join(SRC, folder, name)) }));
    questionCount += files.reduce((sum, one) => sum + one.questions.length, 0);
    problems.push(...idProblems(files), ...intentProblems(files, claimGradesOf(folder)), ...setupProblems(files));
    if (!since || !movedTo) {continue;}
    const moved = movedTo(folder);
    for (const one of files) {
        if (one.questions.length === 0) {continue;}
        const base = questionsAt(ROOT, since, path.join(SRC, one.file), one.questions);
        // A question that moved to another file of its bank did not change.
        const known = [...base, ...moved];
        problems.push(...changedWithoutObjective(one, known), ...changedWithoutRationale(one, base, moved), ...changedWithoutDepth(one, known), ...explanationProblems(one, known, statuses));
    }
}

for (const problem of problems) {console.error(problem);}
console.log(`${questionCount} questions in ${folders.length} banks checked, ${problems.length} problem(s)`);
if (problems.length > 0) {process.exit(1);}
