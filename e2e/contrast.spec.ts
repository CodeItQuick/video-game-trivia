import { test, expect } from '@playwright/test';
import { openTrack } from './support/candidate';
import { screenFaults } from './support/screen-faults';
import { contrastRatio } from './support/styles';

/**
 * Contrast is measured on rendered pixels, not on declared tokens: the cascade
 * can paint a pair the token math never predicted.
 */

test('secondary text clears 4.5:1 on the page background', async ({ page }) => {
    await openTrack(page);

    const colorOf = (selector: string) =>
        page.locator(selector).first().evaluate(el => getComputedStyle(el).color);
    const background = await page.locator('body').evaluate(el => getComputedStyle(el).backgroundColor);
    const ratioOn = async (selector: string) => contrastRatio(await colorOf(selector), background);

    await expect.poll(() => ratioOn('.branch__status')).toBeGreaterThanOrEqual(4.5);
    await expect.poll(() => ratioOn('.track-subtitle')).toBeGreaterThanOrEqual(4.5);
});

// QUIZ-1457.
test('a button of the target toy keeps its words under the mouse', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/?lesson=lost-across-turns&step=2&track=ai-assisted-developer');
    const button = page.getByRole('button', { name: 'Send it in one message' });
    await button.hover();

    const ratioUnderTheMouse = async () => {
        const style = await button.evaluate(el => ({ words: getComputedStyle(el).color, ground: getComputedStyle(el).backgroundColor }));
        return contrastRatio(style.words, style.ground);
    };

    await expect(button).toHaveCSS('background-color', 'rgb(28, 43, 99)');
    await expect.poll(ratioUnderTheMouse).toBeGreaterThanOrEqual(4.5);
});

// An h1 that shows during the load would let a page pass before its content came.
const pagesToRead = [
    { name: 'the track page', address: '/?track=ai-assisted-developer', ready: '.shelf' },
    { name: 'the chapter page', address: '/?lessons=llm_fundamentals&track=ai-assisted-developer', ready: 'main h1' },
    // "Lesson not found" has an h1 too, so the lesson waits for its step count.
    { name: 'the lesson page', address: '/?lesson=what-temperature-changes&track=ai-assisted-developer', ready: '.lesson-step-count' },
    { name: 'the boss fight', address: '/?lesson=what-temperature-changes&step=4&track=ai-assisted-developer', ready: '.fight' },
    { name: 'the progress page', address: '/?progress=llm_fundamentals&track=ai-assisted-developer', ready: 'main h1' },
    { name: 'the mistakes page', address: '/?mistakes', ready: '.mistakes-empty' },
    { name: 'the reviews page', address: '/?reviews&track=ai-assisted-developer', ready: '.reviews-empty' },
    { name: 'the "Track not found" page', address: '/?track=astronaut', ready: 'main h1' },
];

for (const { name, address, ready } of pagesToRead) {
    test(`${name} has no text that is hard to read, and no sideways scroll`, async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(address);
        await expect(page.locator(ready).first()).toBeVisible();

        await expect.poll(() => screenFaults(page)).toEqual({ lowContrast: [], sideways: 0 });
    });
}
