#!/usr/bin/env node
// Scans a domain/src/*_questions/*.ts file (RawQuestion format: question/a/b/c/d/e/f/mmr/tags,
// one field per line) and reports word-count stats per answer slot, flagging questions where
// the correct answer (c) or partial-credit answer (d) is a length outlier vs the four wrong
// answers (a, b, e, f) — the most common "tell" that lets someone guess without knowing the material.
//
// Usage: node answer-length-stats.mjs <path-to-question-file.ts> [--threshold 0.25]

import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const filePath = args[0];
if (!filePath) {
    console.error('Usage: node answer-length-stats.mjs <path-to-question-file.ts> [--threshold 0.25]');
    process.exit(1);
}
const thresholdIdx = args.indexOf('--threshold');
const threshold = thresholdIdx !== -1 ? parseFloat(args[thresholdIdx + 1]) : 0.25;

const text = readFileSync(filePath, 'utf8');

const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];
const fieldRegex = /^\s*(a|b|c|d|e|f):\s*(['"])((?:\\.|(?!\2).)*)\2,?\s*$/;

const wordCount = (s) => s.trim().split(/\s+/).filter(Boolean).length;

// Collect values in file order, keyed by letter. Because each question emits exactly one
// line per letter in a-f order, the i-th match for each letter belongs to the i-th question.
const collected = { a: [], b: [], c: [], d: [], e: [], f: [] };
for (const rawLine of text.split('\n')) {
    const m = rawLine.match(fieldRegex);
    if (m) {
        const [, letter, , value] = m;
        collected[letter].push(value.replace(/\\'/g, "'").replace(/\\"/g, '"'));
    }
}

const counts = LETTERS.map((l) => collected[l].length);
if (new Set(counts).size !== 1) {
    console.warn(`Warning: mismatched field counts per letter (${LETTERS.map((l, i) => `${l}=${counts[i]}`).join(', ')}). Parsing may be unreliable for this file's formatting — check manually.`);
}
const n = Math.min(...counts);

const lengths = {};
for (const l of LETTERS) lengths[l] = collected[l].slice(0, n).map(wordCount);

const avg = (arr) => arr.reduce((s, x) => s + x, 0) / arr.length;
const slotAvg = {};
for (const l of LETTERS) slotAvg[l] = avg(lengths[l]);

console.log(`File: ${filePath}`);
console.log(`Questions parsed: ${n}\n`);
console.log('Average word count per slot:');
for (const l of LETTERS) console.log(`  ${l}: ${slotAvg[l].toFixed(1)}`);

const flagged = [];
for (let i = 0; i < n; i++) {
    const wrongAvg = avg(['a', 'b', 'e', 'f'].map((l) => lengths[l][i]));
    for (const target of ['c', 'd']) {
        const len = lengths[target][i];
        const dev = wrongAvg === 0 ? 0 : (len - wrongAvg) / wrongAvg;
        if (Math.abs(dev) >= threshold) {
            flagged.push({ index: i + 1, slot: target, len, wrongAvg: wrongAvg.toFixed(1), dev: (dev * 100).toFixed(0) });
        }
    }
}

console.log(`\nQuestions flagged (|deviation| >= ${(threshold * 100).toFixed(0)}% vs a/b/e/f average): ${flagged.length}/${n}`);
for (const f of flagged) {
    console.log(`  Q${f.index} [${f.slot}]: ${f.len} words vs wrong-answer avg ${f.wrongAvg} (${f.dev > 0 ? '+' : ''}${f.dev}%)`);
}

if (flagged.length / n > 0.3) {
    console.log('\n>30% of questions flagged — length is likely a systematic tell in this file, not noise.');
}