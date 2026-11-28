#!/usr/bin/env node
/**
 * The category-by-tier grid for one bank, plus the two counts a conversion
 * guard is built from: tier balance and the per-category floor.
 *
 * QUIZ-207. Both conversions so far computed this by hand. QUIZ-178 recorded a
 * five-by-four grid with six empty cells and had to read forty questions to
 * find them; QUIZ-159 did the same for six categories. The grid decides what an
 * authoring round writes and when the picker may be turned on, so it is the one
 * number this skill refuses to leave to a reading.
 *
 *   node bank-grid.mjs domain/src/system-design-questions
 *
 * With no categories file, it reports the free first-tag vocabulary instead,
 * which is the state a bank is in before the retag.
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const TAGS = /tags:\s*\[([^\]]*)\]/g;
const QUOTED = /'((?:[^'\\]|\\.)*)'/g;

/** Tier files are every bank file except the categories declaration. */
const tierFilesIn = (dir) =>
    readdirSync(dir).filter(file => file.endsWith('.ts') && !file.endsWith('-categories.ts'));

/**
 * The rung order, taken from the questioner's `super(...)` call rather than
 * from the file names. QUIZ-179 got this wrong from the file order: the
 * architecture rungs are architect, principal, staff, distinguished, and
 * `staff.ts` is the third rung and not the second.
 */
function rungOrder(area, tierFiles) {
    const questioner = join('domain/src/questioners', `${area.replaceAll('_', '-')}-questioner.ts`);
    if (!existsSync(questioner)) return tierFiles;

    const source = readFileSync(questioner, 'utf8');
    const imports = new Map();
    for (const [, binding, path] of source.matchAll(/import\s+(\w+)\s+from\s+'([^']+)'/g)) {
        imports.set(binding, basename(path).replace(/\.js$/, '.ts'));
    }

    const call = source.match(/super\(([^)]*)\)/s);
    if (!call) return tierFiles;

    const ordered = call[1]
        .split(',')
        .map(argument => imports.get(argument.trim()))
        .filter(file => file && tierFiles.includes(file));

    // Anything the call did not name still gets reported, at the end.
    return [...ordered, ...tierFiles.filter(file => !ordered.includes(file))];
}

/** Every question's first tag, in file order. */
const firstTagsIn = (path) =>
    [...readFileSync(path, 'utf8').matchAll(TAGS)]
        .map(([, inside]) => inside.match(QUOTED)?.[0]?.slice(1, -1) ?? '(untagged)');

function declaredCategories(dir) {
    const file = readdirSync(dir).find(name => name.endsWith('-categories.ts'));
    if (!file) return null;

    const source = readFileSync(join(dir, file), 'utf8');
    const list = source.match(/=\s*\[([^\]]*)\]\s*as const/s);
    return list ? [...list[1].matchAll(QUOTED)].map(([match]) => match.slice(1, -1)) : null;
}

const pad = (text, width) => String(text).padEnd(width);

function main() {
    const dir = process.argv[2];
    if (!dir || !existsSync(dir)) {
        console.error('usage: bank-grid.mjs domain/src/<area>-questions');
        process.exit(2);
    }

    const area = basename(dir).replace(/-questions$/, '');
    const tierFiles = rungOrder(area, tierFilesIn(dir));
    const rungs = tierFiles.map(file => file.replace(/\.ts$/, ''));
    const tags = tierFiles.map(file => firstTagsIn(join(dir, file)));

    const declared = declaredCategories(dir);
    const seen = [...new Set(tags.flat())].sort();
    const categories = declared ?? seen;

    const width = Math.max(...categories.map(name => name.length), 8);
    const columns = rungs.map(rung => Math.max(rung.length, 5));

    console.log(`${area} — ${tags.flat().length} questions, ` +
        (declared ? `${declared.length} declared categories` : `${seen.length} free first tags, not converted`));
    console.log();
    console.log(`${pad('', width)}  ${rungs.map((rung, i) => pad(rung, columns[i])).join('  ')}  total`);

    let empties = 0;
    const totals = new Map();
    for (const category of categories) {
        const row = tags.map(tier => tier.filter(tag => tag === category).length);
        const total = row.reduce((sum, count) => sum + count, 0);
        totals.set(category, total);
        empties += row.filter(count => count === 0).length;
        const cells = row.map((count, i) => pad(count === 0 ? '.' : count, columns[i]));
        console.log(`${pad(category, width)}  ${cells.join('  ')}  ${total}`);
    }

    const perTier = tags.map(tier => tier.length);
    console.log(`${pad('total', width)}  ${perTier.map((count, i) => pad(count, columns[i])).join('  ')}`);
    console.log();

    const unknown = declared ? seen.filter(tag => !declared.includes(tag)) : [];
    const floor = Math.min(...totals.values());
    const spread = Math.max(...perTier) / Math.max(1, Math.min(...perTier));

    console.log(`Empty cells: ${empties} of ${categories.length * rungs.length}`);
    console.log(`Per-category floor: ${floor}`);
    console.log(`Tier spread: ${spread.toFixed(2)}x, level is 1.10x or under`);
    if (unknown.length) console.log(`Tagged outside the vocabulary: ${unknown.join(', ')}`);

    // A grid with a hole is not an error. It is what round 1 authors against.
    process.exit(0);
}

main();
