#!/usr/bin/env node
// Writes the drafts of one bank file into the bank, the `Questions` column of its ledger, and the
// mapping of its learning objectives. QUIZ-1337.
//
//     npm run drafts-to-bank -- src/vibe-coding-questions/junior.ts <draft file> ... [--apply]
//
// A draft file is a list of questions, and the comment `// position 12 <situation id>` stands before
// each one. A position replaces the question that is there, or follows the last one. No question moves,
// because a ledger reference is `file#position`. A draft with no situation id keeps the situation of
// the question that it replaces. The claims come from the intent of the question.
//
// Without --apply it prints the plan and the problems. With one problem it writes no file and exits 1.
// A test gives `--root`, a folder with copies of the files.
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { allLessons } from '../src/lessons/index.js';
import type { RawQuestion } from '../src/questioners/tiered-questioner.js';
import { areaOfBank, plannedFiles, readDrafts, type Draft, type Plan } from './bank-drafts.mjs';
import { changedWithoutDepth, changedWithoutObjective, changedWithoutRationale, idProblems, intentProblems, keyOf, type BankFile } from './checks/question-check.js';
import { setupProblems } from './checks/setup-check.js';
import { questionsOf } from './load-bank.js';

const USAGE = 'usage: npm run drafts-to-bank -- <bank file> <draft file> ... [--apply]';
const TEXT_LISTS = ['requiredKnowledge', 'essentialContext', 'evidenceClaimIds'] as const;

function fail(messages: string[], exitCode: number): never {
    for (const message of messages) {console.error(message);}
    process.exit(exitCode);
}

/**
The parts of an intent that the other checks read without a test. A draft is no typed code.
*/
function shapeProblems({ position, raw }: Draft): string[] {
    const { intent } = raw;
    if (!intent) {return [`#${position}: no intent`];}
    const lists = TEXT_LISTS.filter(name => !Array.isArray(intent[name]) || intent[name].some(entry => typeof entry !== 'string'));
    const problems = lists.map(name => `#${position}: the ${name} of the intent is not a list of texts`);
    return Array.isArray(intent.distractors) ? problems : [...problems, `#${position}: the intent has no list of distractors`];
}

/**
The problems of the ids, the intents and the setups that a draft has or causes. An old problem of another question is not one.
*/
function questionProblemsOf(bankFile: string, drafts: Draft[], { questions, next, claims }: Plan): string[] {
    const folder = path.dirname(bankFile);
    const bankWith = (list: RawQuestion[]): BankFile[] => readdirSync(folder).filter(name => name.endsWith('.ts')).map(name => ({
        file: `${path.basename(folder)}/${name}`,
        questions: name === path.basename(bankFile) ? list : questionsOf(path.join(folder, name)),
    }));
    const place = `${path.basename(folder)}/${path.basename(bankFile)}`;
    const current = { file: place, questions: next };
    const problemsOf = (list: RawQuestion[]) => [...idProblems(bankWith(list)), ...intentProblems([{ file: place, questions: list }], claims ?? new Map<string, string>()), ...setupProblems([{ file: place, questions: list }])];
    const known = new Set(problemsOf(questions));
    const places = drafts.map(({ position }) => `${place} #${position}:`);
    return [
        ...problemsOf(next).filter(problem => !known.has(problem) || places.some(one => problem.includes(one))),
        ...changedWithoutObjective(current, questions),
        ...changedWithoutRationale(current, questions),
        ...changedWithoutDepth(current, questions),
    ];
}

function planLine({ position, raw }: Draft, { questions, mapping }: Plan, file: string): string {
    const old = questions[position - 1];
    const verb = old ? 'replace' : 'append';
    const isSame = isDeepStrictEqual(old, raw);
    const situation = mapping?.questions.find(entry => entry.file === file && entry.questionKey === keyOf(raw))?.scenarioId ?? 'no situation';
    const claim = raw.intent?.evidenceClaimIds.join(', ') || 'no claim';
    return `  ${isSame ? 'keep' : verb} #${position}  ${claim}  ${situation}`;
}

function arguments_() {
    try {
        const { values, positionals } = parseArgs({ allowPositionals: true, options: { apply: { type: 'boolean' }, root: { type: 'string' } } });
        const [bank = '', ...draftFiles] = positionals;
        const bankFile = path.resolve(bank);
        const missing = [bankFile, ...draftFiles].filter(file => !file.endsWith('.ts') || !existsSync(file));
        if (draftFiles.length === 0 || missing.length > 0) {fail([USAGE, ...missing.map(file => `'${file}' is not a .ts file`)], 2);}
        return { bankFile, draftFiles, isApplied: values.apply === true, root: path.resolve(values.root ?? path.join(__dirname, '../..')) };
    } catch (error) {
        return fail([(error as Error).message, USAGE], 2);
    }
}

function planOf(bankFile: string, draftFiles: string[], root: string): { drafts: Draft[]; plan: Plan } {
    try {
        const drafts = readDrafts(draftFiles);
        const shape = drafts.flatMap(draft => shapeProblems(draft));
        if (shape.length > 0) {fail([...shape, `${shape.length} problem(s). Nothing is written.`], 1);}
        const area = areaOfBank(path.basename(path.dirname(bankFile)));
        return { drafts, plan: plannedFiles({ root, bankFile, drafts, lessons: allLessons.filter(lesson => lesson.area === area) }) };
    } catch (error) {
        return fail([(error as Error).message, '1 problem(s). Nothing is written.'], 1);
    }
}

const { bankFile, draftFiles, isApplied, root } = arguments_();
const { drafts, plan } = planOf(bankFile, draftFiles, root);
for (const draft of drafts) {console.log(planLine(draft, plan, path.basename(bankFile)));}
for (const { file } of plan.files) {console.log(`  change ${path.relative(root, file).replaceAll('\\', '/')}`);}

const problems = [...plan.problems, ...questionProblemsOf(bankFile, drafts, plan)];
if (problems.length > 0) {fail([...problems, `${problems.length} problem(s). Nothing is written.`], 1);}
if (isApplied) {
    for (const { file, text } of plan.files) {writeFileSync(file, text);}
}
console.log(isApplied
    ? `${plan.files.length} file(s) written. Run \`npm run generate:citations\` in the root folder now.`
    : `${plan.files.length} file(s) to write. This is a dry run: --apply writes them.`);
