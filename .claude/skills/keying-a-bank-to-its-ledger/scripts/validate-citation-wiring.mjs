// Checks that every area whose ledger carries Questions references is listed in
// ENABLED_AREAS in domain/scripts/generate-citations.mjs.
//
// This is the failure the two neighbouring skills leave open. A ledger can carry
// a full column of `file#index:role` references and the generator will not read
// the area at all unless it is enabled, so the questions ship uncited and no gate
// complains: the generator only validates the areas it was told about.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const LEDGER_DIR = 'docs/research/practice';
const GENERATOR = 'domain/scripts/generate-citations.mjs';

function enabledAreas() {
    const src = readFileSync(GENERATOR, 'utf8');
    const match = src.match(/const ENABLED_AREAS = \[([^\]]*)\]/);
    if (!match) throw new Error(`${GENERATOR}: no ENABLED_AREAS array found`);
    return new Set([...match[1].matchAll(/'([^']+)'/g)].map(m => m[1]));
}

function ledgers() {
    return readdirSync(LEDGER_DIR)
        .filter(f => f.endsWith('.md') && f !== 'README.md')
        .map(f => {
            const text = readFileSync(join(LEDGER_DIR, f), 'utf8');
            const area = text.match(/\*\*Area:\*\*\s*`([^`]+)`/)?.[1] ?? f.replace(/\.md$/, '');
            // A reference looks like `some_file.ts#3:key` inside the Questions cell.
            const refs = [...text.matchAll(/`([A-Za-z0-9_]+\.ts)#(\d+):(key|d|distractor)`/g)];
            return { file: f, area, refs: refs.length };
        });
}

const enabled = enabledAreas();
const failures = [];
const rows = [];

for (const { file, area, refs } of ledgers()) {
    const on = enabled.has(area);
    rows.push({ area, refs, on });
    if (refs > 0 && !on) {
        failures.push(
            `${file}: ${refs} question references but '${area}' is not in ENABLED_AREAS ` +
            `— every one of them resolves to nothing at runtime`
        );
    }
}

console.log(`Generator: ${GENERATOR}`);
console.log(`Enabled:   ${[...enabled].join(', ') || '(none)'}\n`);
console.log('area'.padEnd(20) + 'refs'.padStart(6) + '  enabled');
for (const r of rows.sort((a, b) => b.refs - a.refs)) {
    console.log(r.area.padEnd(20) + String(r.refs).padStart(6) + '  ' + (r.on ? 'yes' : 'NO'));
}

if (failures.length > 0) {
    console.error('\nFailures:');
    for (const f of failures) console.error(`  ${f}`);
    process.exit(1);
}
console.log('\nEvery ledger carrying references has its area enabled.');
