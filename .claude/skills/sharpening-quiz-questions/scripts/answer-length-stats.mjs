#!/usr/bin/env node
// Scans a domain/src/*-questions/*.ts file (RawQuestion format) and reports word-count stats per answer slot, flagging questions where
// the correct answer (c) is a length outlier vs the wrong answers (a, b, e). Length is the most
// common "tell" that lets someone guess without knowing the material.
//
// Only a, b, c and e reach the player. Fields d and f are still present in some banks but are
// never displayed or scored, so they are reported for reference and excluded from the comparison.
//
// Usage: node answer-length-stats.mjs <path-to-question-file.ts>
//        [--threshold 0.25] [--short-threshold 0.35] [--short-cutoff 10]

import { pathToFileURL } from 'node:url';
import { banksForGate } from '../../../../domain/scripts/read-bank.mjs';

const USAGE = 'Usage: node answer-length-stats.mjs <path-to-question-file.ts> [--threshold 0.25] [--short-threshold 0.35] [--short-cutoff 10]';

// Deviation is a ratio, so it gets harsh as options get short: with a 7.7-word
// average, a two-word gap is already +26% and trips the standard threshold even
// though nobody reading the four options would notice. Below the cutoff the
// threshold relaxes, so the gate keeps measuring a real tell rather than the
// arithmetic of small numbers.
export const DEFAULT_LIMITS = { threshold: 0.25, shortThreshold: 0.35, shortCutoff: 10 };

const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];
const DISPLAYED = ['a', 'b', 'c', 'e'];
const WRONG = ['a', 'b', 'e'];

const wordCount = (s) => s.trim().split(/\s+/).filter(Boolean).length;
const avg = (arr) => arr.reduce((s, x) => s + x, 0) / arr.length;

/** The length of the key against the average of the three wrong answers. Rule QQ008 uses it too. */
export function keyLength(options, limits = DEFAULT_LIMITS) {
    const wrongAvg = avg(WRONG.map((l) => wordCount(options[l])));
    const len = wordCount(options.c);
    const dev = wrongAvg === 0 ? 0 : (len - wrongAvg) / wrongAvg;
    const limit = wrongAvg < limits.shortCutoff ? limits.shortThreshold : limits.threshold;
    return { len, wrongAvg, dev, limit, isOutlier: Math.abs(dev) >= limit };
}

function main(args) {
    const filePath = args[0];
    if (!filePath) {
        console.error(USAGE);
        return 1;
    }
    const flagValue = (name, fallback) => {
        const i = args.indexOf(name);
        return i !== -1 ? parseFloat(args[i + 1]) : fallback;
    };
    const limits = {
        threshold: flagValue('--threshold', DEFAULT_LIMITS.threshold),
        shortThreshold: flagValue('--short-threshold', DEFAULT_LIMITS.shortThreshold),
        shortCutoff: flagValue('--short-cutoff', DEFAULT_LIMITS.shortCutoff),
    };

    const banks = banksForGate(filePath);
    const questions = banks.flatMap((bank) => bank.questions);
    const n = questions.length;

    console.log(`File: ${filePath}`);
    console.log(`Questions parsed: ${n}\n`);
    console.log('Average word count per slot:');
    for (const l of LETTERS) {
        const lengths = questions.map((q) => q.raw[l]).filter((value) => value !== undefined).map(wordCount);
        if (lengths.length === 0) {
            console.log(`  ${l}: (absent)`);
            continue;
        }
        const note = DISPLAYED.includes(l) ? '' : '   (not displayed)';
        console.log(`  ${l}: ${avg(lengths).toFixed(1)}${note}`);
    }

    const flagged = questions
        .map((q) => ({ place: banks.length > 1 ? `${q.file} Q${q.index}` : `Q${q.index}`, ...keyLength(q.options, limits) }))
        .filter((one) => one.isOutlier);

    console.log(`\nQuestions flagged vs the a/b/e average (>= ${(limits.threshold * 100).toFixed(0)}%, or ${(limits.shortThreshold * 100).toFixed(0)}% when that average is under ${limits.shortCutoff} words): ${flagged.length}/${n}`);
    for (const f of flagged) {
        const percent = (f.dev * 100).toFixed(0);
        console.log(`  ${f.place} [c]: ${f.len} words vs wrong-answer avg ${f.wrongAvg.toFixed(1)} (${percent > 0 ? '+' : ''}${percent}%, limit ${(f.limit * 100).toFixed(0)}%)`);
    }

    if (flagged.length / n > 0.3) {
        console.log('\nOver 30% of questions flagged: length is likely a systematic tell in this file, not noise.');
    }
    return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv.slice(2)));
