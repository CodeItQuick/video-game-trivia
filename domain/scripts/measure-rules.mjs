#!/usr/bin/env node
// Measures the question rules on the regression set, and compares the result with the baseline. QUIZ-1200.
//
//     node domain/scripts/measure-rules.mjs [rule file or folder ...] [--group effort] [--save] [--json]
//
// docs/question-quality/regression-set.md describes the 106 questions. The report gives the
// held-out part apart, because nobody tunes a rule on it. `--save` writes the baseline
// docs/question-quality/rule-baseline.json. Read the changes before you save them.
// `--group effort` measures the 32 examples of QUIZ-1341 in place of the 106 questions, against their own baseline.
// A target, such as question-rules/rules/qq001.mjs, limits the table and the changes to its rules.
// A rule that the code no longer has is always in the changes.
//
// It exits 1 when a rule lost a true defect, flags a good question that it did not flag before, or
// flags a corrected fixture for the defect that the correction removed. It exits 2 when it cannot run.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { loadRules } from './question-rules/engine.mjs';
import { compared, configOf, flagsOf, isMeasured, measured, uncorrected } from './question-rules/measure.mjs';
import { readBanks } from './read-bank.mjs';

const REPOSITORY = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const RULES = path.join(REPOSITORY, 'domain/scripts/question-rules/rules');
const FIXTURES = path.join(REPOSITORY, 'docs/question-quality/fixtures');
// The files of each group. A group has its own baseline, so one never changes the numbers of the other.
const GROUPS = {
    judged: { originals: ['reviewed'], tuning: ['tuning'], heldOut: ['held-out'], corrected: ['corrected'], baseline: 'rule-baseline.json' },
    effort: { originals: [], tuning: ['effort-tuning'], heldOut: ['effort-held-out'], corrected: [], baseline: 'effort-rule-baseline.json' },
};

const read = names => names.flatMap(name => readBanks(path.join(FIXTURES, `${name}-questions.ts`)).banks[0].questions);
const percent = share => share === undefined ? '-' : `${Math.round(100 * share)}%`;

function table(rows) {
    const widths = rows[0].map((_, column) => Math.max(...rows.map(row => String(row[column]).length)));
    return rows.map(row => row.map((cell, column) => String(cell).padEnd(widths[column])).join('  ').trimEnd()).join('\n');
}

function partText(title, { questions, good, byRule, byCategory }) {
    const silent = byRule.filter(one => one.flags === 0).map(one => one.rule);
    return [
        `${title}: ${questions} questions, ${good} of them good`,
        table([
            ['category', 'true positives', 'false positives', 'false negatives', 'precision', 'recall'],
            ...byCategory.map(one => [one.category, one.truePositives, one.falsePositives, one.falseNegatives, percent(one.precision), percent(one.recall)]),
        ]),
        table([
            ['rule', 'severity', 'category', 'flags', 'right', 'another defect', 'good question', 'precision'],
            ...byRule.filter(one => one.flags > 0).map(one => [one.rule, one.severity, one.category, one.flags, one.right, one.otherDefect, one.good, percent(one.precision)]),
        ]),
        `No flag: ${silent.join(', ') || 'none'}`,
    ].join('\n\n');
}

const TITLES = {
    lost: 'REGRESSION: a rule found this defect before, and does not find it now',
    newOnGood: 'REGRESSION: a rule flags this good question, and did not before',
    newUncorrected: 'REGRESSION: a rule flags the corrected version for the defect of its original',
    newRight: 'Better: a rule finds this defect now',
};

function comparisonText(changes) {
    const lines = Object.entries(TITLES).flatMap(([name, title]) => changes[name].map(one => `${title}: ${one.rule} on ${one.name}`));
    if (changes.changedConfiguration.length > 0) {lines.push(`The configuration changed since the baseline: ${changes.changedConfiguration.join(', ')}`);}
    return lines.length > 0 ? lines.join('\n') : 'No change since the baseline.';
}

/**
The ids of the rules in the targets. A target is a rule file or a folder of rule files.
*/
async function ruleIdsOf(targets) {
    const files = targets.flatMap(target => statSync(target).isDirectory()
        ? readdirSync(target).filter(name => name.endsWith('.mjs')).map(name => path.join(target, name))
        : [target]);
    // An import runs the file, so a file that is no rule is refused first.
    const other = files.find(file => path.dirname(path.resolve(file)) !== RULES);
    if (other) {throw new Error(`${other} is not in ${RULES}, so it holds no rule`);}
    const modules = await Promise.all(files.map(file => import(pathToFileURL(path.resolve(file)).href)));
    const ids = modules.flatMap(one => one.rules ?? []).map(rule => rule.id);
    if (ids.length === 0) {throw new Error(`${targets.join(', ')} holds no rule`);}
    return new Set(ids);
}

const partOf = (part, ids) => ({ ...part, byRule: part.byRule.filter(one => ids.has(one.rule)) });

/**
The changes of the asked rules, and of each rule that the code no longer has.
*/
function changesOf(changes, ids, rules) {
    const isAsked = id => ids.has(id) || rules.every(rule => rule.id !== id);
    return Object.fromEntries(Object.entries(changes).map(([name, all]) => [name, all.filter(one => isAsked(one.rule ?? one))]));
}

async function main() {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { group: { type: 'string', default: 'judged' }, save: { type: 'boolean' }, json: { type: 'boolean' } } });
    if (values.save && positionals.length > 0) {throw new Error('--save writes the baseline of all rules, so it takes no target');}
    if (!Object.hasOwn(GROUPS, values.group)) {throw new Error(`no group '${values.group}'. The groups are ${Object.keys(GROUPS).join(', ')}`);}
    const group = GROUPS[values.group];
    const baseline = path.join(REPOSITORY, 'docs/question-quality', group.baseline);
    const rules = await loadRules();
    const ids = positionals.length > 0 ? await ruleIdsOf(positionals) : new Set(rules.map(rule => rule.id));
    const originals = read(group.originals);
    const tuning = [...originals, ...read(group.tuning)];
    const heldOut = read(group.heldOut);
    const corrected = read(group.corrected);
    const all = [...tuning, ...heldOut];

    const flags = flagsOf(rules, all, one => one.raw.source);
    const flagsOfCorrected = flagsOf(rules, corrected, one => one.raw.corrects);
    const now = {
        configuration: configOf(rules),
        flags,
        uncorrected: uncorrected(rules, corrected, originals, flagsOfCorrected),
    };
    const parts = { tuning: partOf(measured(rules, tuning, flags), ids), heldOut: partOf(measured(rules, heldOut, flags), ids) };
    if (values.save) {writeFileSync(baseline, `${JSON.stringify(now, undefined, 4)}\n`);}
    const every = compared(JSON.parse(readFileSync(baseline, 'utf8')), now, all, rules);
    const changes = positionals.length > 0 ? changesOf(every, ids, rules) : every;

    if (values.json) {
        console.log(JSON.stringify({ ...parts, uncorrected: now.uncorrected, changes }, undefined, 2));
    } else {
        const skipped = rules.filter(rule => !isMeasured(rule)).map(rule => rule.id);
        const failing = Object.entries(now.uncorrected).map(([name, ids]) => `${name} (${ids.join(', ')})`);
        console.log([
            partText('Tuning part', parts.tuning),
            partText('Held-out part', parts.heldOut),
            `Not measured, because the rule needs a whole bank: ${skipped.join(', ') || 'none'}`,
            `Corrected fixtures with a flag for the defect of the original: ${failing.join(', ') || 'none'}`,
            comparisonText(changes),
        ].join('\n\n'));
    }
    return changes.lost.length + changes.newOnGood.length + changes.newUncorrected.length > 0 ? 1 : 0;
}

try {
    process.exitCode = await main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
