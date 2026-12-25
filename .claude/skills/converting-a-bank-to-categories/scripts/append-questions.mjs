#!/usr/bin/env node
// Appends a round's questions to the end of each tier file and writes their
// ledger references by index. QUIZ-265.
//
//   node append-questions.mjs <bank-dir> <ledger.md> <batch.json> [--apply]
//
// batch.json is an array of { file, claim?, distractor?, question }, where `file`
// is the tier file name, `claim` the ledger id it keys, `distractor` an optional
// folklore id one wrong answer encodes,
// and `question` is a RawQuestion object, which is written with all its fields. A
// question with no claim gets no reference. Every stem is checked against every bank under
// domain/src before anything is written, and one collision refuses the whole
// batch: generate-citations.mjs keys the citations file by stem text, so a
// shared stem makes a citation ambiguous (QUIZ-247). Appending, never
// inserting, keeps every existing reference index true (QUIZ-226).
//
// Without --apply the script reports what it would do and writes nothing.

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const STEM = /question:\s*'((?:[^'\\]|\\.)*)'/g;
const unescape = s => s.replace(/\\'/g, "'").replace(/\\"/g, '"');
// JSON escapes a backslash and a line break as a JavaScript string does. Only the quotes differ.
const quoted = s => `'${JSON.stringify(s).slice(1, -1).replaceAll('\\"', '"').replaceAll("'", "\\'")}'`;

/** The stems as generate-citations.mjs finds them: only in single quotes. */
export const stemsOf = src => [...src.matchAll(STEM)].map(m => unescape(m[1]));

/** Each stem of each bank with its file, apart from the file `except`, such as agile-questions/coach.ts. */
export function allStems(questionsRoot, except) {
    const owners = new Map();
    for (const dir of readdirSync(questionsRoot).filter(d => d.endsWith('-questions'))) {
        for (const file of readdirSync(join(questionsRoot, dir)).filter(f => f.endsWith('.ts'))) {
            if (`${dir}/${file}` === except) continue;
            for (const stem of stemsOf(readFileSync(join(questionsRoot, dir, file), 'utf8'))) owners.set(stem, `${dir}/${file}`);
        }
    }
    return owners;
}

/** The source text of a value of a bank. A list of texts stays on one line. A text with a block
 * is a list of its lines, so that a person can read it. QUIZ-1344. */
function render(value, indent) {
    if (typeof value === 'string' && value.includes('\n')) return `[\n${value.split('\n').map(line => `${indent}    ${quoted(line)},\n`).join('')}${indent}].join('\\n')`;
    if (typeof value === 'string') return quoted(value);
    if (typeof value !== 'object' || value === null) return String(value);
    if (Array.isArray(value) && value.every(one => typeof one === 'string')) return `[${value.map(quoted).join(', ')}]`;
    const inner = `${indent}    `;
    const [open, close, entries] = Array.isArray(value)
        ? ['[', ']', value.map(one => render(one, inner))]
        : ['{', '}', Object.entries(value).filter(([, one]) => one !== undefined).map(([key, one]) => `${key}: ${render(one, inner)}`)];
    return [open, ...entries.map(entry => `${inner}${entry},`), `${indent}${close}`].join('\n');
}

export const renderQuestion = question => `    ${render(question, '    ')},`;

function addReference(ledgerText, claimId, ref) {
    const nl = ledgerText.includes('\r\n') ? '\r\n' : '\n';
    const lines = ledgerText.split(nl);
    const i = lines.findIndex(l => l.startsWith(`| ${claimId} |`));
    if (i < 0) throw new Error(`${claimId} is not in the ledger`);
    const cells = lines[i].split('|');
    const last = cells.length - 2;
    const current = cells[last].trim();
    cells[last] = current === '—' || current === '' ? ` \`${ref}\` ` : ` ${current}, \`${ref}\` `;
    lines[i] = cells.join('|');
    return lines.join(nl);
}

function main(argv) {
    const apply = argv.includes('--apply');
    const [bankDir, ledgerPath, batchPath] = argv.filter(a => !a.startsWith('--'));
    if (!bankDir || !ledgerPath || !batchPath) {
        console.error('usage: append-questions.mjs <bank-dir> <ledger.md> <batch.json> [--apply]');
        process.exit(2);
    }
    const batch = JSON.parse(readFileSync(batchPath, 'utf8'));
    const questionsRoot = resolve(bankDir, '..');
    const owners = allStems(questionsRoot);

    const collisions = [];
    const seen = new Set();
    for (const entry of batch) {
        const stem = entry.question.question;
        if (owners.has(stem)) collisions.push(`"${stem}" is already in ${owners.get(stem)}`);
        else if (seen.has(stem)) collisions.push(`"${stem}" appears twice in the batch`);
        seen.add(stem);
        for (const k of ['a', 'b', 'c', 'e']) {
            if (typeof entry.question[k] !== 'string') collisions.push(`"${stem}" has no option ${k}`);
        }
        if (!existsSync(join(bankDir, entry.file))) collisions.push(`${entry.file} is not in ${bankDir}`);
    }
    if (collisions.length) {
        console.error(`Refused: ${collisions.length} problem(s)\n  ${collisions.join('\n  ')}`);
        process.exit(1);
    }

    const byFile = new Map();
    for (const entry of batch) {
        if (!byFile.has(entry.file)) byFile.set(entry.file, []);
        byFile.get(entry.file).push(entry);
    }

    let ledger = readFileSync(ledgerPath, 'utf8');
    const report = [];
    for (const [file, entries] of byFile) {
        const path = join(bankDir, file);
        let src = readFileSync(path, 'utf8');
        const nl = src.includes('\r\n') ? '\r\n' : '\n';
        let index = [...src.matchAll(STEM)].length;
        const close = src.lastIndexOf(`${nl}];`);
        if (close < 0) throw new Error(`${file}: no closing ]; found`);
        const rendered = entries.map(e => renderQuestion(e.question).replace(/\n/g, nl)).join(nl);
        // The old last element may close with `}` and no comma.
        const head = src.slice(0, close).replace(/}\s*$/, '},');
        src = `${head}${nl}${rendered}${src.slice(close)}`;
        for (const entry of entries) {
            index += 1;
            const ref = `${basename(file)}#${index}:key`;
            if (entry.claim) ledger = addReference(ledger, entry.claim, ref);
            if (entry.distractor) ledger = addReference(ledger, entry.distractor, `${basename(file)}#${index}:distractor`);
            report.push(`${ref} -> ${entry.claim ?? 'no claim'}${entry.distractor ? ` (distractor ${entry.distractor})` : ''}`);
        }
        if (apply) writeFileSync(path, src);
    }
    if (apply) writeFileSync(ledgerPath, ledger);
    console.log(`${apply ? 'Appended' : 'Would append'} ${batch.length} question(s) across ${byFile.size} file(s)`);
    for (const line of report) console.log(`  ${line}`);
    if (!apply) console.log('Dry run. Pass --apply to write.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
