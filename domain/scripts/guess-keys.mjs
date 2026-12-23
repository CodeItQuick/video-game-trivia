#!/usr/bin/env node
// Guesses the key of each question from the answers alone, with thirteen strategies. QUIZ-1229.
//
//     node domain/scripts/guess-keys.mjs [target ...] [--seed <text>] [--json]
//
// A target is a bank file or a folder. With no target, the command plays all banks. The same
// seed gives the same result. It exits 0, because a high count on one bank can be chance:
// QUIZ-1230 adds the interval. It exits 2 when it cannot run.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { play } from './guessing/harness.mjs';
import { strategies } from './guessing/strategies.mjs';
import { bankFolders, readBanks } from './read-bank.mjs';

const REPOSITORY = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const CHANCE = 1 / 4;

const percent = ({ correct, choices }) => choices === 0 ? '-' : `${(100 * correct / choices).toFixed(1)}%`;
// The correct choices above chance. A strategy with 2 choices of 2 is not the best of a bank.
const gain = ({ correct, choices }) => correct - choices * CHANCE;

function table(rows) {
    const widths = rows[0].map((_, column) => Math.max(...rows.map(row => String(row[column]).length)));
    return rows.map(row => row.map((cell, column) => column === 0 ? String(cell).padEnd(widths[column]) : String(cell).padStart(widths[column])).join('  ')).join('\n');
}

const strategyTable = results => table([
    ['strategy', 'questions', 'choices', 'correct', 'accuracy'],
    ...results.map(one => [one.strategy, one.questions, one.choices, one.correct, percent(one)]),
]);

function bankTable(banks) {
    const best = banks.map(({ bank, results }) => ({ bank, ...results.toSorted((one, two) => gain(two) - gain(one))[0] }));
    const ordered = best.toSorted((one, two) => gain(two) / two.questions - gain(one) / one.questions);
    return table([
        ['bank', 'questions', 'choices', 'accuracy', 'best strategy'],
        ...ordered.map(one => [one.bank, one.questions, one.choices, percent(one), one.strategy]),
    ]);
}

function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: { seed: { type: 'string', default: 'guess-1' }, json: { type: 'boolean' } },
    });
    const targets = positionals.length > 0 ? positionals : bankFolders(REPOSITORY);
    const read = targets.map(target => readBanks(target));
    // Two targets can hold the same file, such as a file and its folder.
    const files = new Map(read.flatMap(one => one.banks).map(one => [path.resolve(one.file), one.questions]));
    const questions = files.values().toArray().flat();
    if (questions.length === 0) {throw new Error('the targets hold no question with a key');}
    const banks = [...Map.groupBy(questions, one => one.bank)].map(([bank, all]) => ({ bank, results: play(strategies, all, values.seed) }));
    const total = play(strategies, questions, values.seed);
    if (values.json) {
        console.log(JSON.stringify({ seed: values.seed, total, banks }, undefined, 2));
        return;
    }
    const surveys = read.flatMap(one => one.surveys).length;
    if (surveys > 0) {console.log(`Not played, because a survey has no key: ${surveys} file(s)\n`);}
    console.log(`Seed: ${values.seed}. Chance: 25%. The accuracy is of the choices only.\n\n${strategyTable(total)}`);
    if (banks.length > 1) {console.log(`\nThe strategy with the most correct choices above chance, for each bank:\n\n${bankTable(banks)}`);}
}

try {
    main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
