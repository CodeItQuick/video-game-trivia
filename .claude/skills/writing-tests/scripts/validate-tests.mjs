#!/usr/bin/env node
// Finds control flow that changes what a test asserts.
//
//   node validate-tests.mjs [path ...]     # defaults to every test dir
//
// Errors: branching or looping inside a test body. Such a test asserts
// different things on different runs, so a pass means "one of several things
// held" and a failure does not say which.
//
// Warnings: the same inside a module-level helper in a test file. Legal, and
// how a conditional assertion usually escapes an error — it moves one function
// out. Read each one and ask whether it drives the app or decides an assertion.
//
// Never flagged: control flow in a `describe` body outside any test. That is
// parameterisation — one test per case, each still straight-line.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const DEFAULT_PATHS = ['domain/tests', 'frontend/test', 'server/tests', 'e2e'];
const TEST_FILE = /\.(test|spec)\.(ts|js|mjs)$/;

const BRANCHES = [
    { pattern: /\bif\s*\(/g, name: 'if' },
    { pattern: /\belse\b/g, name: 'else' },
    { pattern: /\bswitch\s*\(/g, name: 'switch' },
    { pattern: /\btry\s*\{/g, name: 'try/catch' },
    { pattern: /\s\?\s[^:]*\s:\s/g, name: 'ternary' },
    { pattern: /\|\|/g, name: '|| fallback' },
];

const LOOPS = [
    { pattern: /\bfor\s*\(/g, name: 'for' },
    { pattern: /\bwhile\s*\(/g, name: 'while' },
    { pattern: /\.forEach\s*\(/g, name: 'forEach' },
];

/** Blanks comments and string bodies so keywords inside them do not match. */
export function blankNoise(source) {
    return source
        .replace(/\/\*[\s\S]*?\*\//g, match => match.replace(/[^\n]/g, ' '))
        .replace(/\/\/[^\n]*/g, match => ' '.repeat(match.length))
        .replace(/`(?:\\.|[^`\\])*`/g, match => match.replace(/[^\n]/g, ' '))
        .replace(/'(?:\\.|[^'\\\n])*'/g, match => match.replace(/[^\n]/g, ' '))
        .replace(/"(?:\\.|[^"\\\n])*"/g, match => match.replace(/[^\n]/g, ' '));
}

/**
 * The span of the body that starts after `from`.
 *
 * `from` must already be past the parameter list. A TypeScript parameter can
 * carry an object type — `(ordered: ReadonlyArray<{ factor: string }>)` — and
 * taking the first `{` after the function name lands inside that annotation
 * instead of the body, which silently exempts the whole helper.
 */
function bodyAfter(source, from) {
    const open = source.indexOf('{', from);
    if (open === -1) return null;

    let depth = 0;
    for (let i = open; i < source.length; i++) {
        if (source[i] === '{') depth++;
        else if (source[i] === '}' && --depth === 0) return { start: open, end: i };
    }
    return null;
}

const lineOf = (source, index) => source.slice(0, index).split('\n').length;

/** Index just past the parameter list whose `(` is at or after `from`. */
function afterParams(source, from) {
    const open = source.indexOf('(', from);
    if (open === -1) return from;

    let depth = 0;
    for (let i = open; i < source.length; i++) {
        if (source[i] === '(') depth++;
        else if (source[i] === ')' && --depth === 0) return i + 1;
    }
    return from;
}

/**
 * An expression-bodied arrow has no braces, so its span runs to the end of the
 * statement. Falling through to the next `{` in the file would invent a span
 * covering unrelated code — and a bogus helper span that swallowed a test would
 * hide real failures rather than report them.
 */
function expressionSpan(source, from) {
    const end = source.indexOf(';', from);
    return { start: from, end: end === -1 ? source.length : end };
}

function findAll(source, starter, { skipParams = false, arrowBody = false } = {}) {
    const spans = [];
    const pattern = new RegExp(starter, 'g');

    for (const match of source.matchAll(pattern)) {
        const from = skipParams ? afterParams(source, match.index) : match.index + match[0].length;
        const nextBrace = source.slice(from).match(/^[\s=>]*\{/);
        const body = arrowBody && !nextBrace ? expressionSpan(source, from) : bodyAfter(source, from);
        if (body) spans.push({ ...body, line: lineOf(source, match.index) });
    }
    return spans;
}

/** Control-flow hits inside a span, excluding any nested test bodies. */
function hitsIn(source, span, nested) {
    const found = [];

    for (const { pattern, name } of [...BRANCHES, ...LOOPS]) {
        for (const match of source.slice(span.start, span.end).matchAll(pattern)) {
            const at = span.start + match.index;
            if (nested.some(inner => at > inner.start && at < inner.end)) continue;
            found.push({ name, line: lineOf(source, at) });
        }
    }
    return found.sort((a, b) => a.line - b.line);
}

export function checkFile(path, source) {
    const clean = blankNoise(source);
    const failures = [];
    const warnings = [];

    // `it(` and `test(`, but not `test.describe(` — a describe is a container.
    const tests = findAll(clean, '\\b(?:it|test)(?:\\.(?:only|skip|fixme))?\\s*\\(');
    // Both helper shapes, and an optional type annotation before the `=`.
    // Without arrow consts, moving a ternary into `const choose = q => ...`
    // hides it from this report entirely rather than demoting it to a warning;
    // without the annotation, `const choose: Strategy = q => ...` does the same.
    const ASSIGNED = '\\b(?:const|let)\\s+\\w+\\s*(?::[^=\\n]+)?=\\s*(?:async\\s*)?';
    const helpers = [
        ...findAll(clean, '\\b(?:async\\s+)?function\\s+\\w+\\s*', { skipParams: true }),
        ...findAll(clean, `${ASSIGNED}(?=\\()`, { skipParams: true, arrowBody: true }),
        ...findAll(clean, `${ASSIGNED}\\w+\\s*=>`, { arrowBody: true }),
    ];

    for (const span of tests) {
        for (const hit of hitsIn(clean, span, [])) {
            failures.push(`${path}:${hit.line}: ${hit.name} inside a test body (test starts line ${span.line})`);
        }
    }

    for (const span of helpers) {
        if (tests.some(t => span.start > t.start && span.end < t.end)) continue;
        for (const hit of hitsIn(clean, span, [])) {
            warnings.push(`${path}:${hit.line}: ${hit.name} in a test-file helper (helper starts line ${span.line})`);
        }
    }

    return { failures, warnings };
}

function testFilesUnder(path) {
    if (!statSync(path, { throwIfNoEntry: false })) return [];
    if (statSync(path).isFile()) return TEST_FILE.test(path) ? [path] : [];

    return readdirSync(path, { withFileTypes: true }).flatMap(entry =>
        entry.name === 'node_modules' ? [] : testFilesUnder(join(path, entry.name)),
    );
}

/** Helper and constant names defined at the top level of a spec file. */
export function definitionsIn(source) {
    const clean = blankNoise(source);
    const names = new Set();

    for (const match of clean.matchAll(/^(?:export\s+)?(?:async\s+)?function\s+(\w+)/gm)) names.add(match[1]);
    for (const match of clean.matchAll(/^(?:export\s+)?(?:const|let)\s+(\w+)\s*[:=]/gm)) names.add(match[1]);

    return names;
}

/**
 * The same helper defined in two spec files.
 *
 * Copying a helper is how a spec file becomes a module nobody maintains: the
 * two copies drift, and a fix applied to one is silently absent from the other.
 * The first copy is the moment to move it into the test tree's support module.
 */
export function duplicatedHelpers(byFile) {
    const owners = new Map();

    for (const [file, names] of byFile) {
        for (const name of names) owners.set(name, [...(owners.get(name) ?? []), file]);
    }

    return [...owners]
        .filter(([, files]) => files.length > 1)
        .map(([name, files]) => `${name}: defined in ${files.length} spec files — ${files.join(', ')}`);
}

export function main(argv) {
    const paths = argv.slice(2).length ? argv.slice(2) : DEFAULT_PATHS;
    const files = paths.flatMap(testFilesUnder);

    const failures = [];
    const warnings = [];
    const definitions = new Map();

    for (const file of files) {
        const path = relative(process.cwd(), file).replace(/\\/g, '/');
        const source = readFileSync(file, 'utf8');
        const result = checkFile(path, source);
        failures.push(...result.failures);
        warnings.push(...result.warnings);
        definitions.set(path, definitionsIn(source));
    }

    const duplicates = duplicatedHelpers(definitions);
    if (duplicates.length) {
        failures.push(...duplicates.map(entry => `duplicated helper — ${entry}`));
    }

    console.log(`Test files: ${files.length}`);

    if (warnings.length) {
        console.log(`\nWarnings (${warnings.length}) — control flow in a helper:`);
        for (const warning of warnings) console.log(`  ${warning}`);
    }
    if (failures.length) {
        console.log(`\nFailures (${failures.length}) — control flow inside a test:`);
        for (const failure of failures) console.log(`  ${failure}`);
        return 1;
    }

    console.log('\nNo control flow inside a test body.');
    return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
