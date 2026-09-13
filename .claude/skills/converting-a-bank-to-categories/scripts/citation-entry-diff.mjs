#!/usr/bin/env node
// Compares domain/src/generated/practice-citations.ts entry by entry against
// a git revision, so a round can prove that no existing citation moved.
// QUIZ-265.
//
//   node citation-entry-diff.mjs [--against HEAD] [--area databases]
//
// A line diff of the generated file misleads: it is sorted by stem, so an
// appended round reorders other areas' entries and `git diff` reports
// removals that are only moves (QUIZ-259 saw 37). What matters is the set of
// stems and, for each stem that survives, whether its citations changed.
// --area narrows the report to entries carrying that area's claims.
//
// Exits 1 when any existing entry changed or vanished.

import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');
const FILE = 'domain/src/generated/practice-citations.ts';

function entriesOf(source) {
    const start = source.indexOf('citationsByStem');
    const open = source.indexOf('= {', start);
    const close = source.lastIndexOf('};');
    const body = source.slice(open + 2, close + 1).trim().replace(/,\s*}$/, '}');
    return JSON.parse(body);
}

function main(argv) {
    const at = argv.indexOf('--against');
    const rev = at >= 0 ? argv[at + 1] : 'HEAD';
    const areaAt = argv.indexOf('--area');
    const area = areaAt >= 0 ? argv[areaAt + 1] : null;

    const before = entriesOf(execFileSync('git', ['show', `${rev}:${FILE}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }));
    const after = entriesOf(readFileSync(join(ROOT, FILE), 'utf8'));
    const inArea = cites => !area || cites.some(c => c.area === area);

    const added = [], removed = [], changed = [];
    for (const stem of Object.keys(after)) {
        if (!inArea(after[stem])) continue;
        if (!(stem in before)) added.push(stem);
        else if (JSON.stringify(before[stem]) !== JSON.stringify(after[stem])) changed.push(stem);
    }
    for (const stem of Object.keys(before)) {
        if (inArea(before[stem]) && !(stem in after)) removed.push(stem);
    }

    console.log(`Against ${rev}${area ? ` (area ${area})` : ''}: ${added.length} added, ${changed.length} changed, ${removed.length} removed`);
    for (const s of changed) console.log(`  changed: "${s}"`);
    for (const s of removed) console.log(`  removed: "${s}"`);
    if (changed.length || removed.length) {
        console.error('An existing entry moved. Stop: a reference index has shifted (QUIZ-226) or a stem was reworded.');
        process.exit(1);
    }
}

main(process.argv.slice(2));
