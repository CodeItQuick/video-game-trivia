import { describe } from 'node:test';
import { check, fails, passes, spec } from './validator-cli.mjs';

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
