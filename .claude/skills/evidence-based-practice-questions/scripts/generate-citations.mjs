#!/usr/bin/env node
// Generates the question-to-evidence citation map for one area, from its
// ledger and the bank files the ledger declares in scope.
//
// Usage: node generate-citations.mjs <ledger.md> [--json] [--bank-dir <dir>]
//
// Scope comes from the ledger's `Banks:` line, read here through the same
// parseBanks the validator uses, so the two cannot disagree about which tiers
// are in scope.
//
// Exits non-zero when two questions in the area share a byte-identical stem,
// when a ledger reference points at a question that does not exist, or when a
// claim cites a source number the Sources list does not define. The stem check
// is the load-bearing one: ledger references are `file#index`, and a duplicated
// stem is how a question gets cited for evidence it does not test.

import { readFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
import { pathToFileURL } from 'node:url';

import { parseLedger, parseBanks, KEYABLE } from './validate-ledger.mjs';

/**
 * The stems of one bank file, 1-based and in file order, matching the index
 * half of a `<file>#<index>` ledger reference.
 *
 * `setup` carries the scenario for banks that split it out of the stem. It is
 * reported alongside the stem but deliberately kept out of the duplicate check:
 * two questions may share a scenario and ask different things about it.
 */
export function extractQuestions(text) {
    const questions = [];
    const entry = /\b(question|setup)\s*:\s*(['"`])((?:\\.|(?!\2)[\s\S])*)\2/g;

    let pendingSetup = '';
    for (const [, field, , value] of text.matchAll(entry)) {
        if (field === 'setup') {
            pendingSetup = value;
            continue;
        }
        questions.push({ index: questions.length + 1, stem: value, setup: pendingSetup });
        pendingSetup = '';
    }
    return questions;
}

/** Byte-identical stems across the whole area, which collide in the ledger. */
export function findDuplicateStems(banks) {
    const seen = new Map();
    const duplicates = [];

    for (const [file, questions] of Object.entries(banks)) {
        for (const { index, stem } of questions) {
            const where = `${file}#${index}`;
            if (seen.has(stem)) {
                duplicates.push({ stem, first: seen.get(stem), second: where });
            } else {
                seen.set(stem, where);
            }
        }
    }
    return duplicates;
}

/**
 * One row per question the ledger references, carrying the claim it keys, the
 * claims it merely distracts against, and the source numbers behind the key.
 *
 * A question may key exactly one claim, so `keys` is a single claim or null;
 * `supports` holds the rest. A question with no keyed claim is reported with
 * an empty key rather than dropped: an uncited question is a finding.
 */
export function buildCitations(ledger, banks) {
    const rows = new Map();
    const problems = [];

    const question = (file, index) => banks[file]?.[index - 1];

    for (const claim of ledger.claims) {
        for (const reference of claim.questions) {
            if (reference.malformed) {
                problems.push(`${claim.id}: malformed question reference '${reference.raw}'`);
                continue;
            }

            const { file, index, role } = reference;
            const found = question(file, index);
            if (!found) {
                problems.push(`${claim.id}: ${reference.raw} points at a question that does not exist`);
                continue;
            }

            const key = `${file}#${index}`;
            if (!rows.has(key)) {
                rows.set(key, { file, index, stem: found.stem, setup: found.setup, keys: null, supports: [] });
            }
            const row = rows.get(key);

            if (role === 'key') {
                if (row.keys) {
                    problems.push(`${key}: keys two claims, ${row.keys.id} and ${claim.id}`);
                    continue;
                }
                if (!KEYABLE.has(claim.grade)) {
                    problems.push(`${key}: keys ${claim.id}, graded '${claim.grade}' — only strong/moderate may key`);
                }
                row.keys = claim;
            } else {
                row.supports.push({ claim, role });
            }
        }
    }

    return {
        rows: [...rows.values()].sort((a, b) => a.file.localeCompare(b.file) || a.index - b.index),
        problems,
    };
}

/** The Sources list as `{ [n]: 'text' }`, so a citation can resolve its titles. */
export function parseSourceText(text) {
    const start = text.match(/^## Sources[ \t]*$/m);
    if (!start) return {};

    const after = text.slice(start.index + start[0].length);
    const next = after.match(/^## /m);
    const section = next ? after.slice(0, next.index) : after;

    const sources = {};
    for (const line of section.split(/\r?\n/)) {
        const match = line.match(/^(\d+)\.\s+(.+?)\s*$/);
        if (match) sources[Number(match[1])] = match[2];
    }
    return sources;
}

function render(ledger, citations, sources) {
    const lines = [];
    const cited = new Set();

    lines.push(`# ${ledger.area}: question citations`, '');
    lines.push(`Maturity ${ledger.maturity}. ${citations.rows.length} questions referenced by the ledger.`, '');
    lines.push('| Question | Stem | Keys | Grade | Sources |');
    lines.push('|---|---|---|---|---|');

    for (const row of citations.rows) {
        const keyed = row.keys;
        for (const source of keyed?.sources ?? []) cited.add(source);
        lines.push(
            `| \`${row.file}#${row.index}\` | ${row.stem} | ${keyed ? keyed.id : '—'} | ${keyed ? keyed.grade : '—'} | ${(keyed?.sources ?? []).map(n => `[${n}]`).join('') || '—'} |`,
        );
    }

    const uncited = citations.rows.filter(row => !row.keys);
    if (uncited.length) {
        lines.push('', '## Referenced but unkeyed', '');
        lines.push('These appear in the ledger only as distractors, so no evidence backs their correct answer.', '');
        for (const row of uncited) {
            const roles = row.supports.map(s => `${s.claim.id}:${s.role}`).join(', ');
            lines.push(`- \`${row.file}#${row.index}\` — ${roles}`);
        }
    }

    if (cited.size) {
        lines.push('', '## Sources cited', '');
        for (const number of [...cited].sort((a, b) => a - b)) {
            lines.push(`${number}. ${sources[number] ?? '(not defined in the ledger Sources list)'}`);
        }
    }

    return lines.join('\n');
}

export function main(argv) {
    const args = argv.slice(2);
    const ledgerPath = args.find(arg => !arg.startsWith('--') && args[args.indexOf(arg) - 1] !== '--bank-dir');

    if (!ledgerPath) {
        console.error('Usage: node generate-citations.mjs <ledger.md> [--json] [--bank-dir <dir>]');
        return 2;
    }

    const ledgerText = readFileSync(ledgerPath, 'utf8');
    const ledger = parseLedger(ledgerText);

    const dirFlag = args.indexOf('--bank-dir');
    const bankFiles = dirFlag !== -1
        ? readdirSync(args[dirFlag + 1]).filter(f => f.endsWith('.ts')).map(f => join(args[dirFlag + 1], f))
        : parseBanks(ledgerText);

    if (bankFiles.length === 0) {
        console.error(`${ledgerPath}: no bank files in scope — the ledger needs a "Banks:" line`);
        return 1;
    }

    const banks = {};
    for (const file of bankFiles) {
        banks[basename(file)] = extractQuestions(readFileSync(file, 'utf8'));
    }

    const duplicates = findDuplicateStems(banks);
    if (duplicates.length) {
        console.error(`${ledgerPath}: ${duplicates.length} duplicate stem(s) — ledger references are file#index, so a shared stem cites the wrong question:`);
        for (const { stem, first, second } of duplicates) {
            console.error(`  ${first} and ${second}: ${stem}`);
        }
        return 1;
    }

    const citations = buildCitations(ledger, banks);
    const sources = parseSourceText(ledgerText);

    for (const row of citations.rows) {
        for (const source of row.keys?.sources ?? []) {
            if (!(source in sources)) {
                citations.problems.push(`${row.file}#${row.index}: cites source [${source}], which the Sources list does not define`);
            }
        }
    }

    if (args.includes('--json')) {
        console.log(JSON.stringify({ area: ledger.area, rows: citations.rows, sources, problems: citations.problems }, null, 2));
    } else {
        console.log(render(ledger, citations, sources));
    }

    if (citations.problems.length) {
        console.error(`\nProblems (${citations.problems.length}):`);
        for (const problem of citations.problems) console.error(`  ${problem}`);
        return 1;
    }
    return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
