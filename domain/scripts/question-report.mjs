#!/usr/bin/env node
// Prints one quality report of the question banks. QUIZ-1242. QUIZ-1248 added the baseline.
//
//     node domain/scripts/question-report.mjs [target ...] [--since <git ref>] [--json]
//     node domain/scripts/question-report.mjs --save
//
// A target is a bank file or a folder. With no target, the report holds all banks. It joins the
// results of question-rules.mjs, guess-keys.mjs and review-questions.mjs, and it changes no bank file.
// It compares each whole bank with docs/question-quality/bank-baseline.json. `--save` writes that
// file. Read the changes before you save them.
//
// A bank that misses a share of the technical depth gets a Warning.
//
// It exits 0 for each result, because the report is no gate. It exits 2 when it cannot run.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { parseArgs } from 'node:util';
import { changedQuestions } from './bank-history.mjs';
import { added, changesBetween, depthSharesOf, dimensionsOf, measureOf, readingOf, shareWarnings } from './question-report/measure.mjs';
import { bankFolders, readBanks } from './read-bank.mjs';
import { REPOSITORY, jsonOf } from './run-script.mjs';
import { table } from './table.mjs';

const BASELINE = path.join(REPOSITORY, 'docs/question-quality/bank-baseline.json');

function questionsOf(targets, since) {
    const read = targets.flatMap(target => readBanks(target).banks);
    // Two targets can hold the same file, such as a file and its folder.
    const every = new Map(read.map(one => [path.resolve(one.file), one.questions])).values().toArray().flat();
    if (every.length === 0) {throw new Error('the targets hold no question with a key');}
    const changed = since === undefined ? undefined : changedQuestions(REPOSITORY, since, every);
    return changed ? every.filter(one => changed.has(one)) : every;
}

const percent = (part, whole) => whole ? `${(100 * part / whole).toFixed(1)}%` : '-';
const mean = (part, whole) => whole ? (part / whole).toFixed(1) : '-';

const issuesOf = ({ rules }, severity) => Object.entries(rules).filter(([name]) => name.endsWith(severity)).reduce((total, [, count]) => total + count, 0);
const status = ({ statuses }, name) => statuses[name] ?? 0;

const playerWords = ({ words }) => words.setup + words.question + words.answers;

const shareText = (one, at) => depthSharesOf(one)[at].value ?? '-';

const BANK_COLUMNS = {
    'bank': (_, name) => name.replace(/-questions$/, ''),
    'questions': one => one.questions,
    'errors': one => issuesOf(one, 'Error'),
    'warnings': one => issuesOf(one, 'Warning'),
    'reviews': one => issuesOf(one, 'Review'),
    'words': one => mean(playerWords(one), one.questions),
    'strongest guess': (one, name, strongest) => `${strongest[name].strategy} ${percent(strongest[name].correct, strongest[name].choices)}`,
    'evidence': one => percent(one.withEvidence, one.questions),
    'no intent': one => one.withoutIntent,
    'blind review': one => one.withBlindReview,
    'approved': one => status(one, 'approved'),
    '% knowledge': one => shareText(one, 0),
    '% reasoning': one => shareText(one, 1),
    '% recall': one => shareText(one, 2),
    'in the shares': one => one.depth.stated,
};

const counted = (title, counts, whole) => table([[title, 'count', 'share'], ...Object.entries(counts).toSorted(([one], [two]) => one.localeCompare(two)).map(([name, count]) => [name, count, percent(count, whole)])]);

/**
Values with a target now, and in the baseline when the report compares whole banks.
*/
function targetText(title, now, before) {
    const old = new Map(before.map(one => [one.name, one.value]));
    return table([[title, 'target', 'now', 'baseline'], ...now.map(one => [one.name, one.target, one.value ?? '-', old.get(one.name) ?? '-'])]);
}

function textOf({ total, dimensions, banks, reading, readingBefore, depth, depthBefore, warnings, changes, strongest }) {
    const { questions, words, guesses } = total;
    return [
        table([
            ['Questions', 'count', 'share'],
            ['analyzed', questions, ''],
            ['approved', status(total, 'approved'), percent(status(total, 'approved'), questions)],
            ['due a revision', status(total, 'revision'), percent(status(total, 'revision'), questions)],
            ['due a replacement', status(total, 'replacement'), percent(status(total, 'replacement'), questions)],
            ['sent to a person', status(total, 'person'), percent(status(total, 'person'), questions)],
            ['pending a review', status(total, 'pending'), percent(status(total, 'pending'), questions)],
            ['with evidence', total.withEvidence, percent(total.withEvidence, questions)],
            ['with a blind review', total.withBlindReview, percent(total.withBlindReview, questions)],
            ['with no intent', total.withoutIntent, percent(total.withoutIntent, questions)],
        ]),
        dimensions.length > 0
            ? table([['Score by dimension', 'mean', 'of', 'questions'], ...dimensions.map(one => [one.name, one.points.toFixed(1), one.of, one.questions])])
            : 'Score by dimension: no question has a score',
        Object.keys(total.rules).length > 0 ? counted('Defects by rule', total.rules, questions) : 'Defects by rule: none',
        counted('Types', total.types, questions),
        table([['Guess', 'choices', 'accuracy (chance 25%)'], ...Object.entries(guesses).map(([name, one]) => [name, one.choices, percent(one.correct, one.choices)])]),
        targetText('Reading effort', reading, readingBefore),
        targetText('Technical depth', depth, depthBefore),
        table([['Words of a question', 'mean'], ...Object.entries(words).map(([name, count]) => [name, mean(count, questions)])]),
        table([Object.keys(BANK_COLUMNS), ...Object.entries(banks).map(([name, one]) => Object.values(BANK_COLUMNS).map(cellOf => cellOf(one, name, strongest)))]),
        warningsText(warnings),
        changesText(changes),
    ].join('\n\n');
}

function warningsText(warnings) {
    const lines = warnings.map(one => `Warning  ${one.bank}: ${one.value}${one.name}, and the target is ${one.target}. ${one.questions} question(s) state their depth`);
    return lines.length > 0 ? lines.join('\n') : 'No bank misses a share of the technical depth. A bank with no stated depth has no share.';
}

function changesText(changes) {
    if (!changes) {return 'Not compared with the baseline, because no target is a whole bank, or --since is set.';}
    const lines = Object.entries(changes).flatMap(([name, all]) => all.map(one => `  ${name}: ${one.name} ${one.before} to ${one.now}`));
    return lines.length > 0 ? ['Changes since the baseline', ...lines].join('\n') : 'No change since the baseline.';
}

/**
The changes of whole banks and of their sum, and the baseline of that sum. A bank with no baseline is
all new. With `isEvery`, a bank of the baseline that does not exist now is a change too.
*/
function changesOf(banks, isEvery) {
    if (!existsSync(BASELINE)) {throw new Error(`${BASELINE} does not exist. Write it with --save`);}
    const baseline = JSON.parse(readFileSync(BASELINE, 'utf8'));
    const names = [...new Set([...Object.keys(banks), ...(isEvery ? Object.keys(baseline) : [])])];
    const before = added(names.map(name => baseline[name] ?? {}));
    const all = [['all of these banks', changesBetween(before, added(Object.values(banks)))], ...names.map(name => [name, changesBetween(baseline[name] ?? {}, banks[name] ?? {})])];
    return { before, changes: Object.fromEntries(all.filter(([, changes]) => changes.length > 0)) };
}

async function main() {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { since: { type: 'string' }, save: { type: 'boolean' }, json: { type: 'boolean' } } });
    if (values.save && (positionals.length > 0 || values.since !== undefined)) {throw new Error('--save writes the baseline of all banks, so it takes no target and no --since');}
    const targets = positionals.map(target => path.resolve(target));
    // A target that is a folder holds whole banks. With no target, each bank is whole.
    const wholeFolders = targets.filter(target => !/\.ts(?:#\d+)?$/.test(target));
    const isWhole = name => targets.length === 0 || wholeFolders.some(folder => path.basename(folder) === name || existsSync(path.join(folder, name)));
    const questions = questionsOf(targets.length > 0 ? targets : bankFolders(REPOSITORY), values.since);
    const given = [...targets, ...(values.since === undefined ? [] : ['--since', values.since])];
    const [rules, guesses, reviews] = await Promise.all([
        jsonOf('question-rules.mjs', ...given),
        jsonOf('guess-keys.mjs', ...given),
        jsonOf('review-questions.mjs', ...given, '--status'),
    ]);

    const names = [...new Set(questions.map(one => one.bank))].toSorted((one, two) => one.localeCompare(two));
    const banks = Object.fromEntries(names.map(name => [name, measureOf({
        questions: questions.filter(one => one.bank === name),
        issues: rules.issues.filter(one => one.bank === name && !one.accepted),
        rows: reviews.questions.filter(one => one.bank === name),
        guesses: guesses.banks.find(one => one.name === name).results,
    })]));
    if (values.save) {writeFileSync(BASELINE, `${JSON.stringify(banks, undefined, 2)}\n`);}
    const empty = measureOf({ questions: [], issues: [], rows: [], guesses: [] });
    const whole = Object.fromEntries(Object.entries(banks).filter(([name]) => values.since === undefined && isWhole(name)));
    const strongest = Object.fromEntries(guesses.banks.map(one => [one.name, one.strongest]));
    const isEvery = targets.length === 0 && values.since === undefined;
    const compared = Object.keys(whole).length > 0 ? changesOf(whole, isEvery) : undefined;
    const total = added([empty, ...Object.values(banks)]);
    // A part of a bank has no baseline, so the column is empty when one target is a file.
    const isAllWhole = Object.keys(whole).length === Object.keys(banks).length;
    const before = compared && isAllWhole ? compared.before : {};
    const result = {
        total, dimensions: dimensionsOf(reviews.questions), banks, strongest,
        reading: readingOf(total), readingBefore: readingOf(before),
        depth: depthSharesOf(total), depthBefore: depthSharesOf(before),
        warnings: shareWarnings(banks),
        changes: compared?.changes,
    };
    console.log(values.json ? JSON.stringify(result, undefined, 2) : textOf(result));
}

try {
    await main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
