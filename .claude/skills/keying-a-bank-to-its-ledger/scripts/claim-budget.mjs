#!/usr/bin/env node
/**
 * How much bank each category's evidence can carry. QUIZ-165.
 *
 * A bank grows either by finding more claims or by asking the same claim more
 * ways, and only the first is honest. `validate-ledger.mjs` warns per claim;
 * this reports per category, which is where the shortfall actually bites: a
 * category whose sixty questions rest on five claims is the case that fails,
 * and the total says nothing about it.
 *
 * Categories come from the bank rather than the ledger, because a claim belongs
 * to a subject only through the questions that key it. A bank with no
 * categories reports one row.
 *
 * Usage:
 *   node claim-budget.mjs docs/research/practice/software_testing.md [--target 67]
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const CEILING = 5;

const cells = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());

/** The `Banks:` line names the tier files, relative to the repo root. */
function bankFiles(text) {
    const match = text.match(/^-\s+\*\*Banks:\*\*\s*(.+?)\s*$/m);
    if (!match) throw new Error('no Banks: line');
    const raw = match[1].replace(/`/g, '');
    const brace = raw.match(/^(.*?)\{(.+?)\}(.*)$/);
    return brace
        ? brace[2].split(',').map(name => `${brace[1]}${name.trim()}${brace[3]}`)
        : raw.split(',').map(path => path.trim());
}

/** Each question's category, which is its first tag, in file order. */
function categoriesOf(path) {
    const src = readFileSync(path, 'utf8');
    return [...src.matchAll(/tags:\s*\['([^']+)'/g)].map(match => match[1]);
}

function main(argv) {
    const ledgerPath = argv[2];
    if (!ledgerPath) {
        console.error('usage: claim-budget.mjs <ledger.md> [--target N]');
        return 1;
    }
    const targetFlag = argv.indexOf('--target');
    const target = targetFlag === -1 ? null : Number(argv[targetFlag + 1]);

    const text = readFileSync(ledgerPath, 'utf8');
    const root = join(dirname(ledgerPath), '..', '..', '..');

    const byFile = {};
    for (const file of bankFiles(text)) {
        byFile[file.split('/').pop()] = categoriesOf(join(root, file));
    }

    // category -> claim id -> how many questions of that category key it
    const budget = {};
    for (const line of text.split(/\r?\n/)) {
        if (!/^\|\s+\w+-\d+\s+\|/.test(line)) continue;
        const [id, , grade, , , questions = ''] = cells(line);
        if (questions === '—') continue;
        for (const ref of questions.split(',')) {
            const parsed = ref.match(/`([\w.-]+)#(\d+):(\w+)`/);
            if (!parsed || parsed[3] !== 'key') continue;
            const category = byFile[parsed[1]]?.[Number(parsed[2]) - 1] ?? '(unknown file)';
            ((budget[category] ??= {})[id] ??= { grade, questions: 0 }).questions++;
        }
    }

    const rows = Object.entries(budget)
        .map(([category, claims]) => {
            const list = Object.values(claims);
            const questions = list.reduce((sum, claim) => sum + claim.questions, 0);
            return { category, claims: list.length, questions, perClaim: questions / list.length };
        })
        .sort((first, second) => first.perClaim - second.perClaim);

    const width = Math.max(...rows.map(row => row.category.length));
    const head = `${'category'.padEnd(width)}  claims  questions  per claim`;
    console.log(head + (target ? `  claims for ${target}  short by` : ''));
    console.log('-'.repeat(head.length + (target ? 24 : 0)));

    for (const row of rows) {
        const line = [
            row.category.padEnd(width),
            String(row.claims).padStart(6),
            String(row.questions).padStart(9),
            row.perClaim.toFixed(1).padStart(10),
        ].join('  ');
        if (!target) { console.log(line); continue; }
        const needed = Math.ceil(target / CEILING);
        const short = Math.max(0, needed - row.claims);
        console.log(`${line}  ${String(needed).padStart(15)}  ${String(short).padStart(8)}`);
    }

    if (target) {
        const short = rows.reduce((sum, row) => sum + Math.max(0, Math.ceil(target / CEILING) - row.claims), 0);
        console.log(`\nAt ${CEILING} questions a claim, ${target} a category needs ${short} more claims than the ledger holds.`);
    }
    return 0;
}

process.exit(main(process.argv));
