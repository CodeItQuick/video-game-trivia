#!/usr/bin/env node
// Mirrors the backlog to GitHub issues, one way: the markdown is the source.
//
//   node sync-issues.mjs [folder] [--apply] [--only QUIZ-nnn] [--epic E75,E76] [--count N] [--window YYYY-MM-DD[..YYYY-MM-DD]] [--status-only | --close-only]
//
// Without --apply it prints what it would do and changes nothing. An open ticket
// with no issue gets one. A done or skipped ticket closes its open issue, with
// its Shipped or skip note as the comment. An open ticket reopens a closed issue.
// A finished ticket with no issue is left alone. Issues match tickets by the id
// at the start of the title, `QUIZ-886 · <title>`, and epics by `E75 · <name>`.
//
// An epic with an open ticket gets an issue of its own, and each new story is
// linked to it as a sub-issue. Each new issue goes on the Dev Drills project.
// --count N takes only the next N open tickets, in ticket order. --window puts
// those tickets and their epics in one date window, new issues and old ones
// alike, as the Start date and Target date fields.
//
// GitHub moves a ticket to In progress when a pull request links it, and it has no
// rule for the epic of the ticket. So each run also moves an epic from Todo or Next to
// In progress when one of its tickets is there. No epic moves back. --status-only
// does this and nothing else.
//
// An epic with no open ticket closes its open issue. --close-only closes the issues of
// finished tickets and epics, and does nothing else. It does not read the board, because the
// token of a GitHub workflow cannot. .github/workflows/close-issues.yml runs it on main.

import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { parseTickets, readFolder } from './validate-backlog.mjs';

const REPO = 'CodeItQuick/video-game-trivia';
// ponytail: ids of one project, read once with `gh project field-list 2 --owner CodeItQuick`.
// Look them up at run time if a second project is ever synced.
const PROJECT = {
    number: '2',
    owner: 'CodeItQuick',
    id: 'PVT_kwHOAJ0Ju84Bwojz',
    startField: 'PVTF_lAHOAJ0Ju84BwojzzhukCVc',
    endField: 'PVTF_lAHOAJ0Ju84BwojzzhukCVg',
    statusField: 'PVTSSF_lAHOAJ0Ju84BwojzzhukCGg',
    inProgress: '47fc9ee4',
};
const ADD_SUB_ISSUE = 'mutation($p:ID!,$c:ID!){addSubIssue(input:{issueId:$p,subIssueId:$c}){subIssue{number}}}';
const EPIC_COLOR = '5319E7';
const PROJECT_ITEM ='query($u:URI!){resource(url:$u){... on Issue{projectItems(first:20){nodes{id project{id}}}}}}';
const NOTE_START =/^\*\*(Shipped|Skipped)\b/;
const EPIC_HEADING = /^## (E\d+) — (.+?)\s*$/;

/** The epics of one backlog file, in file order. */
export function readEpics(text) {
    return text.split(/\r?\n/)
        .map(line => line.match(EPIC_HEADING))
        .filter(Boolean)
        .map(([, id, name]) => ({ id, name }));
}

/** The tickets of one backlog file, with the text an issue needs. */
export function readTickets(text) {
    const lines = text.split(/\r?\n/);

    return parseTickets(text).map(ticket => {
        let end = ticket.line;
        while (end < lines.length && !/^##/.test(lines[end])) end++;
        const body = lines.slice(ticket.line, end);

        const noteStart = body.findIndex(line => NOTE_START.test(line));
        let noteEnd = noteStart;
        while (noteStart >= 0 && noteEnd < body.length && body[noteEnd].trim() !== '') noteEnd++;

        const epic = lines.slice(0, ticket.line).findLast(line => EPIC_HEADING.test(line))?.match(EPIC_HEADING)[1];

        return {
            id: ticket.id,
            title: ticket.title,
            status: ticket.status,
            label: /^\*\*Type:\*\*\s*Bug\b/.test(body[0] ?? '') ? 'bug' : 'enhancement',
            body: body.join('\n').trim(),
            note: noteStart >= 0 ? body.slice(noteStart, noteEnd).join('\n') : '',
            ...(epic && { epic }),
        };
    });
}

/** The gh actions that bring the issues in line with the tickets. */
export function planSync(tickets, issues, epics = []) {
    const byId = new Map(issues.map(issue => [issue.title.split(' ')[0], issue]));
    const epicNames = new Map(epics.map(epic => [epic.id, epic.name]));
    const actions = [];

    for (const ticket of tickets) {
        const issue = byId.get(ticket.id);
        const isOpen = ticket.status === 'No';
        const hasEpic = epicNames.has(ticket.epic);
        const epicIssue = byId.get(ticket.epic);

        if (isOpen && !issue && hasEpic && !epicIssue && !actions.some(a => a.id === ticket.epic)) {
            const body = `Epic ${ticket.epic} in docs/backlog/. Its stories are the sub-issues of this issue.`;
            actions.push({
                action: 'create', id: ticket.epic, title: `${ticket.epic} · ${epicNames.get(ticket.epic)}`, body, label: 'enhancement',
                epic: ticket.epic, epicName: epicNames.get(ticket.epic),
            });
        }

        if (isOpen && !issue) {
            actions.push({
                action: 'create', id: ticket.id, title: `${ticket.id} · ${ticket.title}`, body: ticket.body, label: ticket.label,
                ...(hasEpic && { parent: ticket.epic }),
                ...(hasEpic && epicIssue && { parentNumber: epicIssue.number }),
                ...(hasEpic && { epic: ticket.epic, epicName: epicNames.get(ticket.epic) }),
            });
        } else if (isOpen && issue.state === 'CLOSED') {
            actions.push({ action: 'reopen', id: ticket.id, number: issue.number });
        } else if (!isOpen && issue?.state === 'OPEN') {
            const comment = ticket.note || `Marked ${ticket.status} in docs/backlog/.`;
            actions.push({ action: 'close', id: ticket.id, number: issue.number, comment });
        }
    }

    return actions;
}

/** Closes the open issue of each epic whose tickets are all finished. Give it every ticket of the backlog. */
export function planEpicCloses(tickets, issues) {
    const byEpic = Map.groupBy(tickets, ticket => ticket.epic);
    return issues
        .map(issue => ({ id: issue.title.split(' ')[0], ...issue }))
        .filter(({ id, state }) => state === 'OPEN' && byEpic.get(id)?.every(ticket => ticket.status !== 'No'))
        .map(({ id, number }) => ({ action: 'close', id, number, comment: `Each ticket of ${id} is done or skipped in docs/backlog/.` }));
}

/** Every finished ticket, so its issue can close, and the first `count` open tickets in order. */
export function lineUp(tickets, count) {
    let left = count;
    return tickets.filter(t => t.status !== 'No' || left-- > 0);
}

/** Puts every new issue in the window. */
export function schedule(actions, window) {
    return actions.map(a => (a.action === 'create' ? { ...a, start: window.start, end: window.end } : a));
}

/**
 * Moves the issue of each open ticket that already has one into the window, and
 * the issue of its epic before it. An epic that takes two days needs one window
 * over both days: a second run with another window moves the epic to that window.
 */
export function planDates(tickets, issues, window) {
    const byId = new Map(issues.map(issue => [issue.title.split(' ')[0], issue]));
    const ids = [...new Set(tickets.filter(t => t.status === 'No').flatMap(t => [t.epic, t.id]))];
    return ids
        .filter(id => byId.has(id))
        .map(id => ({ action: 'date', id, number: byId.get(id).number, start: window.start, end: window.end }));
}

/**
 * Moves each epic that waits, and that has a ticket in progress on the board, to In progress.
 * A Blocked epic is a decision of a person, so it stays.
 */
export function planStatus(tickets, items) {
    const byId = new Map(items.map(item => [item.title.split(' ')[0], item]));
    const started = tickets.filter(t => byId.get(t.id)?.status === 'In progress').map(t => t.epic);
    return [...new Set(started)]
        .map(id => ({ id, item: byId.get(id) }))
        .filter(({ item }) => item && [undefined, 'Todo', 'Next'].includes(item.status))
        .map(({ id, item }) => ({ action: 'start', id, item: item.id }));
}

/** Runs each action through gh. Returns the actions that failed. */
export function applySync(actions, gh, repo, project) {
    const created = new Map();
    const labelled = new Set();
    const failures = [];
    const nodeId = ref => gh(['issue', 'view', String(ref), '-R', repo, '--json', 'id', '--jq', '.id'], undefined).trim();
    // The project's auto-add workflow can take a new issue in before this does.
    // Then item-add refuses, and the item it made is looked up instead.
    const addToProject = url => {
        try {
            return gh(['project', 'item-add', project.number, '--owner', project.owner, '--url', url, '--format', 'json', '--jq', '.id'], undefined);
        } catch (error) {
            if (!/already exists/.test(error.message)) throw error;
            const jq = `.data.resource.projectItems.nodes[] | select(.project.id=="${project.id}") | .id`;
            return gh(['api', 'graphql', '-f', `query=${PROJECT_ITEM}`, '-f', `u=${url}`, '--jq', jq], undefined);
        }
    };

    const setDates = (item, a) => {
        gh(['project', 'item-edit', '--project-id', project.id, '--id', item, '--field-id', project.startField, '--date', a.start], undefined);
        gh(['project', 'item-edit', '--project-id', project.id, '--id', item, '--field-id', project.endField, '--date', a.end], undefined);
    };

    for (const a of actions) {
        try {
            if (a.action === 'create') {
                // --force updates a label that exists, so a rerun does not fail on it.
                if (a.epic && !labelled.has(a.epic)) {
                    gh(['label', 'create', a.epic, '-R', repo, '--description', a.epicName, '--color', EPIC_COLOR, '--force'], undefined);
                    labelled.add(a.epic);
                }
                const labels = ['--label', a.label, ...(a.epic ? ['--label', a.epic] : [])];
                const url = gh(['issue', 'create', '-R', repo, '--title', a.title, ...labels, '--body-file', '-'], a.body).trim();
                created.set(a.id, url);

                if (a.parent) {
                    const parent = nodeId(created.get(a.parent) ?? a.parentNumber);
                    gh(['api', 'graphql', '-f', `query=${ADD_SUB_ISSUE}`, '-f', `p=${parent}`, '-f', `c=${nodeId(url)}`], undefined);
                }

                const item = addToProject(url).trim();
                if (a.start) setDates(item, a);
            }
            if (a.action === 'date') setDates(addToProject(`https://github.com/${repo}/issues/${a.number}`).trim(), a);
            if (a.action === 'start') gh(['project', 'item-edit', '--project-id', project.id, '--id', a.item, '--field-id', project.statusField, '--single-select-option-id', project.inProgress], undefined);
            if (a.action === 'close') gh(['issue', 'close', String(a.number), '-R', repo, '--comment', a.comment], undefined);
            if (a.action === 'reopen') gh(['issue', 'reopen', String(a.number), '-R', repo], undefined);
        } catch (error) {
            failures.push({ id: a.id, error: error.message });
        }
    }

    return failures;
}

const runGh = (args, input) => execFileSync('gh', args, { input, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
const flag = (args, name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);

export function main(argv) {
    const args = argv.slice(2);
    const apply = args.includes('--apply');
    const only = flag(args, '--only');
    const epicIds = flag(args, '--epic')?.split(',');
    const count = flag(args, '--count');
    const [start, end] = flag(args, '--window')?.split('..') ?? [];
    const window = start && { start, end: end ?? start };
    const folder = args.find((arg, i) => !arg.startsWith('--') && !args[i - 1]?.startsWith('--')) ?? 'docs/backlog';

    const files = readFolder(folder);
    const epics = files.flatMap(file => readEpics(file.text));
    const all = files.flatMap(file => readTickets(file.text));
    const matching = all
        .filter(t => !only || t.id === only)
        .filter(t => !epicIds || epicIds.includes(t.epic));
    const tickets = count ? lineUp(matching, Number(count)) : matching;
    const issues = JSON.parse(runGh(['issue', 'list', '-R', REPO, '--state', 'all', '--limit', '5000', '--json', 'number,title,state']));
    const epicCloses = planEpicCloses(all, issues).filter(a => !only && (!epicIds || epicIds.includes(a.id)));
    const planned = [...planSync(tickets, issues, epics), ...epicCloses];
    const closeOnly = args.includes('--close-only');
    const board = closeOnly ? [] : JSON.parse(runGh(['project', 'item-list', PROJECT.number, '--owner', PROJECT.owner, '--limit', '5000', '--format', 'json'])).items;
    const statuses = planStatus(matching, board);
    const synced = window ? [...schedule(planned, window), ...planDates(tickets, issues, window)] : planned;
    const every = args.includes('--status-only') ? statuses : [...synced, ...statuses];
    const actions = closeOnly ? every.filter(a => a.action === 'close') : every;

    for (const a of actions) {
        const target = a.number ? ` #${a.number}` : '';
        const parent = a.parent ? ` under ${a.parent}` : '';
        const dates = a.start ? ` ${a.start}${a.end !== a.start ? ` to ${a.end}` : ''}` : '';
        console.log(`${a.action.padEnd(6)} ${a.id}${target}${parent}${dates}`);
    }
    console.log(`${actions.length} action(s)${apply ? '' : ' (dry run; pass --apply to run them)'}`);
    if (!apply) return 0;

    const failures = applySync(actions, runGh, REPO, PROJECT);
    for (const f of failures) console.error(`failed ${f.id}: ${f.error}`);
    return failures.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
