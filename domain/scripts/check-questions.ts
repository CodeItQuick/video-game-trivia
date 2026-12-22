#!/usr/bin/env node
// Fails the domain build when a bank breaks an id rule of ADR 0006 (QUIZ-1262)
// or holds an intent that is not valid (QUIZ-1207).
//
// With `--since <git ref>` it also runs rule QQ027: a bank question that is new
// or changed since that ref must state a learning objective.
//     npm run check-questions -- --since main
//
// With `--keys <bank file>` it prints the key of each question of that file, and
// checks nothing. An author copies a key into an `id` before a cosmetic edit.
//     npm run check-questions -- --keys src/devops-questions/rookie.ts
//
// It reads domain/src through ts-node, not the compiled dist (QUIZ-879).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { changedWithoutObjective, idProblems, intentProblems, keyOf, type BankFile } from './checks/question-check.js';
import type { RawQuestion } from '../src/questioners/tiered-questioner.js';

const DOMAIN = path.join(__dirname, '..');
const ROOT = path.join(DOMAIN, '..');
const SRC = path.join(DOMAIN, 'src');
const LEDGERS = path.join(ROOT, 'docs/research/practice');
const BANK_FOLDER = /-questions$/;

/**
The questions of one file, or none when the file is not a four-answer bank. A
category file has no default export, and a survey item has no answer `c`.
*/
function questionsOf(file: string): RawQuestion[] {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const loaded = (require(file) as { default?: unknown }).default;
    const isBank = Array.isArray(loaded) && loaded.every(one => typeof (one as Partial<RawQuestion>).c === 'string');
    return isBank ? loaded as RawQuestion[] : [];
}

function git(gitArguments: string[]): string {
    // The developer runs this check, with the git of the developer.
    // eslint-disable-next-line sonarjs/no-os-command-from-path
    return execFileSync('git', gitArguments, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
}

const withoutCarriageReturns = (value: string): string => value.replaceAll('\r\n', '\n');

function claimIdsOf(folder: string): Set<string> {
    const area = folder.replace(BANK_FOLDER, '').replaceAll('-', '_');
    const ledger = path.join(LEDGERS, `${area}.md`);
    if (!existsSync(ledger)) {return new Set();}
    const rows = readFileSync(ledger, 'utf8').matchAll(new RegExp(String.raw`^\| (${area}-\d+) \|`, 'gm'));
    return new Set([...rows].map(row => row[1]));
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

/**
The questions of bank text that is not a file of domain/src. The copy is in the
temporary folder, where no package.json makes it an ES module.
*/
function questionsOfText(text: string): RawQuestion[] {
    const folder = mkdtempSync(path.join(tmpdir(), 'bank-copy-'));
    const copy = path.join(folder, 'bank.ts');
    writeFileSync(copy, text);
    return questionsOf(copy);
}

const keysAt = process.argv.indexOf('--keys');
if (keysAt !== -1) {
    const bankFile = path.resolve(process.argv[keysAt + 1] ?? '');
    if (!bankFile.endsWith('.ts') || !existsSync(bankFile)) {
        console.error(`--keys needs a bank file, and '${process.argv[keysAt + 1] ?? ''}' is not one`);
        process.exit(1);
    }
    const numbered = questionsOfText(readFileSync(bankFile, 'utf8')).entries();
    for (const [index, raw] of numbered) {console.log(`#${index + 1}  ${keyOf(raw)}  ${raw.question}`);}
    process.exit(0);
}

const folders = readdirSync(SRC).filter(name => BANK_FOLDER.test(name));
const sinceAt = process.argv.indexOf('--since');
const since = sinceAt === -1 ? undefined : process.argv[sinceAt + 1];
if (sinceAt !== -1) {
    // A ref that git does not know gives each file an empty base, and then each question is a problem.
    try {
        git(['rev-parse', '--verify', since + '^{commit}']);
    } catch {
        console.error(`--since needs a git ref, and '${since ?? ''}' is not one`);
        process.exit(1);
    }
}
const problems: string[] = [];
let questionCount = 0;

for (const folder of folders) {
    const files: BankFile[] = readdirSync(path.join(SRC, folder))
        .filter(name => name.endsWith('.ts'))
        .map(name => ({ file: `${folder}/${name}`, questions: questionsOf(path.join(SRC, folder, name)) }));
    questionCount += files.reduce((sum, one) => sum + one.questions.length, 0);
    problems.push(...idProblems(files), ...intentProblems(files, claimIdsOf(folder)));
    if (!since) {continue;}
    for (const one of files) {
        if (one.questions.length === 0) {continue;}
        problems.push(...changedWithoutObjective(one, questionsAt(since, one)));
    }
}

for (const problem of problems) {console.error(problem);}
console.log(`${questionCount} questions in ${folders.length} banks checked, ${problems.length} problem(s)`);
if (problems.length > 0) {process.exit(1);}
