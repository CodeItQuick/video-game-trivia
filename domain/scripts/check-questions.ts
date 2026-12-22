#!/usr/bin/env node
// Fails the domain build when a bank breaks an id rule of ADR 0006 (QUIZ-1262)
// or holds an intent that is not valid (QUIZ-1207), such as one that names a claim
// that is not in the ledger (rule QQ029, QUIZ-1225).
//
// With `--since <git ref>` it also runs rules QQ027 and QQ028: a bank question that is new
// or changed since the branch left that ref must state a learning objective,
// and a rationale for each wrong answer.
//     npm run check-questions -- --since main
// Rule QQ031 asks for an explanation too, with an approved review of the present words.
//
// With `--keys <bank file>` it prints the key of each question of that file, and
// checks nothing. An author copies a key into an `id` before a cosmetic edit.
//     npm run check-questions -- --keys src/devops-questions/rookie.ts
//
// It reads domain/src through ts-node, not the compiled dist (QUIZ-879).
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { changedWithoutObjective, changedWithoutRationale, idProblems, intentProblems, keyOf, type BankFile } from './checks/question-check.js';
import { explanationProblems, explanationStatuses } from './checks/explanation-check.js';
import { questionsOf, questionsOfText } from './load-bank.js';
import type { RawQuestion } from '../src/questioners/tiered-questioner.js';

const DOMAIN = path.join(__dirname, '..');
const ROOT = path.join(DOMAIN, '..');
const SRC = path.join(DOMAIN, 'src');
const LEDGERS = path.join(ROOT, 'docs/research/practice');
const BANK_FOLDER = /-questions$/;

function git(gitArguments: string[]): string {
    // The developer runs this check, with the git of the developer.
    // eslint-disable-next-line sonarjs/no-os-command-from-path
    return execFileSync('git', gitArguments, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
}

const withoutCarriageReturns = (value: string): string => value.replaceAll('\r\n', '\n');

/**
Each claim of the ledger of the area, with the source numbers that it cites.
*/
function claimSourcesOf(folder: string): Map<string, string[]> {
    const area = folder.replace(BANK_FOLDER, '').replaceAll('-', '_');
    const ledger = path.join(LEDGERS, `${area}.md`);
    if (!existsSync(ledger)) {return new Map();}
    const rows = readFileSync(ledger, 'utf8').matchAll(new RegExp(String.raw`^\| (${area}-\d+) \|.*`, 'gm'));
    // The cells: an empty one, the id, the claim, the grade, the boundary, the sources.
    return new Map([...rows].map(row => [row[1]!, row[0].split('|', 6)[5]?.match(/\[\d+\]/g) ?? []]));
}

/**
The questions that a file held at a git ref. A file that the ref does not have
held none. `current` saves the load of a file that did not change.
*/
function questionsAt(gitReference: string, current: BankFile): RawQuestion[] {
    const pathInRepository = `domain/src/${current.file}`;
    let text: string;
    try {
        text = git(['show', `${gitReference}:${pathInRepository}`]);
    } catch {
        return [];
    }
    const now = readFileSync(path.join(SRC, current.file), 'utf8');
    const isSameText = withoutCarriageReturns(now) === withoutCarriageReturns(text);
    return isSameText ? current.questions : questionsOfText(text);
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
    // The merge base, so a question that the ref changed later is not a change of this branch.
    // A ref that git does not know gives each file an empty base, and then each question is a problem.
    try {
        since = git(['merge-base', gitReference, 'HEAD']).trim();
    } catch {
        console.error(`--since needs a git ref that shares history with HEAD, and '${gitReference}' is not one`);
        process.exit(1);
    }
}
const problems: string[] = [];
const statuses = explanationStatuses(path.join(ROOT, 'docs/question-quality/reviews'));
let questionCount = 0;

for (const folder of folders) {
    const files: BankFile[] = readdirSync(path.join(SRC, folder))
        .filter(name => name.endsWith('.ts'))
        .map(name => ({ file: `${folder}/${name}`, questions: questionsOf(path.join(SRC, folder, name)) }));
    questionCount += files.reduce((sum, one) => sum + one.questions.length, 0);
    problems.push(...idProblems(files), ...intentProblems(files, claimSourcesOf(folder)));
    if (!since) {continue;}
    for (const one of files) {
        if (one.questions.length === 0) {continue;}
        const base = questionsAt(since, one);
        problems.push(...changedWithoutObjective(one, base), ...changedWithoutRationale(one, base), ...explanationProblems(one, base, statuses));
    }
}

for (const problem of problems) {console.error(problem);}
console.log(`${questionCount} questions in ${folders.length} banks checked, ${problems.length} problem(s)`);
if (problems.length > 0) {process.exit(1);}
