#!/usr/bin/env node
// Checks the backlog's internal consistency: every ticket appears in both the
// body and the summary table of its file, with the same status, and every
// dependency resolves, in the same file or another one.
//
//   node validate-backlog.mjs [folder-or-file]
//
// Run it from the repository root. A folder is read as one backlog: every .md
// file in it except README.md, which is the index of epics.
//
// It cannot check a status against the code — that is the judgment half, and it
// is where the backlog actually goes wrong. This only catches the half that is
// countable: a ticket updated in one place and not the other.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const POINTER_FILE = 'jira.md';
const EPIC_HEADING = /^## (E\d+) — /;
const TICKET_HEADING = /^### (QUIZ-\d{3,}) · (.+?)\s*$/;
const META_LINE = /^\*\*Type:\*\*/;
const STATUS_FIELD = /\*\*Status:\*\*\s*(?:[^\s|]+\s*)?(Done|Skipped)/i;
const DEPENDS_LINE = /^\*\*Depends on:\*\*\s*(.+?)\s*$/;
const TABLE_ROW = /^\|\s*(QUIZ-\d{3,})\s*\|(.+)\|\s*$/;

/** The body tickets: id, title, declared status, dependencies. */
export function parseTickets(text) {
    const lines = text.split(/\r?\n/);
    const tickets = [];

    for (let i = 0; i < lines.length; i++) {
        const heading = lines[i].match(TICKET_HEADING);
        if (!heading) continue;

        const [, id, title] = heading;
        const ticket = { id, title, status: 'No', dependsOn: [], line: i + 1, hasShipped: false };

        // Metadata sits in the two lines under the heading; the Shipped note,
        // where present, is anywhere before the next ticket.
        for (let j = i + 1; j < lines.length; j++) {
            if (TICKET_HEADING.test(lines[j])) break;
            if (/^## /.test(lines[j])) break;

            if (META_LINE.test(lines[j])) {
                const status = lines[j].match(STATUS_FIELD);
                if (status) ticket.status = status[1][0].toUpperCase() + status[1].slice(1).toLowerCase();
            }
            const depends = lines[j].match(DEPENDS_LINE);
            if (depends) {
                ticket.dependsOn = [...depends[1].matchAll(/QUIZ-\d{3,}/g)].map(m => m[0]);
            }
            if (/^\*\*Shipped:\*\*/.test(lines[j])) ticket.hasShipped = true;
        }

        tickets.push(ticket);
    }

    return tickets;
}

/** The summary table rows: id and the Complete? cell. */
export function parseTable(text) {
    const rows = [];

    for (const line of text.split(/\r?\n/)) {
        const match = line.match(TABLE_ROW);
        if (!match) continue;

        const cells = match[2].split('|').map(cell => cell.trim());
        rows.push({ id: match[1], complete: cells[cells.length - 1] ?? '', cellCount: cells.length });
    }

    return rows;
}

/**
 * The shape of a layer split: a ticket that exactly one other ticket depends
 * on, and that depends on nothing itself. That is the bank-then-quiz,
 * schema-then-endpoint pattern, where the first half can only be verified by
 * building the second.
 *
 * It is a warning, not a failure — the shape is suggestive, not conclusive.
 * And it misses the other common case entirely: an activity split whose halves
 * both have several dependents (QUIZ-026/027) looks perfectly normal here.
 * Only the value test in the skill catches that one.
 */
export function layerSplitWarnings(tickets) {
    const dependents = new Map();
    for (const ticket of tickets) {
        for (const dependency of ticket.dependsOn) {
            dependents.set(dependency, [...(dependents.get(dependency) ?? []), ticket.id]);
        }
    }

    return tickets
        .filter(ticket => ticket.dependsOn.length === 0 && (dependents.get(ticket.id) ?? []).length === 1)
        .map(ticket =>
            `${ticket.id}: only ${dependents.get(ticket.id)[0]} depends on this, and it depends on nothing — ` +
            `possible layer split, check it delivers something usable alone`,
        );
}

/** Body status maps onto the table's Complete? column. */
function expectedCell(status) {
    if (status === 'Done') return 'Yes';
    if (status === 'Skipped') return 'Skipped';
    return 'No';
}

export function checkBacklog(text) {
    return checkParsed(parseTickets(text), parseTable(text));
}

/** A folder of backlog files as [{ name, text }]. README.md is the index, not a backlog file. */
export function readFolder(path) {
    return readdirSync(path)
        .filter(name => name.endsWith('.md') && name !== 'README.md')
        .sort()
        .map(name => ({ name, text: readFileSync(join(path, name), 'utf8') }));
}

/**
 * The checks of one file, run across all the files, plus the three that only a
 * folder can fail: a ticket whose summary row is in another file, an epic that
 * the README index does not map to its file, and a ticket filed in the pointer
 * file that the old single backlog left behind.
 */
export function checkFolder(files, readme = '', pointer = '') {
    const parsed = files.map(({ name, text }) => ({
        name,
        text,
        tickets: parseTickets(text).map(ticket => ({ ...ticket, file: name })),
        rows: parseTable(text),
    }));
    const result = checkParsed(parsed.flatMap(file => file.tickets), parsed.flatMap(file => file.rows));

    const rowFile = new Map();
    for (const { name, rows } of parsed) for (const row of rows) rowFile.set(row.id, name);

    const indexLines = readme.split(/\r?\n/);
    for (const { name, text, tickets } of parsed) {
        for (const ticket of tickets) {
            if (rowFile.has(ticket.id) && rowFile.get(ticket.id) !== name) {
                result.failures.push(`${ticket.id}: ticket is in ${name}, summary row is in ${rowFile.get(ticket.id)}`);
            }
        }
        for (const line of text.split(/\r?\n/)) {
            const epic = line.match(EPIC_HEADING);
            if (epic && !indexLines.some(row => row.startsWith(`| ${epic[1]} |`) && row.includes(name))) {
                result.failures.push(`${epic[1]}: no README.md row names ${name} as its file`);
            }
        }
    }

    if (pointer.split(/\r?\n/).some(line => TICKET_HEADING.test(line))) {
        result.failures.push(`${POINTER_FILE}: holds a ticket, but it is only a pointer. File the ticket in the backlog folder`);
    }

    return result;
}

function checkParsed(tickets, rows) {
    const failures = [];
    const warnings = [];
    const where = ticket => (ticket.file ? `${ticket.file}:${ticket.line}` : `line ${ticket.line}`);

    const byId = new Map();
    for (const ticket of tickets) {
        if (byId.has(ticket.id)) {
            failures.push(`${ticket.id}: defined twice (${where(byId.get(ticket.id))} and ${where(ticket)})`);
        }
        byId.set(ticket.id, ticket);
    }

    const rowById = new Map();
    for (const row of rows) {
        if (rowById.has(row.id)) failures.push(`${row.id}: two summary-table rows`);
        rowById.set(row.id, row);

        if (row.cellCount !== 4) {
            failures.push(`${row.id}: summary row has ${row.cellCount} cells after the ID, expected 4`);
        }
    }

    for (const ticket of tickets) {
        const row = rowById.get(ticket.id);
        if (!row) {
            failures.push(`${ticket.id}: has a ticket but no summary-table row`);
            continue;
        }

        const expected = expectedCell(ticket.status);
        if (row.complete !== expected) {
            failures.push(
                `${ticket.id}: ticket says ${ticket.status === 'No' ? 'open' : ticket.status}, ` +
                `table says "${row.complete}" (expected "${expected}")`,
            );
        }

        for (const dependency of ticket.dependsOn) {
            if (!byId.has(dependency)) {
                failures.push(`${ticket.id}: depends on ${dependency}, which has no ticket`);
            }
        }

        if (ticket.status === 'Done' && !ticket.hasShipped) {
            warnings.push(`${ticket.id}: done, but records no **Shipped:** note saying what landed`);
        }
    }

    for (const row of rows) {
        if (!byId.has(row.id)) failures.push(`${row.id}: in the summary table with no ticket above`);
    }

    warnings.push(...layerSplitWarnings(tickets));

    return { failures, warnings, tickets, rows };
}

/** The next free id, so a new ticket does not reuse or skip one. */
export function nextId(tickets) {
    const highest = tickets.reduce((max, t) => Math.max(max, Number(t.id.slice(5))), 0);
    return `QUIZ-${String(highest + 1).padStart(3, '0')}`;
}

export function main(argv) {
    const path = argv[2] ?? 'docs/backlog';
    const read = file => (existsSync(file) ? readFileSync(file, 'utf8') : '');
    const { failures, warnings, tickets } = statSync(path).isDirectory()
        ? checkFolder(readFolder(path), read(join(path, 'README.md')), read(POINTER_FILE))
        : checkBacklog(readFileSync(path, 'utf8'));

    const counts = { Done: 0, Skipped: 0, No: 0 };
    for (const ticket of tickets) counts[ticket.status]++;

    console.log(`Backlog: ${path}`);
    console.log(`Tickets: ${tickets.length}   done ${counts.Done}   skipped ${counts.Skipped}   open ${counts.No}`);
    console.log(`Next free id: ${nextId(tickets)}`);

    if (warnings.length) {
        console.log(`\nWarnings (${warnings.length}):`);
        for (const warning of warnings) console.log(`  ${warning}`);
    }
    if (failures.length) {
        console.log(`\nFailures (${failures.length}):`);
        for (const failure of failures) console.log(`  ${failure}`);
        return 1;
    }

    console.log('\nBacklog is internally consistent.');
    console.log('This says nothing about whether a status matches the code. Check that by hand.');
    return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
