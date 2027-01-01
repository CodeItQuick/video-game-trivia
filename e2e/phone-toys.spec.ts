import { test, expect, type Page } from '@playwright/test';
import { LESSON_TRACK as TRACK } from './support/candidate';

/**
 * The review of E113. What a player needs stays on the screen of a phone that
 * shows the bars of its browser. Only a browser has a layout to check.
 */
test.use({ viewport: { width: 390, height: 664 } });

const openToy = async (page: Page, lessonId: string) => {
    await page.goto(`/?lesson=${lessonId}&step=1&track=${TRACK}`);
    await page.getByText('I think so').click();
    await page.getByRole('button', { name: 'Lock it in' }).click();
};

// QUIZ-1451.
test('the first answer stays above the Stop button while the second one comes', async ({ page }) => {
    await openToy(page, 'temperature-zero-still-varies');
    await page.getByRole('button', { name: 'Ask it again' }).click();

    await expect(page.getByRole('button', { name: 'Stop' })).toBeVisible();
    const firstAnswer = await page.locator('.stop-run__job').boundingBox();
    const stopBar = await page.locator('.stop-run__actions').boundingBox();

    expect(firstAnswer!.y + firstAnswer!.height).toBeLessThan(stopBar!.y);
});

// QUIZ-1452.
test('the bar at 0 is on the screen when its toy opens', async ({ page }) => {
    await openToy(page, 'one-run-is-one-draw');

    await expect(page.locator('.draw__handle')).toBeInViewport({ ratio: 1 });
    await expect(page.getByText('No two alike')).toBeInViewport({ ratio: 1 });
});

// The review of E112.
test('a bar that starts higher is on the screen with its question when its toy opens', async ({ page }) => {
    await openToy(page, 'what-makes-someone-good-at-prompting');

    await expect(page.locator('.draw__handle')).toBeInViewport({ ratio: 1 });
    // The header stays on top of the page, so the question has to start below it.
    const gapBelowHeader = () => page.evaluate(() =>
        document.querySelector('#draw-question')!.getBoundingClientRect().top - document.querySelector('nav')!.getBoundingClientRect().bottom);
    await expect.poll(gapBelowHeader).toBeGreaterThan(0);
});
