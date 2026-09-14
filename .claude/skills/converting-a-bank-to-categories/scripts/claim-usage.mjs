#!/usr/bin/env node
// Reports, per category line, how many questions key each claim and which
// claims sit at or past the ceiling of five, so a round aims at claims with a
// free slot. QUIZ-265.
//
//   node claim-usage.mjs <ledger.md> <bank-dir> [--ceiling 5] [--line "Queries & SQL"]
//
// A line is a question's first tag. claim-budget.mjs answers "how many claims
// does this line need"; this answers "which of the claims it has are spent".
// The validator warns per claim; this groups the warning by the line the
// authoring is about to write into.

import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const { parseLedger } = await import(pathToFileURL(join(HERE, '..', '..', 'evidence-based-practice-questions', 'scripts', 'validate-ledger.mjs')).href);

const TAGS = /tags:\s*\[\s*'((?:[^'\\]|\\.)*)'/g;

function firstTagsOf(file) {
    return [...readFileSync(file, 'utf8').matchAll(TAGS)].map(m => m[1]);
}

function main(argv) {
    const opt = (name, fallback) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : fallback; };
    const ceiling = Number(opt('--ceiling', 5));
    const only = opt('--line', null);
    const positional = argv.filter((a, i) => !a.startsWith('--') && !['--ceiling', '--line'].includes(argv[i - 1]));
    const [ledgerPath, bankDir] = positional;
    if (!ledgerPath || !bankDir) {
        console.error('usage: claim-usage.mjs <ledger.md> <bank-dir> [--ceiling 5] [--line "Name"]');
        process.exit(2);
    }
    const ledger = parseLedger(readFileSync(ledgerPath, 'utf8'));
    const tagsByFile = new Map();
    for (const f of readdirSync(bankDir).filter(f => f.endsWith('.ts') && !f.includes('categories'))) {
        tagsByFile.set(f, firstTagsOf(join(bankDir, f)));
    }

    // line -> claimId -> count of key references
    const usage = new Map();
    for (const claim of ledger.claims) {
        for (const ref of claim.questions) {
            if (ref.malformed || ref.role !== 'key') continue;
            const line = tagsByFile.get(ref.file)?.[ref.index - 1] ?? '(unknown)';
            if (!usage.has(line)) usage.set(line, new Map());
            const m = usage.get(line);
            m.set(claim.id, (m.get(claim.id) ?? 0) + 1);
        }
    }
    const lines = [...usage.keys()].sort().filter(l => !only || l === only);
    for (const line of lines) {
        const m = usage.get(line);
        const spent = [...m].filter(([, n]) => n >= ceiling).map(([id, n]) => `${id}(${n})`);
        const total = [...m.values()].reduce((a, b) => a + b, 0);
        console.log(`${line}: ${total} keyed questions over ${m.size} claims, ${spent.length} at the ceiling`);
        if (spent.length) console.log(`  spent: ${spent.join(', ')}`);
        const open = [...m].filter(([, n]) => n < ceiling).map(([id, n]) => `${id}(${n})`);
        console.log(`  open: ${open.join(', ') || 'none'}`);
    }
}

main(process.argv.slice(2));
