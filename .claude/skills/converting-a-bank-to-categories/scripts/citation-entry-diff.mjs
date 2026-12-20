#!/usr/bin/env node
// Compares the per-area files under domain/src/generated/citations/ entry by
// entry against a git revision, so a round can prove that no existing citation
// moved. A revision from before the per-area split is refused.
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

import { readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');
// The generator writes one file per area under this directory, and
// practice-citations.ts only imports them.
const DIR = 'domain/src/generated/citations';

function entriesOfShard(source) {
    const open = source.indexOf('= {');
    const close = source.lastIndexOf('};');
    const body = source.slice(open + 2, close + 1).trim().replace(/,\s*}$/, '}');
    return JSON.parse(body);
}

function entriesOf(sources) {
    const merged = {};
    for (const source of sources) {
        for (const [stem, cites] of Object.entries(entriesOfShard(source))) {
            merged[stem] = [...(merged[stem] ?? []), ...cites];
        }
    }
    return merged;
}

const git = args => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

function shardsAt(rev) {
    let listing;
    try {
        listing = execFileSync('git', ['ls-tree', '--name-only', `${rev}:${DIR}`], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    } catch {
        console.error(`${rev} has no ${DIR}: it predates the per-area citation files, so this script cannot compare against it.`);
        process.exit(2);
    }
    const names = listing.split(/\r?\n/).filter(name => name.endsWith('.ts'));
    return names.map(name => git(['show', `${rev}:${DIR}/${name}`]));
}

function shardsOnDisk() {
    const names = readdirSync(join(ROOT, DIR)).filter(name => name.endsWith('.ts'));
    return names.map(name => readFileSync(join(ROOT, DIR, name), 'utf8'));
}

function main(argv) {
    const at = argv.indexOf('--against');
    const rev = at >= 0 ? argv[at + 1] : 'HEAD';
    const areaAt = argv.indexOf('--area');
    const area = areaAt >= 0 ? argv[areaAt + 1] : null;

    const before = entriesOf(shardsAt(rev));
    const after = entriesOf(shardsOnDisk());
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
