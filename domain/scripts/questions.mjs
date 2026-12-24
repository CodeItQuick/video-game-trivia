#!/usr/bin/env node
// Runs one question check, or all of them, for the `npm run questions:*` commands. QUIZ-1239.
//
//     node domain/scripts/questions.mjs <command> [target ...] [--changed] [--base <git ref>] [--json]
//     node domain/scripts/questions.mjs review:blind [target ...] [--batch 10] [--again]
//
// docs/question-quality/commands.md lists the commands, their targets and their exit codes. This
// file holds no check. It gives the targets and the flags to the script of each check.
import { execFile } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { parseBanks } from '../../.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs';
import { changedFiles, defaultReference, mergeBase } from './bank-history.mjs';
import { isRuleChanged, skillsToCheck } from './changes.mjs';

const REPOSITORY = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SKILLS = '.claude/skills';
const LEDGERS = 'docs/research/practice';
const TS_NODE = ['domain/node_modules/ts-node/dist/bin.js', '--transpile-only', '--project', 'domain/scripts/tsconfig.json'];

const passed = output => ({ exitCode: 0, output });

function run(...command) {
    return new Promise(resolve => {
        // Node warns on each TypeScript module of `domain`, and the warning is not about the questions.
        execFile(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', ...command], { cwd: REPOSITORY, maxBuffer: 256 * 1024 * 1024 }, (error, output, errors) => {
            // The code of an error that is not an exit code, such as ENOENT, is a text.
            const failed = Number.isSafeInteger(error?.code) ? error.code : 2;
            resolve({ exitCode: error ? failed : 0, output, errors });
        });
    });
}

const inRepository = target => path.relative(REPOSITORY, path.resolve(target)).replaceAll('\\', '/');
const isInside = (file, places) => places.some(place => file === place || file.startsWith(`${place}/`));

/**
The ledgers of the targets. A target is a ledger, the folder of the ledgers, or a bank file or
folder, which stands for each ledger that names it.
*/
function ledgersOf(targets, changed) {
    const all = readdirSync(path.join(REPOSITORY, LEDGERS))
        .filter(name => name.endsWith('.md') && name !== 'README.md')
        .map(name => ({ file: `${LEDGERS}/${name}`, banks: parseBanks(readFileSync(path.join(REPOSITORY, LEDGERS, name), 'utf8')) }));
    const places = targets.map(target => inRepository(target));
    const isAsked = ({ file, banks }) => places.length === 0 || [file, ...banks].some(one => isInside(one, places));
    const isChanged = ({ file, banks }) => changed === undefined || [file, ...banks].some(one => changed.includes(one));
    return all.filter(one => isAsked(one) && isChanged(one)).map(one => one.file);
}

const flags = ({ reference, json }) => [...(reference ? ['--since', reference] : []), ...(json ? ['--json'] : [])];

/**
The new and changed questions that wait for a review. With no ref to compare with, no question is new.
*/
function pendingReviews({ targets, reference }) {
    try {
        return run('domain/scripts/review-questions.mjs', ...targets, '--status', '--since', reference ?? defaultReference(REPOSITORY));
    } catch (error) {
        return passed(`${error.message}\n`);
    }
}

const CHECKS = {
    'rules': options => run('domain/scripts/question-rules.mjs', ...options.targets, ...flags(options)),
    'guesses': options => run('domain/scripts/guess-keys.mjs', ...options.targets, ...flags(options)),
    'skills': ({ targets, changed, json }) => {
        const skills = changed ? skillsToCheck(changed) : [];
        if (changed && skills.length === 0) {return passed('No question skill changed\n');}
        return run(`${SKILLS}/sharpening-quiz-questions/scripts/validate-question-skills.mjs`, ...(targets.length > 0 ? targets : skills), ...(json ? ['--json'] : []));
    },
    'review:blind': options => run('domain/scripts/review-questions.mjs', ...options.targets, ...flags(options), '--batch', options.batch, ...(options.again ? ['--again'] : [])),
    'regression': ({ targets, changed, json }) => {
        if (changed && !isRuleChanged(changed)) {return passed('No rule changed\n');}
        return run('domain/scripts/measure-rules.mjs', ...targets, ...(json ? ['--json'] : []));
    },
    'citations': () => run('domain/scripts/generate-citations.mjs', '--check'),
    'citation wiring': () => run(`${SKILLS}/keying-a-bank-to-its-ledger/scripts/validate-citation-wiring.mjs`),
    'questions': ({ reference }) => run(...TS_NODE, 'domain/scripts/check-questions.ts', ...(reference ? ['--since', reference] : [])),
};

/**
The checks of the evidence: each ledger, the citations of the banks, and the areas that are on.
*/
function evidenceChecks({ targets, changed }) {
    const ledgers = ledgersOf(targets, changed);
    const checks = ledgers.map(file => [`ledger ${file}`, () => run(`${SKILLS}/evidence-based-practice-questions/scripts/validate-ledger.mjs`, file)]);
    if (ledgers.length === 0) {checks.push(['ledgers', () => passed(changed ? 'No ledger changed, and no bank of a ledger\n' : 'No ledger names these targets\n')]);}
    return [...checks, ['citations', CHECKS.citations], ['citation wiring', CHECKS['citation wiring']]];
}

const wholeRepository = options => ({ ...options, targets: [], json: false });
const asText = options => ({ ...options, json: false });

const REVIEWS = 'reviews of the new questions';

const COMMANDS = {
    'lint': () => [['rules', CHECKS.rules]],
    'validate-skills': () => [['skills', CHECKS.skills]],
    'validate-evidence': options => evidenceChecks(options),
    'review:blind': () => [['blind review', CHECKS['review:blind']]],
    'guessability': () => [['guesses', CHECKS.guesses]],
    'regression': () => [['regression', CHECKS.regression]],
    'check': options => [
        ['rules', () => CHECKS.rules(asText(options))],
        ['guesses', () => CHECKS.guesses(asText(options))],
        ['questions', CHECKS.questions],
        [REVIEWS, pendingReviews],
        // A target of this command is a bank, and these two checks read no bank.
        ['skills', () => CHECKS.skills(wholeRepository(options))],
        ['regression', () => CHECKS.regression(wholeRepository(options))],
        ...evidenceChecks(options),
    ],
};

// One check of one command prints as the script prints it, so `--json` is the JSON of that script.
const WITH_OWN_OUTPUT = new Set(['lint', 'validate-skills', 'review:blind', 'guessability', 'regression']);

/**
Runs the checks four at a time, because each one is a process of its own.
*/
async function results(checks, options) {
    const waiting = checks.entries().toArray();
    const done = [];
    const work = async () => {
        for (let next = waiting.shift(); next; next = waiting.shift()) {
            const [at, [check, start]] = next;
            done[at] = { check, ...(await start(options)) };
        }
    };
    await Promise.all([work(), work(), work(), work()]);
    return done;
}

// A bank has hundreds of warnings, and they hide the Error that failed the check.
const withoutWarnings = output => output.split('\n').filter(line => !/^QQ\d+ (?:Warning|Review) {2}/.test(line)).join('\n');

function print(command, all, json) {
    if (WITH_OWN_OUTPUT.has(command)) {
        const [{ output, errors = '' }] = all;
        process.stdout.write(json && errors === '' && !output.startsWith('{') ? `${JSON.stringify({ message: output.trim() })}\n` : output);
        process.stderr.write(errors);
        return;
    }
    if (json) {
        console.log(JSON.stringify({ command, results: all }, undefined, 2));
        return;
    }
    const failed = all.filter(one => one.exitCode !== 0);
    for (const { check, exitCode, output, errors = '' } of failed) {
        console.log(`\n${check}: exit code ${exitCode}\n${withoutWarnings(output)}${errors}`);
    }
    for (const { check, exitCode } of all) {console.log(`${exitCode === 0 ? 'passes' : 'FAILS '}  ${check}`);}
    // A question that waits for a review is no defect, so this check passes and still prints.
    const reviews = all.find(one => one.check === REVIEWS && one.exitCode === 0);
    if (reviews) {console.log(`\n${REVIEWS}:\n${reviews.output.trimEnd()}`);}
}

/**
The highest exit code, so a check that did not run (2) does not hide behind one that failed (1).
*/
const exitCodeOf = all => Math.min(2, Math.max(...all.map(one => one.exitCode)));

async function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            changed: { type: 'boolean' }, base: { type: 'string' }, json: { type: 'boolean' },
            batch: { type: 'string' }, again: { type: 'boolean' },
        },
    });
    const [command, ...targets] = positionals;
    const checksOf = COMMANDS[command];
    if (!checksOf) {throw new Error(`usage: node domain/scripts/questions.mjs <${Object.keys(COMMANDS).join('|')}> [target ...] [--changed] [--base <git ref>] [--json]`);}
    if (command !== 'review:blind' && (values.batch !== undefined || values.again)) {throw new Error('--batch and --again are flags of review:blind only');}
    const absent = targets.find(target => !existsSync(target.replace(/#\d+$/, '')));
    if (absent) {throw new Error(`${absent} does not exist`);}
    const isCompared = values.changed || values.base !== undefined;
    const reference = isCompared ? values.base ?? defaultReference(REPOSITORY) : undefined;
    const changed = reference && changedFiles(REPOSITORY, mergeBase(REPOSITORY, reference));
    const options = { targets: targets.map(target => path.resolve(target)), reference, changed, json: values.json, batch: values.batch ?? '10', again: values.again };
    const all = await results(checksOf(options), options);
    print(command, all, values.json);
    return exitCodeOf(all);
}

try {
    process.exitCode = await main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
