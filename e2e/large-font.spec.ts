import { test, expect } from '@playwright/test';
import { LESSON_TRACK as TRACK } from './support/candidate';

/**
 * QUIZ-1485. A wide screen of a player whose browser has a default font of 24 px. A width in rem is
 * larger there and a width in px is not. Only a browser has a layout to check.
 */
test.use({ viewport: { width: 1280, height: 800 }, launchOptions: { args: ['--blink-settings=defaultFontSize=24'] } });

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveCSS('font-size', '24px');
});

test('the shelf leaves out the words that are for a phone', async ({ page }) => {
    await page.goto(`/?lesson=where-reasoning-models-break&step=1&track=${TRACK}`);
    await page.getByText('I think so').click();
    await page.getByRole('button', { name: 'Lock it in' }).click();

    await expect(page.getByRole('button', { name: 'The plan', exact: true })).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.pull__asked')).toBeHidden();
    // It stays for a screen reader.
    await expect(page.locator('.pull__status')).toHaveCSS('width', '1px');
});

test('the missed line is not there twice', async ({ page }) => {
    await page.goto(`/?lesson=references-that-do-not-exist&step=1&track=${TRACK}`);
    await page.getByText('I think so').click();
    await page.getByRole('button', { name: 'Lock it in' }).click();
    await page.getByRole('button', { name: 'Show me the answer' }).click();

    await expect(page.getByRole('heading', { name: 'You missed line 9.' })).toBeVisible();
    await expect(page.locator('.lens__missed')).toBeHidden();
});
