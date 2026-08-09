#!/usr/bin/env node
// Parses and checks a practice-evidence ledger produced by the
// evidence-based-practice-questions skill. See references/ledger-template.md
// for the format and references/grading-rubric.md for the grades.
//
// Usage: node validate-ledger.mjs <ledger.md> [--bank-dir domain/src/<area>_questions]
// Exits non-zero if any check fails.

export const GRADES = new Set([
    'strong', 'moderate', 'contested', 'folklore', 'unsupported', 'retired',
]);

export const ROLES = new Set(['key', 'd', 'distractor']);

// Grades permitted to back a keyed or partial-credit answer.
export const KEYABLE = new Set(['strong', 'moderate']);

const EMPTY_CELL = /^(—|-|)$/;

/**
 * Splits the document into `## Heading` sections, lower-cased. A `###`
 * subheading stays inside its parent section, which is how the query list
 * rides along with the research log.
 */
function sections(text) {
    const found = {};
    let current = null;
    for (const line of text.split('\n')) {
        const heading = line.match(/^##\s+(.+?)\s*$/);
        if (heading) {
            current = heading[1].toLowerCase();
            found[current] = [];
            continue;
        }
        if (current) found[current].push(line);
    }
    return found;
}

/** Markdown table rows as cell arrays, with the `|---|` separator dropped. */
function tableRows(lines = []) {
    return lines
        .filter(line => line.trim().startsWith('|'))
        .map(line =>
            line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim()),
        )
        .filter(cells => !cells.every(cell => /^:?-+:?$/.test(cell)));
}

function parseQuestionRef(raw) {
    const match = raw.match(/^([\w.-]+)#(\d+):(\w+)$/);
    if (!match) return { raw, malformed: true };
    return { file: match[1], index: Number(match[2]), role: match[3], raw };
}

function parseClaims(lines) {
    const [, ...body] = tableRows(lines);
    return body.map(cells => {
        const [id = '', claim = '', grade = '', boundary = '', sources = '', questions = ''] = cells;
        return {
            id,
            claim,
            grade,
            boundary: EMPTY_CELL.test(boundary) ? '' : boundary,
            sources: [...sources.matchAll(/\[(\d+)\]/g)].map(m => Number(m[1])),
            questions: questions
                .split(',')
                .map(ref => ref.trim().replace(/`/g, ''))
                .filter(ref => !EMPTY_CELL.test(ref))
                .map(parseQuestionRef),
        };
    });
}

function parseLog(lines) {
    const [, ...body] = tableRows(lines);
    return body.map(([pass = '', date = '', level = '', queries = '', added = ''] = []) => ({
        pass: Number(pass),
        date,
        level,
        queries: Number(queries),
        added,
    }));
}

/** Verbatim queries are the backticked bullets inside the research log. */
function parseQueries(lines = []) {
    return lines
        .map(line => line.match(/^-\s+`(.+)`\s*$/))
        .filter(Boolean)
        .map(match => match[1]);
}

function parseSources(lines = []) {
    return lines
        .map(line => line.match(/^(\d+)\.\s+\S/))
        .filter(Boolean)
        .map(match => Number(match[1]));
}

function field(text, name) {
    const match = text.match(new RegExp(`^-\\s+\\*\\*${name}:\\*\\*\\s*(.+?)\\s*$`, 'm'));
    return match ? match[1].replace(/`/g, '').trim() : '';
}

export function parseLedger(text) {
    const found = sections(text);
    return {
        area: field(text, 'Area'),
        maturity: field(text, 'Maturity'),
        claims: parseClaims(found['claims ledger'] ?? []),
        log: parseLog(found['research log'] ?? []),
        queries: parseQueries(found['research log'] ?? []),
        sources: parseSources(found['sources'] ?? []),
    };
}