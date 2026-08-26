#!/usr/bin/env node
// Scans a domain/src/*_questions/*.ts file (RawQuestion format: question/a/b/c/d/e/f/mmr/tags,
// one field per line) and reports word-count stats per answer slot, flagging questions where
// the correct answer (c) is a length outlier vs the wrong answers (a, b, e). Length is the most
// common "tell" that lets someone guess without knowing the material.
//
// Only a, b, c and e reach the player. Fields d and f are still present in some banks but are
// never displayed or scored, so they are reported for reference and excluded from the comparison.
//
// Usage: node answer-length-stats.mjs <path-to-question-file.ts>
//        [--threshold 0.25] [--short-threshold 0.35] [--short-cutoff 10]

import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const filePath = args[0];
if (!filePath) {
    console.error('Usage: node answer-length-stats.mjs <path-to-question-file.ts> [--threshold 0.25] [--short-threshold 0.35] [--short-cutoff 10]');
    process.exit(1);
}
const flagValue = (name, fallback) => {
    const i = args.indexOf(name);
    return i !== -1 ? parseFloat(args[i + 1]) : fallback;
};

// Deviation is a ratio, so it gets harsh as options get short: with a 7.7-word
// average, a two-word gap is already +26% and trips the standard threshold even
// though nobody reading the four options would notice. Below the cutoff the
// threshold relaxes, so the gate keeps measuring a real tell rather than the
// arithmetic of small numbers.
const threshold = flagValue('--threshold', 0.25);
const shortThreshold = flagValue('--short-threshold', 0.35);
const shortCutoff = flagValue('--short-cutoff', 10);

const thresholdFor = (wrongAvg) => (wrongAvg < shortCutoff ? shortThreshold : threshold);

const text = readFileSync(filePath, 'utf8');

const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];
const DISPLAYED = ['a', 'b', 'c', 'e'];
const WRONG = ['a', 'b', 'e'];
const fieldRegex = /^\s*(a|b|c|d|e|f):\s*(['"])((?:\\.|(?!\2).)*)\2,?\s*$/;

const wordCount = (s) => s.trim().split(/\s+/).filter(Boolean).length;

// Collect values in file order, keyed by letter. Because each question emits at most one
// line per letter in a-f order, the i-th match for each letter belongs to the i-th question.
const collected = { a: [], b: [], c: [], d: [], e: [], f: [] };
for (const rawLine of text.split('\n')) {
    const m = rawLine.match(fieldRegex);
    if (m) {
        const [, letter, , value] = m;
        collected[letter].push(value.replace(/\\'/g, "'").replace(/\\"/g, '"'));
    }
}

const displayedCounts = DISPLAYED.map((l) => collected[l].length);
if (new Set(displayedCounts).size !== 1) {
    console.warn(`Warning: mismatched field counts (${DISPLAYED.map((l, i) => `${l}=${displayedCounts[i]}`).join(', ')}). Parsing may be unreliable for this file's formatting, so check manually.`);
}
const n = Math.min(...displayedCounts);

const lengths = {};
for (const l of LETTERS) lengths[l] = collected[l].slice(0, n).map(wordCount);

const avg = (arr) => arr.reduce((s, x) => s + x, 0) / arr.length;

console.log(`File: ${filePath}`);
console.log(`Questions parsed: ${n}\n`);
console.log('Average word count per slot:');
for (const l of LETTERS) {
    if (lengths[l].length === 0) {
        console.log(`  ${l}: (absent)`);
        continue;
    }
    const note = DISPLAYED.includes(l) ? '' : '   (not displayed)';
    console.log(`  ${l}: ${avg(lengths[l]).toFixed(1)}${note}`);
}

const flagged = [];
for (let i = 0; i < n; i++) {
    const wrongAvg = avg(WRONG.map((l) => lengths[l][i]));
    const len = lengths.c[i];
    const dev = wrongAvg === 0 ? 0 : (len - wrongAvg) / wrongAvg;
    const limit = thresholdFor(wrongAvg);
    if (Math.abs(dev) >= limit) {
        flagged.push({ index: i + 1, len, wrongAvg: wrongAvg.toFixed(1), dev: (dev * 100).toFixed(0), limit });
    }
}

console.log(`\nQuestions flagged vs the a/b/e average (>= ${(threshold * 100).toFixed(0)}%, or ${(shortThreshold * 100).toFixed(0)}% when that average is under ${shortCutoff} words): ${flagged.length}/${n}`);
for (const f of flagged) {
    console.log(`  Q${f.index} [c]: ${f.len} words vs wrong-answer avg ${f.wrongAvg} (${f.dev > 0 ? '+' : ''}${f.dev}%, limit ${(f.limit * 100).toFixed(0)}%)`);
}

if (flagged.length / n > 0.3) {
    console.log('\nOver 30% of questions flagged: length is likely a systematic tell in this file, not noise.');
}