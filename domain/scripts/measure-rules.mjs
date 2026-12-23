#!/usr/bin/env node
// Measures the question rules on the regression set, and compares the result with the baseline. QUIZ-1200.
//
//     node domain/scripts/measure-rules.mjs [--save] [--json]
//
// docs/question-quality/regression-set.md describes the 106 questions. The report gives the
// held-out part apart, because nobody tunes a rule on it. `--save` writes the baseline
// docs/question-quality/rule-baseline.json. Read the changes before you save them.
//
// It exits 1 when a rule lost a true defect, flags a good question that it did not flag before, or
// flags a corrected fixture for the defect that the correction removed. It exits 2 when it cannot run.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { loadRules } from './question-rules/engine.mjs';
import { compared, configOf, flagsOf, isMeasured, measured, uncorrected } from './question-rules/measure.mjs';
import { readBanks } from './read-bank.mjs';

const REPOSITORY = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const FIXTURES = path.join(REPOSITORY, 'docs/question-quality/fixtures');
const baseline = path.join(REPOSITORY, 'docs/question-quality/rule-baseline.json');

const read = name => readBanks(path.join(FIXTURES, `${name}-questions.ts`)).banks[0].questions;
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

async function main() {
    const { values } = parseArgs({ options: { save: { type: 'boolean' }, json: { type: 'boolean' } } });
    const rules = await loadRules();
    const originals = read('reviewed');
    const tuning = [...originals, ...read('tuning')];
    const heldOut = read('held-out');
    const corrected = read('corrected');
    const all = [...tuning, ...heldOut];

    const flags = flagsOf(rules, all, one => one.raw.source);
    const flagsOfCorrected = flagsOf(rules, corrected, one => one.raw.corrects);
    const now = {
        configuration: configOf(rules),
        flags,
        uncorrected: uncorrected(rules, corrected, originals, flagsOfCorrected),
    };
    const parts = { tuning: measured(rules, tuning, flags), heldOut: measured(rules, heldOut, flags) };
    if (values.save) {writeFileSync(baseline, `${JSON.stringify(now, undefined, 4)}\n`);}
    const changes = compared(JSON.parse(readFileSync(baseline, 'utf8')), now, all, rules);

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
