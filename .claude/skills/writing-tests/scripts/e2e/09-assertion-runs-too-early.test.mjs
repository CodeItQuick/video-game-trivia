import { describe } from 'node:test';
import { check, fails, passes, spec } from './validator-cli.mjs';

const UNAWAITED = 'async assertion with no await, so the test can end before it runs';
const oneTimeRead = method => `expect(await …${method}()) reads the page once; use a web-first matcher, which retries`;

describe('9. An assertion that runs too early', () => {
    describe('an async assertion with no await', () => {
        check('fails on resolves with no await, which settles after the test ends', spec`
            it('loads the quiz', () => {
                expect(load('agile')).resolves.toEqual(agileQuiz);
            });
        `, fails(1, { unawaited: [`spec.test.ts:2: ${UNAWAITED}`] }));

        check('fails on rejects with no await', spec`
            it('rejects a missing quiz', () => {
                expect(load('missing')).rejects.toThrow('not found');
            });
        `, fails(1, { unawaited: [`spec.test.ts:2: ${UNAWAITED}`] }));

        check('fails on expect.poll with no await', spec`
            it('saves the session', () => {
                save(session);
                expect.poll(() => store.size).toBe(1);
            });
        `, fails(1, { unawaited: [`spec.test.ts:3: ${UNAWAITED}`] }));

        check('fails on a Playwright web-first matcher with no await', spec`
            import { test, expect } from '@playwright/test';

            test('shows the score', async ({ page }) => {
                await page.goto('/score');
                expect(page.getByText('Score')).toBeVisible();
            });
        `, fails(1, { unawaited: [`spec.test.ts:5: ${UNAWAITED}`] }));

        check('fails on a negated web-first matcher with no await', spec`
            import { test, expect } from '@playwright/test';

            test('hides the spinner', async ({ page }) => {
                await page.goto('/score');
                expect(page.getByRole('progressbar')).not.toBeVisible();
            });
        `, fails(1, { unawaited: [`spec.test.ts:5: ${UNAWAITED}`] }));

        check('fails on expect.soft with a web-first matcher and no await', spec`
            import { test, expect } from '@playwright/test';

            test('shows the heading', async ({ page }) => {
                await page.goto('/score');
                expect.soft(page.getByRole('heading')).toHaveText('Score');
            });
        `, fails(1, { unawaited: [`spec.test.ts:5: ${UNAWAITED}`] }));

        check('passes with await', spec`
            it('loads the quiz', async () => {
                await expect(load('agile')).resolves.toEqual(agileQuiz);
            });
        `, passes(1));

        check('passes when the test returns the assertion', spec`
            it('loads the quiz', () => {
                return expect(load('agile')).resolves.toEqual(agileQuiz);
            });
        `, passes(1));

        check('passes when an arrow returns the assertion', spec`
            it('loads the quiz', () => expect(load('agile')).resolves.toEqual(agileQuiz));
        `, passes(1));

        check('passes on toBeVisible outside a Playwright file, where it is a sync matcher', spec`
            it('shows the score', () => {
                expect(wrapper.find('.score').element).toBeVisible();
            });
        `, passes(1));
    });

    describe('a one-time read inside an e2e assertion', () => {
        check('fails on isVisible, which checks the page once and never waits', spec`
            import { test, expect } from '@playwright/test';

            test('shows the score', async ({ page }) => {
                await page.goto('/score');
                expect(await page.getByText('Score').isVisible()).toBe(true);
            });
        `, fails(1, { unretried: [`spec.test.ts:5: ${oneTimeRead('isVisible')}`] }));

        check('fails on textContent', spec`
            import { test, expect } from '@playwright/test';

            test('names the page', async ({ page }) => {
                await page.goto('/score');
                expect(await page.getByRole('heading').textContent()).toBe('Score');
            });
        `, fails(1, { unretried: [`spec.test.ts:5: ${oneTimeRead('textContent')}`] }));

        check('fails on count', spec`
            import { test, expect } from '@playwright/test';

            test('lists three answers', async ({ page }) => {
                await page.goto('/review');
                expect(await page.getByRole('listitem').count()).toBe(3);
            });
        `, fails(1, { unretried: [`spec.test.ts:5: ${oneTimeRead('count')}`] }));

        check('passes with a web-first matcher, which retries until it holds', spec`
            import { test, expect } from '@playwright/test';

            test('shows the score', async ({ page }) => {
                await page.goto('/score');
                await expect(page.getByText('Score')).toBeVisible();
            });
        `, passes(1));

        check('passes with toHaveCount in place of count', spec`
            import { test, expect } from '@playwright/test';

            test('lists three answers', async ({ page }) => {
                await page.goto('/review');
                await expect(page.getByRole('listitem')).toHaveCount(3);
            });
        `, passes(1));

        check('passes on an awaited read in a unit test, where nothing renders late', spec`
            it('counts the stored sessions', async () => {
                expect(await store.count()).toBe(3);
            });
        `, passes(1));
    });
});
