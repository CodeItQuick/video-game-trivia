"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FENCE = exports.BLOCK_LABELS = void 0;
exports.setupParts = setupParts;
/**
The languages that a block of a setup can name, with the label that a screen reader says. QUIZ-1344.
*/
exports.BLOCK_LABELS = {
    javascript: 'Code, JavaScript',
    typescript: 'Code, TypeScript',
    python: 'Code, Python',
    java: 'Code, Java',
    c: 'Code, C',
    sql: 'Code, SQL',
    html: 'Code, HTML',
    css: 'Code, CSS',
    bash: 'Commands, Bash',
    dockerfile: 'Dockerfile',
    json: 'JSON',
    yaml: 'YAML',
    diff: 'Diff',
    log: 'Log',
};
exports.FENCE = '```';
const BLOCK = String.raw `${exports.FENCE}(?<language>${Object.keys(exports.BLOCK_LABELS).join('|')})\n(?<block>[^]*?)\n${exports.FENCE}`;
// The header, the line `| --- | --- |` and one row or more. QUIZ-1345.
const TABLE = String.raw `(?<table>\|.*\|\n\|(?: *-+ *\|)+(?:\n\|.*\|)+)`;
const LIST = String.raw `(?<list>1\. .+(?:\n\d+\. .+)+)`;
const STRUCTURE = new RegExp(`^(?:${BLOCK}|${TABLE}|${LIST})$`, 'gm');
// ponytail: a cell cannot hold a `|`. Read `\|` when a question needs one.
const cellsOf = (row) => row.slice(1, -1).split('|').map(cell => cell.trim());
function tableOf(text) {
    const [header = [], ...others] = text.split('\n').map(row => cellsOf(row));
    const isEven = others.every(row => row.length === header.length);
    return isEven ? { kind: 'table', header, rows: others.slice(1) } : { kind: 'text', text };
}
function listOf(text) {
    const lines = text.split('\n');
    const isInOrder = lines.every((line, index) => line.startsWith(`${index + 1}. `));
    return isInOrder ? { kind: 'list', items: lines.map(line => line.slice(line.indexOf(' ') + 1)) } : { kind: 'text', text };
}
function structureOf({ language, block, table, list }) {
    if (table !== undefined) {
        return tableOf(table);
    }
    if (list !== undefined) {
        return listOf(list);
    }
    return { kind: 'block', text: block, language: language };
}
/**
The text, the blocks, the tables and the lists of a setup, in their order. One that this function
cannot read stays in the text: a block with no known language or no end, a table with an uneven row,
a list with a wrong number. The app then shows it as text, and
`domain/scripts/checks/setup-check.ts` fails the build.
*/
function setupParts(setup) {
    const parts = [];
    let end = 0;
    for (const match of setup.matchAll(STRUCTURE)) {
        parts.push({ kind: 'text', text: setup.slice(end, match.index).trim() }, structureOf(match.groups));
        end = match.index + match[0].length;
    }
    parts.push({ kind: 'text', text: setup.slice(end).trim() });
    return parts.filter(part => part.kind !== 'text' || part.text !== '');
}
