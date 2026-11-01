// Runs the validator CLI on the smallest test that breaks each failure rule,
// and on the same test, fixed. Each `describe` is one rule. The unit tests in
// validate-tests.test.mjs cover each variant of a rule; these cover the CLI.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const VALIDATOR = join(dirname(fileURLToPath(import.meta.url)), 'validate-tests.mjs');

/** A code block written indented in this file, with the common indent removed. */
function code([text]) {
    const lines = text.replace(/^\n/, '').trimEnd().split('\n');
    const indent = Math.min(...lines.filter(line => line.trim()).map(line => line.match(/^ */)[0].length));
    return `${lines.map(line => line.slice(indent)).join('\n')}\n`;
}

/**
 * Writes `files` into a fresh folder and runs the validator CLI there.
 * Returns its exit code and its report. The folder is removed after the test.
 */
function validate(context, files) {
    const folder = mkdtempSync(join(tmpdir(), 'validate-tests-'));
    context.after(() => rmSync(folder, { recursive: true }));
    Object.entries(files).forEach(([name, source]) => {
        mkdirSync(dirname(join(folder, name)), { recursive: true });
        writeFileSync(join(folder, name), source);
    });

    const run = spawnSync(process.execPath, [VALIDATOR, '.'], { cwd: folder, encoding: 'utf8' });
    return { status: run.status, report: run.stdout };
}

const failed = (files, heading, reason) => ({
    status: 1,
    report: `Test files: ${files}\n\nFailures — ${heading} (1):\n  ${reason}\n`,
});
const passed = files => ({
    status: 0,
    report: `Test files: ${files}\n\nNo test-body failure, and no copied helper or test.\n`,
});

describe('control flow', () => {
    it('fails when an assertion runs on only some passes', context => {
        const result = validate(context, {
            'answer.test.ts': code`
                it('scores a correct answer', () => {
                    if (answer.correct) expect(score).toBe(1);
                });
            `,
        });

        assert.deepEqual(result, failed(1, 'control flow inside a test', 'answer.test.ts:2: if inside a test body (test starts line 1)'));
    });

    it('passes when the test asserts the condition too', context => {
        const result = validate(context, {
            'answer.test.ts': code`
                it('scores a correct answer', () => {
                    expect(answer.correct).toBe(true);
                    expect(score).toBe(1);
                });
            `,
        });

        assert.deepEqual(result, passed(1));
    });
});

describe('copied helper', () => {
    it('fails when two spec files hold the same helper body, under any name', context => {
        const result = validate(context, {
            'first.test.ts': code`
                function startQuiz(page) {
                    return page.click('#start');
                }

                it('starts the first quiz', () => {
                    expect(startQuiz(firstPage)).toBe(true);
                });
            `,
            'second.test.ts': code`
                function beginQuiz(page) {
                    return page.click('#start');
                }

                it('starts the second quiz', () => {
                    expect(beginQuiz(secondPage)).toBe(true);
                });
            `,
        });

        assert.deepEqual(result, failed(2, 'copied helper', 'startQuiz / beginQuiz: same body in 2 spec files — first.test.ts, second.test.ts'));
    });

    it('passes when both spec files import one copy from support/', context => {
        const result = validate(context, {
            'support/quiz.ts': code`
                export function startQuiz(page) {
                    return page.click('#start');
                }
            `,
            'first.test.ts': code`
                import { startQuiz } from './support/quiz';

                it('starts the first quiz', () => {
                    expect(startQuiz(firstPage)).toBe(true);
                });
            `,
            'second.test.ts': code`
                import { startQuiz } from './support/quiz';

                it('starts the second quiz', () => {
                    expect(startQuiz(secondPage)).toBe(true);
                });
            `,
        });

        assert.deepEqual(result, passed(2));
    });
});

describe('ambient state', () => {
    it('fails when a test reads the clock that it does not control', context => {
        const result = validate(context, {
            'session.test.ts': code`
                it('keeps a fresh session', () => {
                    session.createdAt = Date.now();
                    expect(store.cleanup()).toEqual([]);
                });
            `,
        });

        assert.deepEqual(result, failed(1, 'ambient state inside a test', 'session.test.ts:2: Date.now() inside a test body, and the file does not control it'));
    });

    it('passes when fake timers fix the clock', context => {
        const result = validate(context, {
            'session.test.ts': code`
                beforeEach(() => vi.useFakeTimers().setSystemTime(new Date('2026-11-01')));

                it('keeps a fresh session', () => {
                    session.createdAt = Date.now();
                    expect(store.cleanup()).toEqual([]);
                });
            `,
        });

        assert.deepEqual(result, passed(1));
    });
});

describe('fixed sleep', () => {
    it('fails when a test waits for a fixed time', context => {
        const result = validate(context, {
            'answer.spec.ts': code`
                test('loads the next question', async ({ page }) => {
                    await page.getByRole('button', { name: 'Answer' }).click();
                    await page.waitForTimeout(600);
                    await expect(page.getByRole('heading')).toHaveText('Question 2');
                });
            `,
        });

        assert.deepEqual(result, failed(1, 'fixed sleep inside a test', 'answer.spec.ts:3: waitForTimeout() inside a test body'));
    });

    it('passes when a web-first assertion waits for the condition', context => {
        const result = validate(context, {
            'answer.spec.ts': code`
                test('loads the next question', async ({ page }) => {
                    await page.getByRole('button', { name: 'Answer' }).click();
                    await expect(page.getByRole('heading')).toHaveText('Question 2');
                });
            `,
        });

        assert.deepEqual(result, passed(1));
    });
});

describe('no assertion', () => {
    it('fails when a test checks nothing', context => {
        const result = validate(context, {
            'store.test.ts': code`
                it('stores a session', () => {
                    store.create('abc', 'developer');
                });
            `,
        });

        assert.deepEqual(result, failed(1, 'test with no assertion', 'store.test.ts:1: test has no assertion'));
    });

    it('passes when the test checks what it stored', context => {
        const result = validate(context, {
            'store.test.ts': code`
                it('stores a session', () => {
                    const created = store.create('abc', 'developer');
                    expect(store.get('abc')).toBe(created);
                });
            `,
        });

        assert.deepEqual(result, passed(1));
    });
});

describe('folded comparison', () => {
    it('fails when a comparison inside the assertion hides both values', context => {
        const result = validate(context, {
            'score.test.ts': code`
                it('scores three correct answers', () => {
                    expect(score === 3).toBe(true);
                });
            `,
        });

        assert.deepEqual(result, failed(1, 'comparison folded into a boolean assertion', 'score.test.ts:2: comparison inside the assertion; compare with a matcher so a failure shows both values'));
    });

    it('passes when the matcher compares, so a failure shows the value', context => {
        const result = validate(context, {
            'score.test.ts': code`
                it('scores three correct answers', () => {
                    expect(score).toBe(3);
                });
            `,
        });

        assert.deepEqual(result, passed(1));
    });
});

describe('written twice', () => {
    it('fails when two tests in one file have the same body', context => {
        const result = validate(context, {
            'score.test.ts': code`
                it('scores a correct answer', () => {
                    expect(scoreOf(correctAnswer)).toBe(1);
                });

                it('gives a point for a right answer', () => {
                    expect(scoreOf(correctAnswer)).toBe(1);
                });
            `,
        });

        assert.deepEqual(result, failed(1, 'same test body twice', 'same test body at score.test.ts:1, score.test.ts:5'));
    });

    it('passes when each test checks a different behavior', context => {
        const result = validate(context, {
            'score.test.ts': code`
                it('scores a correct answer', () => {
                    expect(scoreOf(correctAnswer)).toBe(1);
                });

                it('scores a wrong answer as zero', () => {
                    expect(scoreOf(wrongAnswer)).toBe(0);
                });
            `,
        });

        assert.deepEqual(result, passed(1));
    });
});
