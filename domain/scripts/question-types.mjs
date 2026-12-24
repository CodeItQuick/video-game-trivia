#!/usr/bin/env node
// Reports how many questions of each assessment type a bank has, against its target. QUIZ-1236.
//
//     node domain/scripts/question-types.mjs [target ...] [--since <git ref>] [--json]
//
// A target is a bank file or a folder. With no target, the command reads all banks, and it also
// compares each role. A question with no `intent.assessmentType` is unclassified. It is in no
// share. question-types/targets.json holds the wanted shares. The command exits 0 for a bank that
// misses its target, because the target is a guide for the next round. It exits 2 when it cannot run.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
// These come from the build output in Git, because plain Node cannot load the TypeScript modules.
import { ASSESSMENT_TYPES } from '../../server/src/domain/dist/question-intent.js';
import { roleTracks } from '../../server/src/domain/dist/role-track.js';
import { changedQuestions } from './bank-history.mjs';
import { bankOfBranch } from './guessing/report.mjs';
import { checkTargets, compareWithTarget, targetFor, targets } from './question-types/report.mjs';
import { bankFolders, readBanks } from './read-bank.mjs';

const REPOSITORY = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const branches = roleTracks.flatMap(track => track.branches);
const quizTypeOf = bank => bank === 'dev-questions' ? 'developer' : bank.replace(/-questions$/, '');

function typeOf({ file, index, intent }) {
    const type = intent?.assessmentType;
    if (type !== undefined && !ASSESSMENT_TYPES.includes(type)) {throw new Error(`${file} #${index} has the assessment type '${type}', which does not exist`);}
    return type;
}

function compared(name, questions, places) {
    const { source, target } = targetFor(places, targets);
    return { name, targetOf: source, ...compareWithTarget(questions.map(one => typeOf(one)), target) };
}

const banksReport = questions => [...Map.groupBy(questions, one => one.bank)].map(([bank, own]) => compared(bank, own, [
    ['quizTypes', quizTypeOf(bank)],
    ...branches.filter(branch => bankOfBranch(branch) === bank).map(branch => ['branches', branch.id]),
]));

const rolesReport = questions => roleTracks.map(track => {
    const banks = new Set(track.branches.map(branch => bankOfBranch(branch)));
    return compared(track.id, questions.filter(one => banks.has(one.bank)), [['roles', track.id]]);
});

const percent = share => share === undefined ? '-' : `${Math.round(100 * share)}%`;
const typesIn = (types, state) => types.filter(one => one.state === state).map(one => one.type).join(', ') || 'none';

function textOf({ name, targetOf, questions, unclassified, types, writeFirst }) {
    const heading = `${name}: ${questions} question(s), ${unclassified} unclassified. Target: ${targetOf}`;
    if (unclassified === questions) {return `${heading}\n  No question has a type. Write first: ${writeFirst.join(', ')}`;}
    return [
        heading,
        ...types.map(one => `  ${one.type.padEnd(25)} ${String(one.count).padStart(4)} ${percent(one.share).padStart(5)} of ${String(one.target).padStart(3)}%  ${one.state}`),
        `  Under the target: ${typesIn(types, 'under')}`,
        `  Over the target: ${typesIn(types, 'over')}`,
        `  Write first: ${writeFirst.join(', ') || 'any type'}`,
    ].join('\n');
}

function main() {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { json: { type: 'boolean' }, since: { type: 'string' } } });
    checkTargets(targets, ASSESSMENT_TYPES, {
        roles: roleTracks.map(track => track.id),
        branches: branches.map(branch => branch.id),
        quizTypes: bankFolders(REPOSITORY).map(folder => quizTypeOf(path.basename(folder))),
    });
    const isEverything = positionals.length === 0;
    const read = (isEverything ? bankFolders(REPOSITORY) : positionals).map(target => readBanks(target));
    // Two targets can hold the same file, such as a file and its folder.
    const files = new Map(read.flatMap(one => one.banks).map(one => [path.resolve(one.file), one.questions]));
    const every = files.values().toArray().flat();
    if (every.length === 0) {throw new Error('the targets hold no question with a key');}
    const changed = values.since === undefined ? undefined : changedQuestions(REPOSITORY, values.since, every);
    const questions = changed ? every.filter(one => changed.has(one)) : every;
    const result = { banks: banksReport(questions), roles: isEverything ? rolesReport(questions) : [] };
    console.log(values.json ? JSON.stringify(result, undefined, 2) : [...result.banks, ...result.roles].map(one => textOf(one)).join('\n\n'));
}

try {
    main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
