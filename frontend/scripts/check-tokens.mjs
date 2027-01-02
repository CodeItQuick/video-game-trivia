// Fails when a hard-coded design value count in frontend/src rises above its
// baseline, and lowers the baseline when a count falls (QUIZ-721).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const PALETTE = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const HEX = /(?<![&\w])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g;
const PALETTE_CLASS = new RegExp(`\\b[a-z]+-(?:${PALETTE})-\\d{2,3}\\b`, 'g');
const ARBITRARY_SIZE = /\b[a-z-]+-\[-?[\d.]+(?:rem|em|px|%|vh|vw|ch)\]/g;
// A quoted value can hold a >, such as an arrow function.
const CONTROL_TAG = /<(button|a|input|select|textarea|summary|router-link|RouterLink|AppButton)\b(?:"[^"]*"|'[^']*'|[^'">])*>/g;
const OUTLINE_OFF_CLASS = /(?<![\w-])outline-(?:none|hidden|0)(?![\w-])/;
const FOCUS_CLASS = /(?<![\w-])focus(?:-visible)?:(?!outline-(?:none|hidden|0)(?![\w-]))[\w-]/;
const CSS_RULE = /([^{}]+)\{([^{}]*)\}/g;
const OUTLINE_OFF = /\boutline(?:-style|-width)?:\s*(?:none|0)\b/;

function matchesIn(file, pattern) {
    return file.text.split('\n').flatMap((line, index) =>
        [...line.matchAll(pattern)].map(match => `${file.path}:${index + 1} ${match[0]}`));
}

const classesIn = selector => [...selector.matchAll(/\.([\w-]+)/g)].map(([, name]) => name);

// Each selector with what its rule does to the outline. The last part is the element that it styles.
function selectorsIn(css) {
    return [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(CSS_RULE)].flatMap(([, selectors, body]) =>
        selectors.split(',').map(selector => ({
            target: selector.trim().split(/[\s>+~]+/).at(-1),
            hidesOutline: OUTLINE_OFF.test(body),
        })));
}

function isStyledBy({ target }, tagName, tag) {
    const names = classesIn(target);
    return names.length > 0
        ? names.every(name => new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(tag))
        : target.replace(/:.*/, '') === tagName;
}

// The controls that take their outline away and get no focus style back (QUIZ-1579). The browser
// draws its own ring around the others. Classes that a script builds are not seen.
function controlsWithNoFocus(file, globalCss) {
    const ownCss = [...file.text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(([, css]) => css).join('\n');
    const selectors = selectorsIn(`${globalCss}\n${ownCss}`);
    return [...file.text.matchAll(CONTROL_TAG)]
        .filter(([tag, tagName]) => {
            const own = selectors.filter(selector => isStyledBy(selector, tagName, tag));
            const hidesOutline = OUTLINE_OFF_CLASS.test(tag) || own.some(selector => selector.hidesOutline);
            const hasFocusStyle = FOCUS_CLASS.test(tag) || own.some(selector => selector.target.includes(':focus') && !selector.hidesOutline);
            return hidesOutline && !hasFocusStyle;
        })
        .map(match => `${file.path}:${file.text.slice(0, match.index).split('\n').length} <${match[1]}>`);
}

// files: [{ path, text }], globalCss: the text of style.css.
// Returns each count with the locations behind it.
export function findHardCodedValues(files, globalCss = '') {
    const vueFiles = files.filter(file => file.path.endsWith('.vue'));
    return {
        hexColors: vueFiles.flatMap(file => matchesIn(file, HEX)),
        paletteClasses: files.flatMap(file => matchesIn(file, PALETTE_CLASS)),
        arbitrarySizes: files.flatMap(file => matchesIn(file, ARBITRARY_SIZE)),
        focusVisibleGaps: vueFiles.flatMap(file => controlsWithNoFocus(file, globalCss)),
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
