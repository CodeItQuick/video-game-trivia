// Runs the validator CLI on small test files, grouped as a taxonomy of test
// smells. Each top-level describe is one family of smell, each nested describe
// is one rule, and each case is the smallest code that shows one variant of it.
// A failing case names the reason in its title. A passing case names the fix.
//
// Every case checks the exit code and the whole report, so a case cannot pass
// while its code also breaks a second rule. The unit tests in
// validate-tests.test.mjs cover the functions; these cover the CLI.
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

/** One spec file, `spec.test.ts`, holding the code block. */
const spec = strings => ({ 'spec.test.ts': code(strings) });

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

/** Each kind of finding and its heading, in the order the report prints them. */
const SECTIONS = [
    ['helper', 'Warnings — control flow in a helper'],
    ['sameName', 'Warnings — one helper name, different bodies'],
    ['weak', 'Warnings — weak assertion inside a test'],
    ['copied', 'Failures — copied helper'],
    ['controlFlow', 'Failures — control flow inside a test'],
    ['ambient', 'Failures — ambient state inside a test'],
    ['sleep', 'Failures — fixed sleep inside a test'],
    ['unasserted', 'Failures — test with no assertion'],
    ['folded', 'Failures — comparison folded into a boolean assertion'],
    ['twice', 'Failures — same test body twice'],
    ['leak', 'Failures — a fake, spy or stub left in place after the test'],
];

const sections = findings => SECTIONS
    .filter(([kind]) => kind in findings)
    .map(([kind, heading]) => `\n${heading} (${findings[kind].length}):\n${findings[kind].map(entry => `  ${entry}\n`).join('')}`)
    .join('');

/** The run fails: exit 1, and the report lists `findings` by kind. */
const fails = (files, findings) => ({ status: 1, report: `Test files: ${files}\n${sections(findings)}` });

/** The run passes: exit 0, with any warnings in `findings` listed first. */
const passes = (files, findings = {}) => ({
    status: 0,
    report: `Test files: ${files}\n${sections(findings)}\nNo test-body failure, and no copied helper or test.\n`,
});

/** One case: the validator's result on `files` is exactly `expected`. */
function check(title, files, expected) {
    it(title, context => assert.deepEqual(validate(context, files), expected));
}

describe('1. An assertion that does not run on every pass', () => {
    describe('a branch around an assertion', () => {
        check('fails on an if, which skips the assertion on the other path', spec`
            it('scores a correct answer', () => {
                if (answer.correct) expect(score).toBe(1);
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: if inside a test body (test starts line 1)'] }));

        check('fails on an if and its else, once for each', spec`
            it('scores an answer', () => {
                if (answer.correct) expect(score).toBe(1);
                else expect(score).toBe(0);
            });
        `, fails(1, { controlFlow: [
            'spec.test.ts:2: if inside a test body (test starts line 1)',
            'spec.test.ts:3: else inside a test body (test starts line 1)',
        ] }));

        check('fails on a switch, which runs one case of several', spec`
            it('scores an answer', () => {
                switch (answer.kind) {
                    case 'correct': expect(score).toBe(1);
                }
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: switch inside a test body (test starts line 1)'] }));

        check('fails on a ternary, which computes the answer the test wants', spec`
            it('scores an answer', () => {
                expect(score).toBe(answer.correct ? 1 : 0);
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: ternary inside a test body (test starts line 1)'] }));

        check('fails on an || fallback, which hides which side held', spec`
            it('scores an answer', () => {
                expect(answer.score || 0).toBe(1);
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: || fallback inside a test body (test starts line 1)'] }));

        check('passes when the test asserts the condition, then the result', spec`
            it('scores a correct answer', () => {
                expect(answer.correct).toBe(true);
                expect(score).toBe(1);
            });
        `, passes(1));

        check('passes when each branch is its own test', spec`
            it('scores a correct answer', () => {
                expect(scoreOf(correctAnswer)).toBe(1);
            });

            it('scores a wrong answer as zero', () => {
                expect(scoreOf(wrongAnswer)).toBe(0);
            });
        `, passes(1));
    });

    describe('a try/catch to assert a throw', () => {
        check('fails on a try/catch, which passes when nothing throws', spec`
            it('rejects bad input', () => {
                try {
                    parse('{');
                } catch (error) {
                    expect(error.message).toBe('unparseable');
                }
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: try/catch inside a test body (test starts line 1)'] }));

        check('passes with toThrow, which fails when nothing throws', spec`
            it('rejects bad input', () => {
                expect(() => parse('{')).toThrow('unparseable');
            });
        `, passes(1));

        check('passes with rejects.toThrow for an async throw', spec`
            it('rejects a missing quiz', async () => {
                await expect(load('missing')).rejects.toThrow('not found');
            });
        `, passes(1));
    });

    describe('a loop that asserts', () => {
        check('fails on a for, one test that hides which case broke', spec`
            it('scores every correct answer', () => {
                for (const answer of correctAnswers) expect(scoreOf(answer)).toBe(1);
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: for inside a test body (test starts line 1)'] }));

        check('fails on a while', spec`
            it('drains the queue', () => {
                while (queue.length) expect(queue.shift()).toBe(1);
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: while inside a test body (test starts line 1)'] }));

        check('fails on a forEach', spec`
            it('scores every correct answer', () => {
                correctAnswers.forEach(answer => expect(scoreOf(answer)).toBe(1));
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: forEach inside a test body (test starts line 1)'] }));

        check('passes when the loop is around the tests, one named test per case', spec`
            describe('scoring', () => {
                for (const answer of correctAnswers) {
                    it('scores ' + answer.id, () => {
                        expect(scoreOf(answer)).toBe(1);
                    });
                }
            });
        `, passes(1));

        check('passes when one assertion checks the whole shape', spec`
            it('scores every correct answer', () => {
                expect(correctAnswers.map(scoreOf)).toEqual([1, 1, 1]);
            });
        `, passes(1));
    });

    describe('control flow in a test-file helper', () => {
        check('warns on a driving loop in a function helper, and still passes', spec`
            function answerAll(page, count) {
                for (let answered = 0; answered < count; answered++) page.click('#answer');
            }

            it('finishes the quiz', () => {
                answerAll(page, 10);
                expect(page.url()).toBe('/done');
            });
        `, passes(1, { helper: ['spec.test.ts:2: for in a test-file helper (helper starts line 1)'] }));

        check('warns on a ternary in an arrow helper', spec`
            const answerFor = question => question.likert ? 3 : 0;

            it('answers a survey', () => {
                expect(answerFor(surveyQuestion)).toBe(3);
            });
        `, passes(1, { helper: ['spec.test.ts:1: ternary in a test-file helper (helper starts line 1)'] }));

        check('warns on a typed arrow helper', spec`
            const answerFor: Strategy = question => question.likert ? 3 : 0;

            it('answers a survey', () => {
                expect(answerFor(surveyQuestion)).toBe(3);
            });
        `, passes(1, { helper: ['spec.test.ts:1: ternary in a test-file helper (helper starts line 1)'] }));

        check('warns on a helper whose parameter has an object type', spec`
            function firstFactor(ordered: ReadonlyArray<{ factor: string }>) {
                if (ordered.length === 0) return 'none';
                return ordered[0].factor;
            }

            it('names the first factor', () => {
                expect(firstFactor(factors)).toBe('patience');
            });
        `, passes(1, { helper: ['spec.test.ts:2: if in a test-file helper (helper starts line 1)'] }));

        check('passes when the helper lives in support/, which is not a spec file', {
            'support/answers.ts': code`
                export function answerAll(page, count) {
                    for (let answered = 0; answered < count; answered++) page.click('#answer');
                }
            `,
            'spec.test.ts': code`
                import { answerAll } from './support/answers';

                it('finishes the quiz', () => {
                    answerAll(page, 10);
                    expect(page.url()).toBe('/done');
                });
            `,
        }, passes(1));
    });
});

describe('2. An assertion that checks too little', () => {
    describe('a test with no assertion', () => {
        check('fails when the test only acts', spec`
            it('stores a session', () => {
                store.create('abc', 'developer');
            });
        `, fails(1, { unasserted: ['spec.test.ts:1: test has no assertion'] }));

        check('fails when the only assertion is in a comment', spec`
            it('stores a session', () => {
                store.create('abc', 'developer');
                // expect(store.get('abc')).toBe(created);
            });
        `, fails(1, { unasserted: ['spec.test.ts:1: test has no assertion'] }));

        check('fails when a Playwright test only clicks', spec`
            test('answers a question', async ({ page }) => {
                await page.getByRole('button', { name: 'Answer' }).click();
            });
        `, fails(1, { unasserted: ['spec.test.ts:1: test has no assertion'] }));

        check('passes with expect', spec`
            it('stores a session', () => {
                const created = store.create('abc', 'developer');
                expect(store.get('abc')).toBe(created);
            });
        `, passes(1));

        check('passes with expect.poll', spec`
            test('loads the score', async ({ page }) => {
                await expect.poll(() => page.title()).toBe('Score');
            });
        `, passes(1));

        check('passes with node assert', spec`
            it('stores a session', () => {
                assert.equal(store.size, 1);
            });
        `, passes(1));

        check('passes with chai should', spec`
            it('stores a session', () => {
                store.size.should.equal(1);
            });
        `, passes(1));

        check('passes with a helper named for an assertion', spec`
            test('shows the score', async ({ page }) => {
                await expectScore(page, 3);
            });
        `, passes(1));
    });

    describe('a comparison folded into a boolean assertion', () => {
        check('fails on === with toBe(true), which reports only false', spec`
            it('scores three', () => {
                expect(score === 3).toBe(true);
            });
        `, fails(1, { folded: ['spec.test.ts:2: comparison inside the assertion; compare with a matcher so a failure shows both values'] }));

        check('fails on !== with toBe(false)', spec`
            it('scores three', () => {
                expect(score !== 3).toBe(false);
            });
        `, fails(1, { folded: ['spec.test.ts:2: comparison inside the assertion; compare with a matcher so a failure shows both values'] }));

        check('fails on <= with not.toEqual(false)', spec`
            it('stays under the cap', () => {
                expect(score <= cap).not.toEqual(false);
            });
        `, fails(1, { folded: ['spec.test.ts:2: comparison inside the assertion; compare with a matcher so a failure shows both values'] }));

        check('fails on > with toBeTruthy, which is also a weak assertion', spec`
            it('beats the last score', () => {
                expect(score > lastScore).toBeTruthy();
            });
        `, fails(1, {
            weak: ['spec.test.ts:2: toBeTruthy()'],
            folded: ['spec.test.ts:2: comparison inside the assertion; compare with a matcher so a failure shows both values'],
        }));

        check('fails on assert(a === b)', spec`
            it('scores three', () => {
                assert(score === 3);
            });
        `, fails(1, { folded: ['spec.test.ts:2: comparison inside the assertion; compare with a matcher so a failure shows both values'] }));

        check('fails on assert.ok(a < b)', spec`
            it('stays under the cap', () => {
                assert.ok(score < cap);
            });
        `, fails(1, { folded: ['spec.test.ts:2: comparison inside the assertion; compare with a matcher so a failure shows both values'] }));

        check('passes when the matcher compares, so a failure shows the value', spec`
            it('scores three', () => {
                expect(score).toBe(3);
            });
        `, passes(1));

        check('passes with an ordering matcher', spec`
            it('beats the last score', () => {
                expect(score).toBeGreaterThan(lastScore);
            });
        `, passes(1));

        check('passes when the comparison is inside a call the subject makes', spec`
            it('counts the correct answers', () => {
                expect(countWhere(answers, answer => answer.score === 1)).toBe(2);
            });
        `, passes(1));

        check('passes when the comparison is only in an assert message', spec`
            it('stays under the cap', () => {
                assert.equal(total, 3, 'total < cap');
            });
        `, passes(1));
    });

    describe('a weak assertion', () => {
        check('warns on toBeDefined, which passes for any value', spec`
            it('stores a session', () => {
                expect(store.get('abc')).toBeDefined();
            });
        `, passes(1, { weak: ['spec.test.ts:2: toBeDefined()'] }));

        check('warns on toBeTruthy', spec`
            it('stores a session', () => {
                expect(store.get('abc')).toBeTruthy();
            });
        `, passes(1, { weak: ['spec.test.ts:2: toBeTruthy()'] }));

        check('warns on toBeFalsy', spec`
            it('clears the session', () => {
                expect(store.get('abc')).toBeFalsy();
            });
        `, passes(1, { weak: ['spec.test.ts:2: toBeFalsy()'] }));

        check('warns on expect(typeof …)', spec`
            it('stamps the session', () => {
                expect(typeof session.createdAt).toBe('number');
            });
        `, passes(1, { weak: ['spec.test.ts:2: expect(typeof …)'] }));

        check('warns on length > 0', spec`
            it('lists the sessions', () => {
                expect(store.list().length).toBeGreaterThan(0);
            });
        `, passes(1, { weak: ['spec.test.ts:2: length > 0'] }));

        check('warns on chai ok', spec`
            it('stores a session', () => {
                expect(store.get('abc')).to.be.ok;
            });
        `, passes(1, { weak: ['spec.test.ts:2: chai ok/exist'] }));

        check('passes when the test checks the exact value it knows', spec`
            it('stores a session', () => {
                expect(store.get('abc')).toEqual({ id: 'abc', questionerType: 'developer' });
            });
        `, passes(1));

        check('passes on toBeUndefined, which names one exact value', spec`
            it('clears the session', () => {
                expect(store.get('abc')).toBeUndefined();
            });
        `, passes(1));
    });
});

describe('3. An input that the test does not control', () => {
    describe('the clock', () => {
        check('fails on Date.now(), which moves between runs', spec`
            it('keeps a fresh session', () => {
                session.createdAt = Date.now();
                expect(store.cleanup()).toEqual([]);
            });
        `, fails(1, { ambient: ['spec.test.ts:2: Date.now() inside a test body, and the file does not control it'] }));

        check('fails on new Date() with no argument', spec`
            it('keeps a fresh session', () => {
                session.createdAt = new Date();
                expect(store.cleanup()).toEqual([]);
            });
        `, fails(1, { ambient: ['spec.test.ts:2: new Date() inside a test body, and the file does not control it'] }));

        check('fails when the fake timers are only in a comment', spec`
            // vi.useFakeTimers() runs in the setup file.
            it('keeps a fresh session', () => {
                session.createdAt = Date.now();
                expect(store.cleanup()).toEqual([]);
            });
        `, fails(1, { ambient: ['spec.test.ts:3: Date.now() inside a test body, and the file does not control it'] }));

        check('passes when fake timers fix the clock, and an afterEach restores it', spec`
            beforeEach(() => vi.useFakeTimers().setSystemTime(new Date('2026-11-01')));
            afterEach(() => vi.useRealTimers());

            it('keeps a fresh session', () => {
                session.createdAt = Date.now();
                expect(store.cleanup()).toEqual([]);
            });
        `, passes(1));

        check('passes with jest fake timers, restored the same way', spec`
            beforeEach(() => jest.useFakeTimers());
            afterEach(() => jest.useRealTimers());

            it('keeps a fresh session', () => {
                session.createdAt = Date.now();
                expect(store.cleanup()).toEqual([]);
            });
        `, passes(1));

        check('passes on a fixed date, which is the same on every run', spec`
            it('keeps a fresh session', () => {
                session.createdAt = new Date('2026-11-01');
                expect(store.cleanup()).toEqual([]);
            });
        `, passes(1));
    });

    describe('the random draw', () => {
        check('fails on Math.random(), which draws again on every run', spec`
            it('picks a question', () => {
                const pick = Math.random();
                expect(questionAt(pick)).toBe(firstQuestion);
            });
        `, fails(1, { ambient: ['spec.test.ts:2: Math.random() inside a test body, and the file does not control it'] }));

        check('fails when the file fakes only the clock, which does not fix the draw', spec`
            beforeEach(() => vi.useFakeTimers());
            afterEach(() => vi.useRealTimers());

            it('picks a question', () => {
                const pick = Math.random();
                expect(questionAt(pick)).toBe(firstQuestion);
            });
        `, fails(1, { ambient: ['spec.test.ts:5: Math.random() inside a test body, and the file does not control it'] }));

        check('passes when a spy fixes the draw, and an afterEach restores it', spec`
            beforeEach(() => vi.spyOn(Math, 'random').mockReturnValue(0));
            afterEach(() => vi.restoreAllMocks());

            it('picks a question', () => {
                const pick = Math.random();
                expect(questionAt(pick)).toBe(firstQuestion);
            });
        `, passes(1));
    });
});

describe('4. A fake, spy or stub left in place after the test', () => {
    describe('fake timers', () => {
        check('fails when nothing restores the real timers', spec`
            beforeEach(() => vi.useFakeTimers());

            it('expires the session', () => {
                vi.advanceTimersByTime(EIGHT_HOURS);
                expect(store.size).toBe(0);
            });
        `, fails(1, { leak: ['spec.test.ts:1: useFakeTimers() with no useRealTimers() in an afterEach or afterAll'] }));

        check('fails when the restore is at the end of the test, where a failed assertion skips it', spec`
            it('expires the session', () => {
                vi.useFakeTimers();
                vi.advanceTimersByTime(EIGHT_HOURS);
                expect(store.size).toBe(0);
                vi.useRealTimers();
            });
        `, fails(1, { leak: ['spec.test.ts:2: useFakeTimers() with no useRealTimers() in an afterEach or afterAll'] }));

        check('fails when a try/finally restores them, which is also control flow', spec`
            it('expires the session', () => {
                vi.useFakeTimers();
                try {
                    vi.advanceTimersByTime(EIGHT_HOURS);
                    expect(store.size).toBe(0);
                } finally {
                    vi.useRealTimers();
                }
            });
        `, fails(1, {
            controlFlow: ['spec.test.ts:3: try/catch inside a test body (test starts line 1)'],
            leak: ['spec.test.ts:2: useFakeTimers() with no useRealTimers() in an afterEach or afterAll'],
        }));

        check('passes when an afterEach restores them', spec`
            beforeEach(() => vi.useFakeTimers());
            afterEach(() => vi.useRealTimers());

            it('expires the session', () => {
                vi.advanceTimersByTime(EIGHT_HOURS);
                expect(store.size).toBe(0);
            });
        `, passes(1));

        check('passes when an afterAll restores timers that a beforeAll faked', spec`
            beforeAll(() => vi.useFakeTimers());
            afterAll(() => vi.useRealTimers());

            it('expires the session', () => {
                vi.advanceTimersByTime(EIGHT_HOURS);
                expect(store.size).toBe(0);
            });
        `, passes(1));
    });

    describe('spies', () => {
        check('fails when nothing restores the spy', spec`
            it('logs a failed save', () => {
                const log = vi.spyOn(console, 'error');
                save(brokenSession);
                expect(log).toHaveBeenCalledWith('save failed');
            });
        `, fails(1, { leak: ['spec.test.ts:2: spyOn() with no restoreAllMocks() or mockRestore() in an afterEach or afterAll'] }));

        check('fails when mockRestore is at the end of the test', spec`
            it('logs a failed save', () => {
                const log = vi.spyOn(console, 'error');
                save(brokenSession);
                expect(log).toHaveBeenCalledWith('save failed');
                log.mockRestore();
            });
        `, fails(1, { leak: ['spec.test.ts:2: spyOn() with no restoreAllMocks() or mockRestore() in an afterEach or afterAll'] }));

        check('passes when an afterEach restores all mocks', spec`
            afterEach(() => vi.restoreAllMocks());

            it('logs a failed save', () => {
                const log = vi.spyOn(console, 'error');
                save(brokenSession);
                expect(log).toHaveBeenCalledWith('save failed');
            });
        `, passes(1));

        check('passes when an afterEach restores the one spy', spec`
            let log;
            beforeEach(() => {
                log = vi.spyOn(console, 'error');
            });
            afterEach(() => log.mockRestore());

            it('logs a failed save', () => {
                save(brokenSession);
                expect(log).toHaveBeenCalledWith('save failed');
            });
        `, passes(1));
    });

    describe('stubbed globals', () => {
        check('fails when nothing unstubs the global', spec`
            it('shows the score', async () => {
                vi.stubGlobal('fetch', vi.fn().mockResolvedValue(scoreResponse));
                expect(await loadScore()).toBe(3);
            });
        `, fails(1, { leak: ['spec.test.ts:2: stubGlobal() with no unstubAllGlobals() in an afterEach or afterAll'] }));

        check('fails when the afterEach only restores mocks, which leaves globals stubbed', spec`
            afterEach(() => vi.restoreAllMocks());

            it('shows the score', async () => {
                vi.stubGlobal('fetch', vi.fn().mockResolvedValue(scoreResponse));
                expect(await loadScore()).toBe(3);
            });
        `, fails(1, { leak: ['spec.test.ts:4: stubGlobal() with no unstubAllGlobals() in an afterEach or afterAll'] }));

        check('passes when an afterEach unstubs all globals', spec`
            afterEach(() => vi.unstubAllGlobals());

            it('shows the score', async () => {
                vi.stubGlobal('fetch', vi.fn().mockResolvedValue(scoreResponse));
                expect(await loadScore()).toBe(3);
            });
        `, passes(1));
    });

    describe('stubbed environment', () => {
        check('fails when nothing unstubs the environment', spec`
            it('reads the database URL', () => {
                vi.stubEnv('DATABASE_URL', 'postgres://test');
                expect(databaseUrl()).toBe('postgres://test');
            });
        `, fails(1, { leak: ['spec.test.ts:2: stubEnv() with no unstubAllEnvs() in an afterEach or afterAll'] }));

        check('passes when an afterEach unstubs all environment variables', spec`
            afterEach(() => vi.unstubAllEnvs());

            it('reads the database URL', () => {
                vi.stubEnv('DATABASE_URL', 'postgres://test');
                expect(databaseUrl()).toBe('postgres://test');
            });
        `, passes(1));
    });
});

describe('5. A wait for a time, not for a condition', () => {
    describe('a fixed sleep', () => {
        check('fails on waitForTimeout, which guesses how long a load takes', spec`
            test('loads the next question', async ({ page }) => {
                await page.getByRole('button', { name: 'Answer' }).click();
                await page.waitForTimeout(600);
                await expect(page.getByRole('heading')).toHaveText('Question 2');
            });
        `, fails(1, { sleep: ['spec.test.ts:3: waitForTimeout() inside a test body'] }));

        check('fails on a promise around setTimeout', spec`
            it('saves after a pause', async () => {
                save(session);
                await new Promise(resolve => setTimeout(resolve, 1_500));
                expect(store.size).toBe(1);
            });
        `, fails(1, { sleep: ['spec.test.ts:3: setTimeout() inside a test body'] }));

        check('fails on waitForTimeout even when the file fakes the timers', spec`
            beforeEach(() => vi.useFakeTimers());
            afterEach(() => vi.useRealTimers());

            test('loads the next question', async ({ page }) => {
                await page.waitForTimeout(600);
                await expect(page.getByRole('heading')).toHaveText('Question 2');
            });
        `, fails(1, { sleep: ['spec.test.ts:5: waitForTimeout() inside a test body'] }));

        check('passes when a web-first assertion waits for the condition', spec`
            test('loads the next question', async ({ page }) => {
                await page.getByRole('button', { name: 'Answer' }).click();
                await expect(page.getByRole('heading')).toHaveText('Question 2');
            });
        `, passes(1));

        check('passes when expect.poll retries until the condition holds', spec`
            it('saves the session', async () => {
                save(session);
                await expect.poll(() => store.size).toBe(1);
            });
        `, passes(1));

        check('passes on setTimeout under fake timers, which advance by hand', spec`
            beforeEach(() => vi.useFakeTimers());
            afterEach(() => vi.useRealTimers());

            it('saves after a pause', () => {
                setTimeout(() => save(session), 1_500);
                vi.advanceTimersByTime(1_500);
                expect(store.size).toBe(1);
            });
        `, passes(1));
    });
});

describe('6. Code written twice', () => {
    describe('a helper copied into two spec files', () => {
        check('fails on the same helper in two files', {
            'a.test.ts': code`
                function startQuiz(page) {
                    return page.click('#start');
                }

                it('starts the first quiz', () => {
                    expect(startQuiz(firstPage)).toBe(true);
                });
            `,
            'b.test.ts': code`
                function startQuiz(page) {
                    return page.click('#start');
                }

                it('starts the second quiz', () => {
                    expect(startQuiz(secondPage)).toBe(true);
                });
            `,
        }, fails(2, { copied: ['startQuiz: same body in 2 spec files — a.test.ts, b.test.ts'] }));

        check('fails on a renamed copy, because the validator compares bodies', {
            'a.test.ts': code`
                function startQuiz(page) {
                    return page.click('#start');
                }

                it('starts the first quiz', () => {
                    expect(startQuiz(firstPage)).toBe(true);
                });
            `,
            'b.test.ts': code`
                function beginQuiz(page) {
                    return page.click('#start');
                }

                it('starts the second quiz', () => {
                    expect(beginQuiz(secondPage)).toBe(true);
                });
            `,
        }, fails(2, { copied: ['startQuiz / beginQuiz: same body in 2 spec files — a.test.ts, b.test.ts'] }));

        check('fails on a string constant copied into two files', {
            'a.test.ts': code`
                const HOST = 'http://localhost:3000';

                it('opens the first page', () => {
                    expect(urlOf('first')).toBe(HOST + '/first');
                });
            `,
            'b.test.ts': code`
                const HOST = 'http://localhost:3000';

                it('opens the second page', () => {
                    expect(urlOf('second')).toBe(HOST + '/second');
                });
            `,
        }, fails(2, { copied: ['HOST: same body in 2 spec files — a.test.ts, b.test.ts'] }));

        check('passes when both files import one copy from support/', {
            'support/quiz.ts': code`
                export function startQuiz(page) {
                    return page.click('#start');
                }
            `,
            'a.test.ts': code`
                import { startQuiz } from './support/quiz';

                it('starts the first quiz', () => {
                    expect(startQuiz(firstPage)).toBe(true);
                });
            `,
            'b.test.ts': code`
                import { startQuiz } from './support/quiz';

                it('starts the second quiz', () => {
                    expect(startQuiz(secondPage)).toBe(true);
                });
            `,
        }, passes(2));

        check('passes when two constants differ in their string', {
            'a.test.ts': code`
                const HOST = 'http://localhost:3000';

                it('opens the first page', () => {
                    expect(urlOf('first')).toBe(HOST + '/first');
                });
            `,
            'b.test.ts': code`
                const HOST = 'http://localhost:4000';

                it('opens the second page', () => {
                    expect(urlOf('second')).toBe(HOST + '/second');
                });
            `,
        }, passes(2));

        check('passes on a constant computed from imports, which names a different bank in each file', {
            'a.test.ts': code`
                import { juniorQuestions } from '../src/agile_questions/junior';
                const bank = [...juniorQuestions];

                it('holds 100 junior questions', () => {
                    expect(bank).toHaveLength(100);
                });
            `,
            'b.test.ts': code`
                import { juniorQuestions } from '../src/devops_questions/junior';
                const bank = [...juniorQuestions];

                it('holds 100 junior questions', () => {
                    expect(bank).toHaveLength(100);
                });
            `,
        }, passes(2));
    });

    describe('one helper name with two bodies', () => {
        check('warns, and passes, because the two can be a copy that drifted', {
            'a.test.ts': code`
                async function sit(count) {
                    return count;
                }

                it('sits once', async () => {
                    expect(await sit(1)).toBe(1);
                });
            `,
            'b.test.ts': code`
                async function sit(playerId, count) {
                    return [playerId, count];
                }

                it('sits for one player', async () => {
                    expect(await sit('p1', 1)).toEqual(['p1', 1]);
                });
            `,
        }, passes(2, { sameName: ['sit: different bodies in 2 spec files — a.test.ts, b.test.ts'] }));

        check('warns on two arrow helpers that share a name', {
            'a.test.ts': code`
                const answerFor = () => 3;

                it('answers agree', () => {
                    expect(answerFor()).toBe(3);
                });
            `,
            'b.test.ts': code`
                const answerFor = () => 1;

                it('answers disagree', () => {
                    expect(answerFor()).toBe(1);
                });
            `,
        }, passes(2, { sameName: ['answerFor: different bodies in 2 spec files — a.test.ts, b.test.ts'] }));
    });

    describe('one test body written twice', () => {
        check('fails on two tests in one file with the same body', spec`
            it('scores a correct answer', () => {
                expect(scoreOf(correctAnswer)).toBe(1);
            });

            it('gives a point for a right answer', () => {
                expect(scoreOf(correctAnswer)).toBe(1);
            });
        `, fails(1, { twice: ['same test body at spec.test.ts:1, spec.test.ts:5'] }));

        check('fails when the two bodies differ only in a comment', spec`
            it('scores a correct answer', () => {
                expect(scoreOf(correctAnswer)).toBe(1);
            });

            it('gives a point for a right answer', () => {
                // The same check, reworded.
                expect(scoreOf(correctAnswer)).toBe(1);
            });
        `, fails(1, { twice: ['same test body at spec.test.ts:1, spec.test.ts:5'] }));

        check('passes when each test checks a different behavior', spec`
            it('scores a correct answer', () => {
                expect(scoreOf(correctAnswer)).toBe(1);
            });

            it('scores a wrong answer as zero', () => {
                expect(scoreOf(wrongAnswer)).toBe(0);
            });
        `, passes(1));

        check('passes when the same body is in two files, which can import different code', {
            'a.test.ts': code`
                it('holds 400 questions', () => {
                    expect(bank).toHaveLength(400);
                });
            `,
            'b.test.ts': code`
                it('holds 400 questions', () => {
                    expect(bank).toHaveLength(400);
                });
            `,
        }, passes(2));
    });
});

describe('7. What the validator reads as a test', () => {
    describe('the test callback', () => {
        check('reads a Playwright body after the destructured { page }', spec`
            test('opens the quiz', async ({ page }) => {
                if (await page.isVisible('#start')) await expect(page).toHaveTitle('Quiz');
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: if inside a test body (test starts line 1)'] }));

        check('reads a function callback', spec`
            it('opens the quiz', function () {
                if (open) expect(page.title).toBe('Quiz');
            });
        `, fails(1, { controlFlow: ['spec.test.ts:2: if inside a test body (test starts line 1)'] }));

        check('reads an arrow with an expression body', spec`
            it('scores an answer', () => expect(answer.score || 0).toBe(1));
        `, fails(1, { controlFlow: ['spec.test.ts:1: || fallback inside a test body (test starts line 1)'] }));

        check('reads it.only, it.skip and test.fixme as tests', spec`
            it.only('scores a correct answer', () => {
                if (answer.correct) expect(score).toBe(1);
            });

            it.skip('scores a wrong answer', () => {
                if (!answer.correct) expect(score).toBe(0);
            });

            test.fixme('scores a skipped answer', () => {
                if (answer.skipped) expect(score).toBe(0);
            });
        `, fails(1, { controlFlow: [
            'spec.test.ts:2: if inside a test body (test starts line 1)',
            'spec.test.ts:6: if inside a test body (test starts line 5)',
            'spec.test.ts:10: if inside a test body (test starts line 9)',
        ] }));
    });

    describe('code that is not a test body', () => {
        check('passes on keywords inside comments and strings', spec`
            it('labels the branch', () => {
                // if (x) this would branch
                expect(label).toBe('if (x) or y || z');
            });
        `, passes(1));

        check('passes on a regex .test( call, which is not a test', spec`
            it('names what the score measures', () => {
                expect(/^Measures/.test(description)).toBe(true);
            });
        `, passes(1));

        check('passes on test.skip(condition) inside a test, which is not a second test', spec`
            test('plays a survey', async ({ page }) => {
                test.skip(survey === undefined, 'no branch starts a survey');
                await expect(page).toHaveTitle('Survey');
            });
        `, passes(1));

        check('passes on control flow in a describe body outside any test', spec`
            describe('banks', () => {
                if (process.env.FULL) {
                    it('holds 400 questions', () => {
                        expect(bank).toHaveLength(400);
                    });
                }
            });
        `, passes(1));

        check('passes on Date.now() at module level, which no test body holds', spec`
            const STARTED = Date.now();

            it('records the start', () => {
                expect(startedAt()).toBe(STARTED);
            });
        `, passes(1));

        check('reads no file that is not named .test or .spec', {
            'support/answers.ts': code`
                export function answerFor(question) {
                    if (question.likert) return 3;
                    return 0;
                }
            `,
        }, passes(0));
    });
});
