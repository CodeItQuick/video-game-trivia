#!/usr/bin/env node
// Counts what a bank covers, and lists what a person has to look at. QUIZ-1329.
//
//     node domain/scripts/question-coverage.mjs [target ...] [--objectives <folder>] [--json]
//     node domain/scripts/question-coverage.mjs <target ...> --save <file>
//     node domain/scripts/question-coverage.mjs <target ...> --check <file>
//
// A target is a bank file or a folder. With no target, the command reads all banks. It changes no bank.
// `--objectives` names the folder of the catalogues and the mappings, and docs/learning-objectives is
// the default. Both files of an area can be absent. docs/question-quality/coverage.md explains the output.
//
// The warnings come from the words of the bank. The review findings come from review-questions.mjs, and a
// saved file does not hold them, because they change with each review.
//
// It exits 0 for each warning and each finding. It exits 1 when `--check` finds that the file differs
// from a new run, and 2 when it cannot run.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { coverageOf, reviewOf } from './question-coverage/coverage.mjs';
import { readObjectives } from './question-coverage/objectives.mjs';
import { bankFolders, readBanks } from './read-bank.mjs';
import { jsonOf, REPOSITORY } from './run-script.mjs';
import { table } from './table.mjs';

const require = createRequire(import.meta.url);
const DIST = path.join(REPOSITORY, 'server/src/domain/dist');
const { ASSESSMENT_TYPES } = require(path.join(DIST, 'question-intent.js'));
const { questionKey, textKey } = require(path.join(DIST, 'question-key.js'));

const LISTED = 10;
const BETWEEN_BANKS = '\n'.repeat(3);

/**
The question as the server reads it, for the two keys.
*/
function asQuestion(raw) {
    const answers = [raw.a, raw.b, raw.c, '', raw.e, ''];
    return { message: () => raw.question, answer: slot => answers[slot], id: () => raw.id };
}

/**
The categories that a bank declares. A bank with none, such as dev-questions, has only free tags.
*/
function categoriesOf(bank) {
    const folder = path.join(DIST, bank);
    // The name of the file is not always the name of the bank: software-testing-questions holds testing-categories.js.
    const name = existsSync(folder) && readdirSync(folder).find(one => one.endsWith('-categories.js'));
    if (!name) {return [];}
    const file = path.join(folder, name);
    const [, categories] = Object.entries(require(file)).find(([exported]) => exported.endsWith('_CATEGORIES')) ?? [];
    if (!categories) {throw new Error(`${file} exports no list of categories`);}
    return [...categories];
}

function coverageOfBank(bank, questions, folder) {
    const area = bank.replace(/-questions$/, '').replaceAll('-', '_');
    const keyed = questions.map(one => ({ ...one, questionKey: questionKey(asQuestion(one.raw)), version: textKey(asQuestion(one.raw)) }));
    return coverageOf(keyed, { area, categories: categoriesOf(bank), assessmentTypes: ASSESSMENT_TYPES, ...readObjectives(folder, area) });
}

const MISSING = { objective: '(unmapped)', category: '(no declared category)', tier: '(none)', assessmentType: '(no type)', scenarioPattern: '(no known pattern)' };
const percent = (part, whole) => `${(100 * part / whole).toFixed(1)}%`;

function dimensionText([name, { of, missing, counts }]) {
    const rows = [...Object.entries(counts), [MISSING[name], missing]];
    return table([[name, 'count', `share of ${of}`], ...rows.map(([value, count]) => [value, count, percent(count, of)])]);
}

function placesText(keys, places) {
    const shown = keys.slice(0, LISTED).map(key => places[key] ?? key).join(', ');
    return keys.length > LISTED ? `${shown} and ${keys.length - LISTED} more` : shown;
}

const countText = (keys, places) => keys.length > 0 ? `${keys.length} (${placesText(keys, places)})` : '0';

const WARNINGS = { repeatedTemplates: 'Repeated templates', repeatedScenarios: 'Repeated scenarios', incidentalFigures: 'Incidental figures' };

function reviewText(review) {
    if (review.reviewed === 0) {return 'REVIEW FINDINGS: none, because no question has a finished review';}
    const heading = `REVIEW FINDINGS, from the reviews of ${review.reviewed} of ${review.questions} questions: ${review.findings.length}. Pending: ${review.pending}`;
    return [heading, ...review.findings.map(one => `  ${one.question}  ${one.status}: ${one.why}`)].join('\n');
}

function bankText([bank, result]) {
    const { places } = result;
    const lists = [
        ['With no intent', result.withoutIntent],
        ['Unmapped', result.unmapped],
        ['Changed after the mapping', result.changedAfterMapping],
        ['Mapped, but not in the bank', result.mappedWithoutQuestion],
        ['Scenarios with no question', result.unusedScenarios],
    ];
    return [
        `${bank}: ${result.questions} question(s). Catalogue: ${result.hasCatalogue ? 'yes' : 'none'}. Mapping: ${result.hasMapping ? 'yes' : 'none'}`,
        ...Object.entries(result.dimensions).map(one => dimensionText(one)),
        lists.map(([title, all]) => `${title}: ${countText(all, places)}`).join('\n'),
        [
            'WARNINGS, from the words of the bank. Look at each one. None is a defect by itself',
            ...Object.entries(WARNINGS).flatMap(([name, title]) => [
                `${title}: ${result.warnings[name].length}`,
                ...result.warnings[name].map(one => `  ${one.message}: ${placesText(one.questions, places)}`),
            ]),
        ].join('\n'),
        reviewText(result.review),
    ].join('\n\n');
}

function differences(saved, banks) {
    const names = [...new Set([...Object.keys(saved), ...Object.keys(banks)])];
    return names.flatMap(name => {
        const fields = [...new Set([...Object.keys(saved[name] ?? {}), ...Object.keys(banks[name] ?? {})])];
        return fields.filter(field => !isDeepStrictEqual(saved[name]?.[field], banks[name]?.[field])).map(field => `${name}: ${field}`);
    });
}

async function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            objectives: { type: 'string', default: path.join(REPOSITORY, 'docs/learning-objectives') },
            save: { type: 'string' }, check: { type: 'string' }, json: { type: 'boolean' },
        },
    });
    if (values.save !== undefined && values.check !== undefined) {throw new Error('--save and --check do not go together');}
    if (!existsSync(values.objectives)) {throw new Error(`the folder ${values.objectives} does not exist`);}
    const targets = (positionals.length > 0 ? positionals : bankFolders(REPOSITORY)).map(target => path.resolve(target));
    // Two targets can hold the same file, such as a file and its folder.
    const questions = new Map(targets.flatMap(target => readBanks(target).banks).map(one => [path.resolve(one.file), one.questions])).values().toArray().flat();
    if (questions.length === 0) {throw new Error('the targets hold no question with a key');}

    const byBank = Map.groupBy(questions, one => one.bank);
    const banks = Object.fromEntries([...byBank].map(([bank, own]) => [bank, coverageOfBank(bank, own, values.objectives)]));
    if (values.save !== undefined) {
        writeFileSync(values.save, `${JSON.stringify(banks, undefined, 2)}\n`);
        console.log(`saved ${values.save}`);
        return 0;
    }
    if (values.check !== undefined) {
        const changed = differences(JSON.parse(readFileSync(values.check, 'utf8')), banks);
        console.log(changed.length === 0 ? `${values.check} equals a new run` : [`${values.check} differs from a new run in`, ...changed.map(one => `  ${one}`)].join('\n'));
        return changed.length === 0 ? 0 : 1;
    }

    const reviews = await jsonOf('review-questions.mjs', ...targets, '--status');
    const rows = Map.groupBy(reviews.questions, one => one.bank);
    const result = Object.fromEntries(Object.entries(banks).map(([bank, one]) => [bank, { ...one, review: reviewOf(rows.get(bank)) }]));
    console.log(values.json ? JSON.stringify({ banks: result }, undefined, 2) : Object.entries(result).map(one => bankText(one)).join(BETWEEN_BANKS));
    return 0;
}

try {
    process.exitCode = await main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
