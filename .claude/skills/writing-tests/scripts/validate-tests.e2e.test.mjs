// Runs the validator CLI on fixtures/<rule>/fails and fixtures/<rule>/passes.
// Each `fails` folder holds the smallest test that breaks one rule, and each
// `passes` folder holds the same test, fixed. The unit tests in
// validate-tests.test.mjs cover each variant of a rule; these cover the CLI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPTS = dirname(fileURLToPath(import.meta.url));

/** The validator's exit code and report for one fixture folder, run from this folder. */
function validate(folder) {
    const run = spawnSync(process.execPath, ['validate-tests.mjs', folder], { cwd: SCRIPTS, encoding: 'utf8' });
    return { status: run.status, report: run.stdout };
}

const failureReport = (files, heading, entry) => `Test files: ${files}\n\nFailures — ${heading} (1):\n  ${entry}\n`;
const PASS_REPORT = files => `Test files: ${files}\n\nNo test-body failure, and no copied helper or test.\n`;

const RULES = [
    {
        rule: 'control-flow',
        files: 1,
        heading: 'control flow inside a test',
        entry: 'fixtures/control-flow/fails/answer.test.ts:3: if inside a test body (test starts line 2)',
    },
    {
        rule: 'copied-helper',
        files: 2,
        heading: 'copied helper',
        entry: 'startQuiz / beginQuiz: same body in 2 spec files — fixtures/copied-helper/fails/first.test.ts, fixtures/copied-helper/fails/second.test.ts',
    },
    {
        rule: 'ambient-state',
        files: 1,
        heading: 'ambient state inside a test',
        entry: 'fixtures/ambient-state/fails/session.test.ts:3: Date.now() inside a test body, and the file does not control it',
    },
    {
        rule: 'fixed-sleep',
        files: 1,
        heading: 'fixed sleep inside a test',
        entry: 'fixtures/fixed-sleep/fails/answer.spec.ts:4: waitForTimeout() inside a test body',
    },
    {
        rule: 'no-assertion',
        files: 1,
        heading: 'test with no assertion',
        entry: 'fixtures/no-assertion/fails/store.test.ts:2: test has no assertion',
    },
    {
        rule: 'folded-comparison',
        files: 1,
        heading: 'comparison folded into a boolean assertion',
        entry: 'fixtures/folded-comparison/fails/score.test.ts:3: comparison inside the assertion; compare with a matcher so a failure shows both values',
    },
    {
        rule: 'written-twice',
        files: 1,
        heading: 'same test body twice',
        entry: 'same test body at fixtures/written-twice/fails/score.test.ts:2, fixtures/written-twice/fails/score.test.ts:6',
    },
];

for (const { rule, files, heading, entry } of RULES) {
    test(`${rule}: the smallest breaking test fails the run with its reason`, () => {
        assert.deepEqual(validate(`fixtures/${rule}/fails`), { status: 1, report: failureReport(files, heading, entry) });
    });

    test(`${rule}: the fixed test passes the run`, () => {
        assert.deepEqual(validate(`fixtures/${rule}/passes`), { status: 0, report: PASS_REPORT(files) });
    });
}
