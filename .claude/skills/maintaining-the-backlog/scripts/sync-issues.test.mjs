import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readTickets, readEpics, planSync, schedule, applySync } from './sync-issues.mjs';

const BACKLOG = `## E1 — Bug Fixes

### QUIZ-886 · The test fails on some draws
**Type:** Bug | **Priority:** P3
**Discovered by:** a test run.

The cost: a red suite.

### QUIZ-887 · Add a timer
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-29. The timer is in \`game.ts\`.

### QUIZ-888 · Draw a chart
**Type:** Feature | **Priority:** P3 | **Status:** ⏭️ Skipped

**Skipped 2026-11-08, before any work started.** Nobody reaches the page.
Revisit when a page links to it.

Old text.

## Summary Table
`;

const open = { id: 'QUIZ-886', title: 'The test fails on some draws', status: 'No', label: 'bug', body: 'body', note: '' };
const done = { id: 'QUIZ-887', title: 'Add a timer', status: 'Done', label: 'enhancement', body: 'body', note: '**Shipped:** 2026-11-29.' };
const skipped = { id: 'QUIZ-888', title: 'Draw a chart', status: 'Skipped', label: 'enhancement', body: 'body', note: '**Skipped 2026-11-08.** Nobody reaches it.' };

test('readTickets takes the body of an open ticket up to the next ticket', () => {
    const [ticket] = readTickets(BACKLOG);

    assert.deepEqual(ticket, {
        id: 'QUIZ-886',
        title: 'The test fails on some draws',
        status: 'No',
        label: 'bug',
        body: '**Type:** Bug | **Priority:** P3\n**Discovered by:** a test run.\n\nThe cost: a red suite.',
        note: '',
        epic: 'E1',
    });
});

test('readEpics takes the id and name of each epic heading', () => {
    assert.deepEqual(readEpics(BACKLOG), [{ id: 'E1', name: 'Bug Fixes' }]);
});

test('readTickets takes the Shipped line as the note of a done ticket', () => {
    const ticket = readTickets(BACKLOG)[1];

    assert.equal(ticket.note, '**Shipped:** 2026-11-29. The timer is in `game.ts`.');
});

test('readTickets takes the skip paragraph as the note of a skipped ticket', () => {
    const ticket = readTickets(BACKLOG)[2];

    assert.equal(ticket.note, '**Skipped 2026-11-08, before any work started.** Nobody reaches the page.\nRevisit when a page links to it.');
});

test('planSync creates an issue for an open ticket with no issue', () => {
    const actions = planSync([open], []);

    assert.deepEqual(actions, [
        { action: 'create', id: 'QUIZ-886', title: 'QUIZ-886 · The test fails on some draws', body: 'body', label: 'bug' },
    ]);
});

test('planSync does nothing when an open ticket has an open issue', () => {
    const actions = planSync([open], [{ number: 4, title: 'QUIZ-886 · The test fails on some draws', state: 'OPEN' }]);

    assert.deepEqual(actions, []);
});

test('planSync closes the open issue of a done ticket with its Shipped note', () => {
    const actions = planSync([done], [{ number: 5, title: 'QUIZ-887 · Add a timer', state: 'OPEN' }]);

    assert.deepEqual(actions, [{ action: 'close', id: 'QUIZ-887', number: 5, comment: '**Shipped:** 2026-11-29.' }]);
});

test('planSync closes the open issue of a skipped ticket with its skip note', () => {
    const actions = planSync([skipped], [{ number: 6, title: 'QUIZ-888 · Draw a chart', state: 'OPEN' }]);

    assert.deepEqual(actions, [{ action: 'close', id: 'QUIZ-888', number: 6, comment: '**Skipped 2026-11-08.** Nobody reaches it.' }]);
});

test('planSync creates no issue for a done ticket with no issue', () => {
    const actions = planSync([done], []);

    assert.deepEqual(actions, []);
});

test('planSync reopens the closed issue of an open ticket', () => {
    const actions = planSync([open], [{ number: 4, title: 'QUIZ-886 · The test fails on some draws', state: 'CLOSED' }]);

    assert.deepEqual(actions, [{ action: 'reopen', id: 'QUIZ-886', number: 4 }]);
});

test('planSync matches an issue to a ticket on the whole id', () => {
    const actions = planSync([open], [{ number: 9, title: 'QUIZ-88 · Something else', state: 'OPEN' }]);

    assert.deepEqual(actions, [
        { action: 'create', id: 'QUIZ-886', title: 'QUIZ-886 · The test fails on some draws', body: 'body', label: 'bug' },
    ]);
});

const EPIC_BODY = 'Epic E1 in docs/backlog/. Its stories are the sub-issues of this issue.';

test('planSync creates the epic issue before the first open story of the epic', () => {
    const actions = planSync([{ ...open, epic: 'E1' }], [], [{ id: 'E1', name: 'Bug Fixes' }]);

    assert.deepEqual(actions, [
        { action: 'create', id: 'E1', title: 'E1 · Bug Fixes', body: EPIC_BODY, label: 'enhancement' },
        { action: 'create', id: 'QUIZ-886', title: 'QUIZ-886 · The test fails on some draws', body: 'body', label: 'bug', parent: 'E1' },
    ]);
});

test('planSync links a new story to the epic issue that exists', () => {
    const actions = planSync([{ ...open, epic: 'E1' }], [{ number: 61, title: 'E1 · Bug Fixes', state: 'OPEN' }], [{ id: 'E1', name: 'Bug Fixes' }]);

    assert.deepEqual(actions, [
        { action: 'create', id: 'QUIZ-886', title: 'QUIZ-886 · The test fails on some draws', body: 'body', label: 'bug', parent: 'E1', parentNumber: 61 },
    ]);
});

test('planSync creates no epic issue for an epic with no open ticket', () => {
    const actions = planSync([{ ...done, epic: 'E1' }], [], [{ id: 'E1', name: 'Bug Fixes' }]);

    assert.deepEqual(actions, []);
});

test('schedule gives each new story one day in order and each epic the days of its stories', () => {
    const actions = schedule([
        { action: 'create', id: 'E1' },
        { action: 'create', id: 'QUIZ-001', parent: 'E1' },
        { action: 'create', id: 'QUIZ-002', parent: 'E1' },
        { action: 'create', id: 'E2' },
        { action: 'create', id: 'QUIZ-003', parent: 'E2' },
        { action: 'close', id: 'QUIZ-004', number: 5, comment: 'C' },
    ], '2026-12-31');

    assert.deepEqual(actions, [
        { action: 'create', id: 'E1', start: '2026-12-31', end: '2027-01-01' },
        { action: 'create', id: 'QUIZ-001', parent: 'E1', start: '2026-12-31', end: '2026-12-31' },
        { action: 'create', id: 'QUIZ-002', parent: 'E1', start: '2027-01-01', end: '2027-01-01' },
        { action: 'create', id: 'E2', start: '2027-01-02', end: '2027-01-02' },
        { action: 'create', id: 'QUIZ-003', parent: 'E2', start: '2027-01-02', end: '2027-01-02' },
        { action: 'close', id: 'QUIZ-004', number: 5, comment: 'C' },
    ]);
});

const PROJECT = { number: '2', owner: 'owner', id: 'PVT', startField: 'START', endField: 'END' };

test('applySync sends each action to gh as an argument list', () => {
    const calls = [];
    const replies = ['https://x/issues/9', 'ITEM9'];
    const gh = (args, input) => {
        calls.push({ args, input });
        return replies.shift();
    };

    applySync([
        { action: 'create', id: 'QUIZ-886', title: 'QUIZ-886 · T', body: 'B', label: 'bug' },
        { action: 'close', id: 'QUIZ-887', number: 5, comment: 'C' },
        { action: 'reopen', id: 'QUIZ-888', number: 6 },
    ], gh, 'owner/repo', PROJECT);

    assert.deepEqual(calls, [
        { args: ['issue', 'create', '-R', 'owner/repo', '--title', 'QUIZ-886 · T', '--label', 'bug', '--body-file', '-'], input: 'B' },
        { args: ['project', 'item-add', '2', '--owner', 'owner', '--url', 'https://x/issues/9', '--format', 'json', '--jq', '.id'], input: undefined },
        { args: ['issue', 'close', '5', '-R', 'owner/repo', '--comment', 'C'], input: undefined },
        { args: ['issue', 'reopen', '6', '-R', 'owner/repo'], input: undefined },
    ]);
});

test('applySync links a story to the epic it just created and dates both on the project', () => {
    const calls = [];
    const replies = ['https://x/issues/1\n', 'ITEM1', '', '', 'https://x/issues/2\n', 'PARENT', 'CHILD', '', 'ITEM2', '', ''];
    const gh = args => {
        calls.push(args.join(' '));
        return replies.shift();
    };

    applySync([
        { action: 'create', id: 'E1', title: 'E1 · Epic', body: 'EB', label: 'enhancement', start: '2026-12-22', end: '2026-12-23' },
        { action: 'create', id: 'QUIZ-886', title: 'QUIZ-886 · T', body: 'B', label: 'bug', parent: 'E1', start: '2026-12-22', end: '2026-12-22' },
    ], gh, 'owner/repo', PROJECT);

    assert.deepEqual(calls, [
        'issue create -R owner/repo --title E1 · Epic --label enhancement --body-file -',
        'project item-add 2 --owner owner --url https://x/issues/1 --format json --jq .id',
        'project item-edit --project-id PVT --id ITEM1 --field-id START --date 2026-12-22',
        'project item-edit --project-id PVT --id ITEM1 --field-id END --date 2026-12-23',
        'issue create -R owner/repo --title QUIZ-886 · T --label bug --body-file -',
        'issue view https://x/issues/1 -R owner/repo --json id --jq .id',
        'issue view https://x/issues/2 -R owner/repo --json id --jq .id',
        'api graphql -f query=mutation($p:ID!,$c:ID!){addSubIssue(input:{issueId:$p,subIssueId:$c}){subIssue{number}}} -f p=PARENT -f c=CHILD',
        'project item-add 2 --owner owner --url https://x/issues/2 --format json --jq .id',
        'project item-edit --project-id PVT --id ITEM2 --field-id START --date 2026-12-22',
        'project item-edit --project-id PVT --id ITEM2 --field-id END --date 2026-12-22',
    ]);
});

test('applySync links a story to an epic issue that exists by its number', () => {
    const calls = [];
    const replies = ['https://x/issues/2', 'PARENT', 'CHILD', '', 'ITEM2'];
    const gh = args => {
        calls.push(args.join(' '));
        return replies.shift();
    };

    applySync([
        { action: 'create', id: 'QUIZ-886', title: 'QUIZ-886 · T', body: 'B', label: 'bug', parent: 'E1', parentNumber: 61 },
    ], gh, 'owner/repo', PROJECT);

    assert.equal(calls[1], 'issue view 61 -R owner/repo --json id --jq .id');
});

test('applySync dates an issue that the project auto-add already took in', () => {
    const calls = [];
    const replies = [
        () => 'https://x/issues/3',
        () => { throw new Error('GraphQL: Content already exists in this project (addProjectV2ItemById)'); },
        () => 'ITEM3',
        () => '',
        () => '',
    ];
    const gh = args => {
        calls.push(args.join(' '));
        return replies.shift()();
    };

    const failures = applySync([
        { action: 'create', id: 'E1', title: 'E1 · Epic', body: 'EB', label: 'enhancement', start: '2026-12-22', end: '2026-12-23' },
    ], gh, 'owner/repo', PROJECT);

    assert.deepEqual(failures, []);
    assert.deepEqual(calls.slice(2), [
        'api graphql -f query=query($u:URI!){resource(url:$u){... on Issue{projectItems(first:20){nodes{id project{id}}}}}} -f u=https://x/issues/3 --jq .data.resource.projectItems.nodes[] | select(.project.id=="PVT") | .id',
        'project item-edit --project-id PVT --id ITEM3 --field-id START --date 2026-12-22',
        'project item-edit --project-id PVT --id ITEM3 --field-id END --date 2026-12-23',
    ]);
});

test('applySync reports a failed action and runs the rest', () => {
    const calls = [];
    const gh = args => {
        calls.push(args[1]);
        throw new Error('HTTP 404');
    };

    const failures = applySync([
        { action: 'close', id: 'QUIZ-887', number: 5, comment: 'C' },
        { action: 'reopen', id: 'QUIZ-888', number: 6 },
    ], gh, 'owner/repo', PROJECT);

    assert.deepEqual(calls, ['close', 'reopen']);
    assert.deepEqual(failures, [{ id: 'QUIZ-887', error: 'HTTP 404' }, { id: 'QUIZ-888', error: 'HTTP 404' }]);
});
