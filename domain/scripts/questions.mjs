#!/usr/bin/env node
// Runs one question check, or all of them, for the `npm run questions:*` commands. QUIZ-1239.
//
//     node domain/scripts/questions.mjs <command> [target ...] [--changed] [--base <git ref>] [--json]
//     node domain/scripts/questions.mjs review:blind [target ...] [--batch 10] [--again]
//
// docs/question-quality/commands.md lists the commands, their targets and their exit codes. This
// file holds no check. It gives the targets and the flags to the script of each check.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import process from 'node:process';
import { parseArgs } from 'node:util';
import { parseBanks } from '../../.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs';
import { changedFiles, defaultReference, mergeBase } from './bank-history.mjs';
import { changedTargets, isRuleChanged, skillsToCheck } from './changes.mjs';
import { findingsOf, findingsText } from './question-findings.mjs';
import { REPOSITORY, runScript as run } from './run-script.mjs';

const SKILLS = '.claude/skills';
const LEDGERS = 'docs/research/practice';
const TS_NODE = ['domain/node_modules/ts-node/dist/bin.js', '--transpile-only', '--project', 'domain/scripts/tsconfig.json'];

const passed = output => ({ exitCode: 0, output });

// `rookie.ts#3` names one question, and its evidence is in the ledger of the file.
const inRepository = target => path.relative(REPOSITORY, path.resolve(target.replace(/#\d+$/, ''))).replaceAll('\\', '/');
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
        const asked = changed ? changedTargets(targets, skills) : targets;
        const given = targets.length > 0 ? asked : skills;
        if (changed && given.length === 0) {return passed('No question skill changed\n');}
        return run(`${SKILLS}/sharpening-quiz-questions/scripts/validate-question-skills.mjs`, ...given, ...(json ? ['--json'] : []));
    },
    'review:blind': options => run('domain/scripts/review-questions.mjs', ...options.targets, ...flags(options), '--batch', options.batch, ...(options.again ? ['--again'] : [])),
    'report': options => run('domain/scripts/question-report.mjs', ...options.targets, ...flags(options)),
    'regression': ({ targets, changed, json }) => {
        if (changed && !isRuleChanged(changed)) {return passed('No rule changed\n');}
        return run('domain/scripts/measure-rules.mjs', ...targets, ...(json ? ['--json'] : []));
    },
    'coverage': options => run('domain/scripts/question-coverage.mjs', ...options.targets, ...(options.json ? ['--json'] : [])),
    'changed questions': ({ targets, reference }) => run('domain/scripts/check-reviews.mjs', ...targets, '--since', reference),
    'objectives': () => run(`${SKILLS}/designing-learning-objectives/scripts/validate-objectives.mjs`),
    'reviewer cases': () => run('domain/scripts/compare-transfer-cases.mjs', '--stored'),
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
    if (ledgers.length === 0) {checks.push(['ledgers', () => passed('No ledger changed, and no bank of a ledger\n')]);}
    return [...checks, ['citations', CHECKS.citations], ['citation wiring', CHECKS['citation wiring']]];
}

const wholeRepository = options => ({ ...options, targets: [], json: false });
const asText = options => ({ ...options, json: false });

const REVIEWS = 'reviews of the new questions';

const COMMANDS = {
    'lint': () => [['rules', CHECKS.rules]],
    'validate-skills': () => [['skills', CHECKS.skills]],
    'validate-evidence': options => {
        if (options.targets.length > 0 && ledgersOf(options.targets).length === 0) {throw new Error('no ledger names these targets');}
        return evidenceChecks(options);
    },
    'review:blind': () => [['blind review', CHECKS['review:blind']]],
    'guessability': () => [['guesses', CHECKS.guesses]],
    'regression': () => [['regression', CHECKS.regression]],
    'report': () => [['report', CHECKS.report]],
    'coverage': options => {
        if (options.reference) {throw new Error('coverage counts a whole bank, so it has no --changed and no --base');}
        return [['coverage', CHECKS.coverage]];
    },
    'check': options => [
        ['rules', () => CHECKS.rules(asText(options))],
        ['guesses', () => CHECKS.guesses(asText(options))],
        ['questions', CHECKS.questions],
        // With no ref, nothing shows which question changed, so the list of the pending reviews only prints.
        options.reference ? ['changed questions', CHECKS['changed questions']] : [REVIEWS, pendingReviews],
        ['objectives', CHECKS.objectives],
        ['reviewer cases', CHECKS['reviewer cases']],
        // A target of this command is a bank, and these two checks read no bank.
        ['skills', () => CHECKS.skills(wholeRepository(options))],
        ['regression', () => CHECKS.regression(wholeRepository(options))],
        ...evidenceChecks(options),
    ],
};

// One check of one command prints as the script prints it, so `--json` is the JSON of that script.
const WITH_OWN_OUTPUT = new Set(['lint', 'validate-skills', 'review:blind', 'guessability', 'regression', 'report', 'coverage']);

const secondsSince = start => Math.round((performance.now() - start) / 100) / 10;

/**
Runs the checks four at a time, because each one is a process of its own.
*/
async function results(checks, options) {
    const waiting = checks.entries().toArray();
    const done = [];
    const work = async () => {
        for (let next = waiting.shift(); next; next = waiting.shift()) {
            const [at, [check, start]] = next;
            const from = performance.now();
            const result = await start(options);
            done[at] = { check, ...result, seconds: secondsSince(from) };
        }
    };
    await Promise.all([work(), work(), work(), work()]);
    return done;
}

// A bank has hundreds of warnings, and they hide the Error that failed the check.
const withoutWarnings = output => output.split('\n').filter(line => !/^QQ\d+ (?:Warning|Review) {2}/.test(line)).join('\n');

function printFindings(findings) {
    const blocking = findings.filter(one => one.severity === 'blocking');
    const advice = findings.filter(one => one.severity === 'advisory');
    if (advice.length > 0) {console.log(`\nAdvice on the changed questions, which fails nothing:\n${findingsText(advice)}`);}
    if (blocking.length > 0) {console.log(`\nThe questions to revise:\n${findingsText(blocking)}\n`);}
}

function print(command, all, { json, seconds, reference }) {
    if (WITH_OWN_OUTPUT.has(command)) {
        const [{ output, errors = '' }] = all;
        process.stdout.write(json && errors === '' && !output.startsWith('{') ? `${JSON.stringify({ message: output.trim() })}\n` : output);
        process.stderr.write(errors);
        return;
    }
    // An old bank has hundreds of warnings, so the advice is for the changed questions only.
    const findings = command === 'check' ? findingsOf(all, { withAdvice: reference !== undefined }) : [];
    if (json) {
        console.log(JSON.stringify({ command, seconds, ...(command === 'check' && { findings }), results: all }, undefined, 2));
        return;
    }
    const failed = all.filter(one => one.exitCode !== 0);
    for (const { check, exitCode, output, errors = '' } of failed) {
        console.log(`\n${check}: exit code ${exitCode}\n${withoutWarnings(output)}${errors}`);
    }
    printFindings(findings);
    for (const one of all) {console.log(`${one.exitCode === 0 ? 'passes' : 'FAILS '}  ${one.check}  ${one.seconds} s`);}
    console.log(`${all.length} check(s) in ${seconds} s, ${failed.length} failed`);
    if (command === 'validate-evidence') {
        const withWarnings = all.filter(one => one.exitCode === 0 && /^Warnings \(/m.test(one.output));
        for (const { output } of withWarnings) {console.log(`\n${output.trimEnd()}`);}
    }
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
    const changed = reference === undefined ? undefined : changedFiles(REPOSITORY, mergeBase(REPOSITORY, reference));
    const options = { targets: targets.map(target => path.resolve(target)), reference, changed, json: values.json, batch: values.batch ?? '10', again: values.again };
    const from = performance.now();
    const all = await results(checksOf(options), options);
    print(command, all, { json: values.json, seconds: secondsSince(from), reference });
    return exitCodeOf(all);
}

try {
    process.exitCode = await main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
