// Fails when a hard-coded design value count in frontend/src rises above its
// baseline, and lowers the baseline when a count falls (QUIZ-721).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const PALETTE = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const HEX = /(?<![&\w])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g;
const PALETTE_CLASS = new RegExp(`\\b[a-z]+-(?:${PALETTE})-\\d{2,3}\\b`, 'g');
const ARBITRARY_SIZE = /\b[a-z-]+-\[-?[\d.]+(?:rem|em|px|%|vh|vw|ch)\]/g;
const INTERACTIVE_TAG = /<(?:button|a|router-link|RouterLink)\b[^>]*>/g;
const GLOBAL_FOCUS_RULE = /\.([\w-]+):focus-visible/g;

function matchesIn(file, pattern) {
    return file.text.split('\n').flatMap((line, index) =>
        [...line.matchAll(pattern)].map(match => `${file.path}:${index + 1} ${match[0]}`));
}

// A control whose class has a :focus-visible rule in the global CSS is covered.
function hasUncoveredControl(text, coveredClasses) {
    return [...text.matchAll(INTERACTIVE_TAG)].some(([tag]) =>
        !coveredClasses.some(name => new RegExp(`class="[^"]*\\b${name}\\b`).test(tag)));
}

// files: [{ path, text }], globalCss: the text of style.css.
// Returns each count with the locations behind it.
export function findHardCodedValues(files, globalCss = '') {
    const vueFiles = files.filter(file => file.path.endsWith('.vue'));
    const coveredClasses = [...globalCss.matchAll(GLOBAL_FOCUS_RULE)].map(([, name]) => name);
    return {
        hexColors: vueFiles.flatMap(file => matchesIn(file, HEX)),
        paletteClasses: files.flatMap(file => matchesIn(file, PALETTE_CLASS)),
        arbitrarySizes: files.flatMap(file => matchesIn(file, ARBITRARY_SIZE)),
        focusVisibleGaps: vueFiles
            .filter(file => hasUncoveredControl(file.text, coveredClasses) && !file.text.includes('focus-visible'))
            .map(file => file.path),
    };
}

// Returns the problems for each count that rose, and the baseline to store.
export function compareToBaseline(found, baseline) {
    const problems = [];
    const next = {};
    for (const [name, locations] of Object.entries(found)) {
        const count = locations.length;
        if (count > baseline[name]) {
            problems.push(`${name} rose from ${baseline[name]} to ${count}:`, ...locations.map(l => `  ${l}`));
        }
        next[name] = Math.min(count, baseline[name]);
    }
    return { problems, next };
}

function readSources(dir) {
    return readdirSync(dir, { recursive: true })
        .filter(name => /\.(vue|ts)$/.test(name))
        .map(name => ({ path: path.join(dir, name).replaceAll('\\', '/'), text: readFileSync(path.join(dir, name), 'utf8') }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const here = path.dirname(fileURLToPath(import.meta.url));
    const baselinePath = path.join(here, 'check-tokens.baseline.json');
    const baseline = JSON.parse(readFileSync(baselinePath, 'utf8'));
    const found = findHardCodedValues(
        readSources(path.relative(process.cwd(), path.join(here, '../src')) || '.'),
        readFileSync(path.join(here, '../src/style.css'), 'utf8'));

    for (const [name, locations] of Object.entries(found)) console.log(`${name}: ${locations.length} (baseline ${baseline[name]})`);
    const { problems, next } = compareToBaseline(found, baseline);
    for (const problem of problems) console.error(problem);
    if (problems.length > 0) process.exit(1);
    if (JSON.stringify(next) !== JSON.stringify(baseline)) {
        writeFileSync(baselinePath, JSON.stringify(next, null, 2) + '\n');
        console.log('Lowered the baseline in scripts/check-tokens.baseline.json');
    }
}
