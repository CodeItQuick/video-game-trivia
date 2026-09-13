#!/usr/bin/env node
// Rewrites the wrong answers of named questions so their length matches the
// key, and never touches the key. QUIZ-265.
//
//   node level-answers.mjs <tier-file> <fixes.json> --from <index> [--apply]
//
// fixes.json is an array of { index, a?, b?, e? }, 1-based within the file.
// --from is the round's first index: a fix below it is refused, because an
// unbounded run once rewrote a round-2 question while levelling round 3. A
// `c` in a fix is refused too. Never shorten the key at the cost of accuracy,
// and never pad it; this script cannot, by construction.
//
// Without --apply the script reports and writes nothing.

import { readFileSync, writeFileSync } from 'node:fs';

const OPTION = k => new RegExp(`^(\\s*${k}:\\s*')((?:[^'\\\\]|\\\\.)*)(',?)$`);
const escape = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

function main(argv) {
    const apply = argv.includes('--apply');
    const fromAt = argv.indexOf('--from');
    const from = fromAt >= 0 ? Number(argv[fromAt + 1]) : NaN;
    const positional = argv.filter((a, i) => !a.startsWith('--') && i !== fromAt + 1);
    const [file, fixesPath] = positional;
    if (!file || !fixesPath || !Number.isInteger(from)) {
        console.error('usage: level-answers.mjs <tier-file> <fixes.json> --from <index> [--apply]');
        process.exit(2);
    }
    const fixes = JSON.parse(readFileSync(fixesPath, 'utf8'));
    const refused = fixes.filter(f => f.index < from).map(f => `#${f.index} is below --from ${from}`);
    for (const f of fixes) if ('c' in f) refused.push(`#${f.index} names c, which is the key`);
    if (refused.length) {
        console.error(`Refused:\n  ${refused.join('\n  ')}`);
        process.exit(1);
    }

    const src = readFileSync(file, 'utf8');
    const nl = src.includes('\r\n') ? '\r\n' : '\n';
    const lines = src.split(nl);

    // Question N starts at the Nth `question:` line; its options follow it.
    const starts = [];
    lines.forEach((l, i) => { if (/^\s*question:\s*'/.test(l)) starts.push(i); });

    const report = [];
    for (const fix of fixes) {
        const start = starts[fix.index - 1];
        if (start === undefined) throw new Error(`#${fix.index}: ${file} has ${starts.length} questions`);
        const end = starts[fix.index] ?? lines.length;
        for (const k of ['a', 'b', 'e']) {
            if (!(k in fix)) continue;
            const at = lines.findIndex((l, i) => i > start && i < end && OPTION(k).test(l));
            if (at < 0) throw new Error(`#${fix.index}: no option ${k}`);
            const m = lines[at].match(OPTION(k));
            report.push(`#${fix.index} ${k}: "${m[2]}" -> "${fix[k]}"`);
            lines[at] = `${m[1]}${escape(fix[k])}${m[3]}`;
        }
    }
    if (apply) writeFileSync(file, lines.join(nl));
    console.log(`${apply ? 'Levelled' : 'Would level'} ${report.length} option(s) in ${file}`);
    for (const line of report) console.log(`  ${line}`);
    if (!apply) console.log('Dry run. Pass --apply to write.');
}

main(process.argv.slice(2));
