import { test, expect } from '@playwright/test';
import { openTrack } from './support/candidate';

/**
 * Contrast is measured on rendered pixels, not on declared tokens: the cascade
 * can paint a pair the token math never predicted.
 */

const ratio = (fg: string, bg: string) => {
    const parse = (c: string) => c.match(/\d+/g)!.slice(0, 3).map(Number);
    const lum = (t: number[]) => {
        const f = (v: number) => {
            const c = v / 255;
            return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * f(t[0]!) + 0.7152 * f(t[1]!) + 0.0722 * f(t[2]!);
    };
    const [a, b] = [lum(parse(fg)), lum(parse(bg))];
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

test('secondary text clears 4.5:1 on the page background', async ({ page }) => {
    await openTrack(page);

    const pairs = await page.evaluate(() => {
        const bg = getComputedStyle(document.body).backgroundColor;
        const pick = (sel: string) => {
            const el = document.querySelector(sel);
            return el ? getComputedStyle(el).color : null;
        };
        return { bg, measures: pick('.branch__measures'), subtitle: pick('.track-subtitle') };
    });

    expect(ratio(pairs.measures!, pairs.bg)).toBeGreaterThanOrEqual(4.5);
    expect(ratio(pairs.subtitle!, pairs.bg)).toBeGreaterThanOrEqual(4.5);
});
