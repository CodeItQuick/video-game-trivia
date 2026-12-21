#!/usr/bin/env node
// Mirrors the backlog to GitHub issues, one way: the markdown is the source.
//
//   node sync-issues.mjs [folder] [--apply] [--only QUIZ-nnn] [--epic E75,E76] [--start YYYY-MM-DD]
//
// Without --apply it prints what it would do and changes nothing. An open ticket
// with no issue gets one. A done or skipped ticket closes its open issue, with
// its Shipped or skip note as the comment. An open ticket reopens a closed issue.
// A finished ticket with no issue is left alone. Issues match tickets by the id
// at the start of the title, `QUIZ-886 · <title>`, and epics by `E75 · <name>`.
//
// An epic with an open ticket gets an issue of its own, and each new story is
// linked to it as a sub-issue. Each new issue goes on the Dev Drills project.
// With --start, each new story gets one day in ticket order, and each new epic
// spans the days of its stories, as the Start date and Target date fields.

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
};
const ADD_SUB_ISSUE = 'mutation($p:ID!,$c:ID!){addSubIssue(input:{issueId:$p,subIssueId:$c}){subIssue{number}}}';
const PROJECT_ITEM = 'query($u:URI!){resource(url:$u){... on Issue{projectItems(first:20){nodes{id project{id}}}}}}';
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
            actions.push({ action: 'create', id: ticket.epic, title: `${ticket.epic} · ${epicNames.get(ticket.epic)}`, body, label: 'enhancement' });
        }

        if (isOpen && !issue) {
            actions.push({
                action: 'create', id: ticket.id, title: `${ticket.id} · ${ticket.title}`, body: ticket.body, label: ticket.label,
                ...(hasEpic && { parent: ticket.epic }),
                ...(hasEpic && epicIssue && { parentNumber: epicIssue.number }),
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

const addDays = (date, days) => new Date(Date.parse(`${date}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

/** Gives each new story one day from `start`, in order, and each new epic the span of its stories. */
export function schedule(actions, start) {
    let day = 0;
    const dated = actions.map(a => (a.action === 'create' && a.parent ? { ...a, start: addDays(start, day), end: addDays(start, day++) } : a));

    return dated.map(a => {
        const stories = dated.filter(s => s.parent === a.id);
        if (a.action !== 'create' || stories.length === 0) return a;
        return { ...a, start: stories[0].start, end: stories.at(-1).end };
    });
}

/** Runs each action through gh. Returns the actions that failed. */
export function applySync(actions, gh, repo, project) {
    const created = new Map();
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

    for (const a of actions) {
        try {
            if (a.action === 'create') {
                const url = gh(['issue', 'create', '-R', repo, '--title', a.title, '--label', a.label, '--body-file', '-'], a.body).trim();
                created.set(a.id, url);

                if (a.parent) {
                    const parent = nodeId(created.get(a.parent) ?? a.parentNumber);
                    gh(['api', 'graphql', '-f', `query=${ADD_SUB_ISSUE}`, '-f', `p=${parent}`, '-f', `c=${nodeId(url)}`], undefined);
                }

                const item = addToProject(url).trim();
                if (a.start) {
                    gh(['project', 'item-edit', '--project-id', project.id, '--id', item, '--field-id', project.startField, '--date', a.start], undefined);
                    gh(['project', 'item-edit', '--project-id', project.id, '--id', item, '--field-id', project.endField, '--date', a.end], undefined);
                }
            }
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
    const start = flag(args, '--start');
    const folder = args.find((arg, i) => !arg.startsWith('--') && !args[i - 1]?.startsWith('--')) ?? 'docs/backlog';

    const files = readFolder(folder);
    const epics = files.flatMap(file => readEpics(file.text));
    const tickets = files.flatMap(file => readTickets(file.text))
        .filter(t => !only || t.id === only)
        .filter(t => !epicIds || epicIds.includes(t.epic));
    const issues = JSON.parse(runGh(['issue', 'list', '-R', REPO, '--state', 'all', '--limit', '5000', '--json', 'number,title,state']));
    const planned = planSync(tickets, issues, epics);
    const actions = start ? schedule(planned, start) : planned;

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
