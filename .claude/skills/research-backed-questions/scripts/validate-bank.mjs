#!/usr/bin/env node
// Checks the structural invariants of the work-style factor banks in
// domain/src/work-style-questions/. These are the constraints a research-driven
// rewrite breaks silently: the questioner asks every item in every bank, so an
// off-by-one item count changes the score range for that factor only.
//
// On reverse scoring: a bank is valid at 0 reverse items (deliberately
// single-direction) or at MIN_REVERSE-MAX_REVERSE (mixed and balanced enough to
// cancel acquiescence). The invalid middle is 1-2, which pays the reverse-item
// method-factor cost without cancelling anything. See
// docs/research/work-style/locus-of-control.md for the evidence behind this.
//
// Usage: node validate-bank.mjs [dir] [--min-reverse 3] [--max-reverse 7] [--dup 0.6]
// Exits non-zero if any check fails.

import { readFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const args = process.argv.slice(2);
const flag = (name, fallback) => {
    const i = args.indexOf(`--${name}`);
    return i !== -1 ? parseFloat(args[i + 1]) : fallback;
};
const dir = args.find((a) => !a.startsWith('--') && !/^[\d.]+$/.test(a))
    ?? 'domain/src/work-style-questions';

const MIN_REVERSE = flag('min-reverse', 3);
const MAX_REVERSE = flag('max-reverse', 7);
const DUP_THRESHOLD = flag('dup', 0.6);

const NOT_A_BANK = new Set(['index.ts', 'work-style-question.ts']);

// QUESTIONS_PER_FACTOR is the contract: the questioner asks the whole bank, so
// every factor must hold the same number of items or the factors are not
// comparable to each other.
function readQuestionsPerFactor() {
    const text = readFileSync(join(dir, 'work-style-question.ts'), 'utf8');
    const m = text.match(/QUESTIONS_PER_FACTOR\s*=\s*(\d+)/);
    if (!m) throw new Error('Could not find QUESTIONS_PER_FACTOR in work-style-question.ts');
    return Number(m[1]);
}

function parseItems(filePath) {
    const text = readFileSync(filePath, 'utf8');
    const items = [];
    // Each item is a brace-delimited object with no nested braces.
    for (const [, body] of text.matchAll(/\{([^{}]*)\}/g)) {
        const question = body.match(/question:\s*(['"])((?:\\.|(?!\1).)*)\1/);
        const factor = body.match(/factor:\s*(['"])((?:\\.|(?!\1).)*)\1/);
        const reverse = body.match(/reverseScored:\s*(true|false)/);
        if (!question || !factor || !reverse) continue;
        items.push({
            question: question[2].replace(/\\'/g, "'").replace(/\\"/g, '"'),
            factor: factor[2],
            reverseScored: reverse[1] === 'true',
        });
    }
    return items;
}

// 'do-it-now.ts' holds factor 'do-it-now'.
const factorForFile = (file) => basename(file, '.ts').replace(/_/g, '-');

const STOPWORDS = new Set([
    'i', 'a', 'an', 'the', 'to', 'of', 'is', 'it', 'in', 'on', 'at', 'for',
    'and', 'or', 'my', 'me', 'am', 'as', 'that', 'this', 'with', 'do', 'does',
    'have', 'has', 'had', 'be', 'been', 'was', 'were', 'what', 'when', 'than',
]);

const contentWords = (s) =>
    new Set(
        s.toLowerCase()
            .replace(/[^a-z\s]/g, ' ')
            .split(/\s+/)
            .filter((w) => w && !STOPWORDS.has(w)),
    );

const jaccard = (a, b) => {
    let shared = 0;
    for (const w of a) if (b.has(w)) shared++;
    return shared / (a.size + b.size - shared);
};

const wordCount = (s) => s.trim().split(/\s+/).filter(Boolean).length;

const questionsPerFactor = readQuestionsPerFactor();
const bankFiles = readdirSync(dir)
    .filter((f) => f.endsWith('.ts') && !NOT_A_BANK.has(f))
    .sort();

const failures = [];
const warnings = [];
const allItems = [];

console.log(`Directory: ${dir}`);
console.log(`QUESTIONS_PER_FACTOR: ${questionsPerFactor}`);
console.log(`Banks found: ${bankFiles.length}\n`);
console.log('Factor                  items  reverse  avg words');

for (const file of bankFiles) {
    const expectedFactor = factorForFile(file);
    const items = parseItems(join(dir, file));
    const reverseCount = items.filter((q) => q.reverseScored).length;
    const avgWords = items.length ? items.reduce((s, q) => s + wordCount(q.question), 0) / items.length : 0;

    console.log(
        `${expectedFactor.padEnd(22)} ${String(items.length).padStart(5)}  ${String(reverseCount).padStart(7)}  ${avgWords.toFixed(1).padStart(9)}`,
    );

    if (items.length !== questionsPerFactor) {
        failures.push(`${file}: holds ${items.length} items, expected ${questionsPerFactor}`);
    }
    // Zero is the deliberate single-direction bank: no reverse items means no
    // reverse-item method factor, and nothing left to unbalance. A count of 1-2
    // is the accidental case — a bank that drifted out of balance and now pays
    // the method-factor cost without cancelling any acquiescence.
    if (reverseCount !== 0 && (reverseCount < MIN_REVERSE || reverseCount > MAX_REVERSE)) {
        failures.push(
            `${file}: ${reverseCount} reverse-scored items, expected 0 (single-direction) or ${MIN_REVERSE}-${MAX_REVERSE}`,
        );
    }
    for (const [i, q] of items.entries()) {
        if (q.factor !== expectedFactor) {
            failures.push(`${file} item ${i + 1}: factor '${q.factor}' does not match file '${expectedFactor}'`);
        }
    }

    // An item far longer than its neighbours reads as the "considered" one and
    // draws a different response style than the short items around it.
    for (const [i, q] of items.entries()) {
        const words = wordCount(q.question);
        if (avgWords && Math.abs(words - avgWords) / avgWords >= 0.6) {
            warnings.push(
                `${file} item ${i + 1}: ${words} words vs bank average ${avgWords.toFixed(1)} — "${q.question}"`,
            );
        }
    }

    allItems.push(...items.map((q, i) => ({ ...q, file, index: i + 1, words: contentWords(q.question) })));
}

// Two items that measure the same thing in near-identical wording waste a slot
// and inflate the factor's apparent internal consistency.
for (let i = 0; i < allItems.length; i++) {
    for (let j = i + 1; j < allItems.length; j++) {
        const similarity = jaccard(allItems[i].words, allItems[j].words);
        if (similarity >= DUP_THRESHOLD) {
            warnings.push(
                `near-duplicate (${(similarity * 100).toFixed(0)}%): ` +
                `${allItems[i].file}#${allItems[i].index} "${allItems[i].question}" / ` +
                `${allItems[j].file}#${allItems[j].index} "${allItems[j].question}"`,
            );
        }
    }
}

console.log(`\nTotal items: ${allItems.length}`);

if (warnings.length) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings) console.log(`  ${w}`);
}

if (failures.length) {
    console.log(`\nFailures (${failures.length}):`);
    for (const f of failures) console.log(`  ${f}`);
    process.exit(1);
}

console.log('\nAll structural checks passed.');
