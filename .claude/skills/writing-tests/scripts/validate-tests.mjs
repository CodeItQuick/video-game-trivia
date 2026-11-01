#!/usr/bin/env node
// Finds control flow that changes what a test asserts.
//
//   node validate-tests.mjs [path ...]     # defaults to every test dir
//
// Errors: branching or looping inside a test body. Such a test asserts
// different things on different runs, so a pass means "one of several things
// held" and a failure does not say which. Also: one helper body copied into
// two spec files, under any name.
//
// Warnings: the same inside a module-level helper in a test file. Legal, and
// how a conditional assertion usually escapes an error — it moves one function
// out. Read each one and ask whether it drives the app or decides an assertion.
// Also: one helper name with different bodies, and weak assertions.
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

/**
 * Asserts that pass for almost any value. Each one is legal where "it exists"
 * is the whole contract, and weak where the test knows the exact value
 * (software_testing-100: written asserts observe less state than they can).
 * Reported, never failed: only a reader can tell which of the two it is.
 */
const WEAK_ASSERTIONS = [
    { pattern: /\.toBeDefined\(\)/g, name: 'toBeDefined()' },
    { pattern: /\.toBeTruthy\(\)/g, name: 'toBeTruthy()' },
    { pattern: /\.toBeFalsy\(\)/g, name: 'toBeFalsy()' },
    { pattern: /\bexpect\(\s*typeof\b/g, name: 'expect(typeof …)' },
    { pattern: /\.length\)\s*\.toBeGreaterThan\(\s*0\s*\)/g, name: 'length > 0' },
    { pattern: /\.to\.(?:be\.)?(?:ok|exist)\b/g, name: 'chai ok/exist' },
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
    const weak = [];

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
        for (const { pattern, name } of WEAK_ASSERTIONS) {
            for (const match of clean.slice(span.start, span.end).matchAll(pattern)) {
                weak.push(`${path}:${lineOf(clean, span.start + match.index)}: ${name}`);
            }
        }
    }

    for (const span of helpers) {
        if (tests.some(t => span.start > t.start && span.end < t.end)) continue;
        for (const hit of hitsIn(clean, span, [])) {
            warnings.push(`${path}:${hit.line}: ${hit.name} in a test-file helper (helper starts line ${span.line})`);
        }
    }

    return { failures, warnings, weak };
}

function testFilesUnder(path) {
    if (!statSync(path, { throwIfNoEntry: false })) return [];
    if (statSync(path).isFile()) return TEST_FILE.test(path) ? [path] : [];

    return readdirSync(path, { withFileTypes: true }).flatMap(entry =>
        entry.name === 'node_modules' ? [] : testFilesUnder(join(path, entry.name)),
    );
}

/**
 * Blanks comments but keeps string bodies, so two copies that differ only in a
 * literal stay different.
 *
 * ponytail: a regex literal holding a quote opens a false string; fine for
 * comparing top-level definitions, wrong for anything that needs positions.
 */
export function blankComments(source) {
    let out = '';
    let quote = null;

    for (let i = 0; i < source.length; i++) {
        const char = source[i];
        if (quote) {
            out += char;
            if (char === '\\') out += source[++i] ?? '';
            else if (char === quote) quote = null;
            continue;
        }
        if (char === '/' && source[i + 1] === '/') {
            const end = source.indexOf('\n', i);
            i = (end === -1 ? source.length : end) - 1;
            continue;
        }
        if (char === '/' && source[i + 1] === '*') {
            const end = source.indexOf('*/', i + 2);
            i = (end === -1 ? source.length : end + 2) - 1;
            continue;
        }
        if (char === '"' || char === "'" || char === '`') quote = char;
        out += char;
    }
    return out;
}

/**
 * End of a top-level `const` statement: a `;` or a line break at bracket depth
 * zero, unless the line plainly continues (`=`, `=>`, `,` or an open paren last).
 */
function statementEnd(source, from) {
    let depth = 0;
    for (let i = from; i < source.length; i++) {
        const char = source[i];
        if ('([{'.includes(char)) depth++;
        else if (')]}'.includes(char)) depth--;
        else if (depth === 0 && char === ';') return i;
        else if (depth === 0 && char === '\n' && !/[=>,(]\s*$/.test(source.slice(from, i))) return i;
    }
    return source.length;
}

const FUNCTION_VALUE = /^(?:async\s+)?(?:function\b|\w+\s*=>|\([^]*?\)\s*(?::[^=]+)?=>)/;
const STRING_VALUE = /^(['"`])(?:\\.|(?!\1)[^\\$])*\1\s*;?$/;

/**
 * The helpers and string constants defined at the top level of a spec file,
 * each with its body normalised: comments dropped, whitespace collapsed, its
 * own name replaced. Two definitions with the same `body` are the same code,
 * whatever each file calls it.
 *
 * Only those two kinds are compared, because only they carry their meaning in
 * their own text. `const bank = [...juniorQuestions, ...]` reads the same in
 * six bank tests and names six different banks through the imports, and
 * `createRequire(import.meta.url)` is boilerplate that never changes. Both
 * were in the name-matched report on 2026-11-01. `let` is per-file state.
 */
export function definitionsIn(source) {
    const clean = blankNoise(source);
    const definitions = [];

    const add = (name, kind, start, end) => {
        const body = blankComments(source.slice(start, end))
            .replace(/^export\s+/, '')
            .replace(new RegExp(`\\b${name}\\b`), '<name>')
            .replace(/\s+/g, ' ')
            .trim();
        definitions.push({ name, kind, body });
    };

    for (const match of clean.matchAll(/^(?:export\s+)?(?:async\s+)?function\s+(\w+)/gm)) {
        const span = bodyAfter(clean, afterParams(clean, match.index));
        if (span) add(match[1], 'function', match.index, span.end + 1);
    }
    for (const match of clean.matchAll(/^(?:export\s+)?const\s+(\w+)\s*(?::[^=\n]+)?=\s*/gm)) {
        const from = match.index + match[0].length;
        const end = statementEnd(clean, from);
        if (FUNCTION_VALUE.test(clean.slice(from, end).trim())) add(match[1], 'function', match.index, end);
        else if (STRING_VALUE.test(source.slice(from, end).trim())) add(match[1], 'string', match.index, end);
    }

    return definitions;
}

/**
 * The same helper body in two spec files, under any name.
 *
 * The cost of a copy is the change that reaches one copy and not the other
 * (code_quality-48). Comparing names got that wrong both ways: it failed
 * boilerplate that never changes and helpers that share only a name, which
 * QUIZ-054 could clear only by renaming, and a rename cleared a real copy just
 * as well. Comparing bodies catches the renamed copy and lets the rest through.
 */
export function duplicatedHelpers(byFile) {
    const copies = new Map();

    for (const [file, definitions] of byFile) {
        for (const { name, body } of definitions) {
            copies.set(body, [...(copies.get(body) ?? []), { file, name }]);
        }
    }

    return [...copies.values()]
        .filter(owners => new Set(owners.map(owner => owner.file)).size > 1)
        .map(owners => {
            const names = [...new Set(owners.map(owner => owner.name))].join(' / ');
            const files = owners.map(owner => owner.file).join(', ');
            return `${names}: same body in ${owners.length} spec files — ${files}`;
        });
}

/**
 * One helper name with different bodies in two spec files.
 *
 * Not a copy, so not a failure. It can be a copy that already drifted:
 * `sit` in requeue.test.js and returning-player.test.js both start a sitting
 * through the API, with different parameters. Read both, and move them to
 * support/ only if they must change together.
 */
export function sameNameHelpers(byFile) {
    const owners = new Map();

    for (const [file, definitions] of byFile) {
        for (const { name, kind, body } of definitions) {
            if (kind === 'function') owners.set(name, [...(owners.get(name) ?? []), { file, body }]);
        }
    }

    return [...owners]
        .filter(([, found]) => new Set(found.map(owner => owner.file)).size > 1)
        .filter(([, found]) => new Set(found.map(owner => owner.body)).size > 1)
        .map(([name, found]) => `${name}: different bodies in ${found.length} spec files — ${found.map(owner => owner.file).join(', ')}`);
}

export function main(argv) {
    const paths = argv.slice(2).length ? argv.slice(2) : DEFAULT_PATHS;
    const files = paths.flatMap(testFilesUnder);

    const failures = [];
    const warnings = [];
    const weak = [];
    const definitions = new Map();

    for (const file of files) {
        const path = relative(process.cwd(), file).replace(/\\/g, '/');
        const source = readFileSync(file, 'utf8');
        const result = checkFile(path, source);
        failures.push(...result.failures);
        warnings.push(...result.warnings);
        weak.push(...result.weak);
        definitions.set(path, definitionsIn(source));
    }

    const duplicates = duplicatedHelpers(definitions);
    const sameNames = sameNameHelpers(definitions);

    // Each list under its own heading, so no total adds two kinds of finding.
    const report = (heading, entries) => {
        if (!entries.length) return;
        console.log(`\n${heading} (${entries.length}):`);
        for (const entry of entries) console.log(`  ${entry}`);
    };

    console.log(`Test files: ${files.length}`);
    report('Warnings — control flow in a helper', warnings);
    report('Warnings — one helper name, different bodies', sameNames);
    report('Warnings — weak assertion inside a test', weak);
    report('Failures — copied helper', duplicates);
    report('Failures — control flow inside a test', failures);

    if (failures.length || duplicates.length) return 1;

    console.log('\nNo control flow inside a test body, and no copied helper.');
    return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
