import { test, expect } from '@playwright/test';
import { openTrack } from './support/candidate';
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

    await expect.poll(() => ratioOn('.branch__measures')).toBeGreaterThanOrEqual(4.5);
    await expect.poll(() => ratioOn('.track-subtitle')).toBeGreaterThanOrEqual(4.5);
});
