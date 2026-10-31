import { test, expect } from '@playwright/test';
import { trackBranches } from './support/quiz-catalog';
import { openTrack, startBranch, playToGameOver, firstOption } from './support/candidate';
const { branchId, quiz } = trackBranches[0]!;

/**
 * Three accessibility guarantees that only a rendered page can hold: a media
 * query the build cannot check, an accessible name the DOM computes, and an
 * error that must stay off the screen.
 */

test.describe('reduced motion', () => {
    test('the guard freezes motion and the loading state keeps a label', async ({ page }) => {
        // emulateMedia rather than the fixture: test.use({ reducedMotion }) did
        // not reach the context here, and matchMedia stayed false.
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await openTrack(page);
        // The app mounts behind installAuth0, which dynamically imports the
        // Auth0 SDK when a tenant is configured, so the track is not in the DOM
        // when `load` fires. Without this the probe reads a null element.
        await expect(page.locator('.branch__start').first()).toBeVisible();
        const probe = await page.evaluate(() => ({
            mediaMatches: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            cardCta: getComputedStyle(document.querySelector('.branch__start')!).transitionDuration,
            card: getComputedStyle(document.querySelector('.branch')!).transitionDuration,
            spinnerAnim: getComputedStyle(document.querySelector('.branch__start')!).animationDuration,
        }));
        expect(probe.mediaMatches).toBe(true);
        expect(probe.cardCta).toBe('1e-05s');
        expect(probe.spinnerAnim).toBe('1e-05s');
        await expect(page.locator(`#start-branch-${branchId}`)).toBeVisible();
    });
});

test('the close button announces Close', async ({ page }) => {
    await startBranch(page, branchId);
    await playToGameOver(page, quiz);
    await page.getByRole('button', { name: 'Review your answers' }).click();
    await expect(page.getByRole('button', { name: 'Close' })).toBeVisible();
});

test('a failed end-turn does not raise a banner the player cannot act on', async ({ page }) => {
    await page.route('**/api/end-turn**', route => route.abort());

    await startBranch(page, branchId);
    await firstOption(page).click();
    await page.waitForTimeout(600);

    // The answer landed and the next question loaded, so there is nothing for
    // the player to retry. Previously this painted "Failed to advance turn".
    await expect(page.getByText('Failed to advance turn')).toHaveCount(0);
    await expect(firstOption(page)).toBeVisible();
});

test.describe('the result modals are real dialogs', () => {
    const openHistory = async (page: import('@playwright/test').Page) => {
        await startBranch(page, branchId);
        await playToGameOver(page, quiz);
        await page.getByRole('button', { name: 'Review your answers' }).click();
        await page.waitForTimeout(400);
    };

    test('it opens modally, moves focus in and names itself', async ({ page }) => {
        await openHistory(page);

        const state = await page.evaluate(() => {
            const d = document.querySelector('#question-history-overlay') as HTMLDialogElement;
            return {
                open: d.open,
                isTopLayer: d.matches(':modal'),
                labelledBy: d.getAttribute('aria-labelledby'),
                focusInside: d.contains(document.activeElement),
            };
        });
        expect(state).toMatchObject({ open: true, isTopLayer: true, labelledBy: 'question-history-title' });
        expect(state.focusInside).toBe(true);
    });

    test('Escape closes it and focus returns to the trigger', async ({ page }) => {
        await openHistory(page);

        await page.keyboard.press('Escape');
        await page.waitForTimeout(300);

        await expect(page.locator('#question-history-modal')).toHaveCount(0);
        await expect(page.getByRole('button', { name: 'Review your answers' })).toBeFocused();
    });

    test('the background is inert while it is open', async ({ page }) => {
        await openHistory(page);

        // A button behind the dialog cannot be reached by the pointer.
        const blocked = await page.getByRole('button', { name: 'Start another assessment' })
            .click({ timeout: 1500 })
            .then(() => false, () => true);
        expect(blocked).toBe(true);
    });
});

test('landmark, skip link and nav semantics', async ({ page }) => {
    await page.goto('/?track=backend-developer');
    const probe = await page.evaluate(() => ({
        mains: document.querySelectorAll('main').length,
        navIsButton: document.querySelector('nav [aria-current], nav button')?.tagName,
        navLinks: document.querySelectorAll('nav a').length,
    }));
    console.log('PROBE ' + JSON.stringify(probe));
    expect(probe).toMatchObject({ mains: 1, navIsButton: 'BUTTON', navLinks: 0 });

    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
    console.log('FIRST_TAB ' + JSON.stringify(first));
    expect(first).toBe('Skip to content');
});

test('the answer options carry a 3:1 boundary', async ({ page }) => {
    await startBranch(page, branchId);
    // Target an answer option by its label. 'button:has(span)' matched the nav
    // button, whose sage border reads 4.35 and passed for the wrong reason.
    const option = firstOption(page);
    await expect(option).toBeVisible();
    const c = await option.evaluate(b => ({
        border: getComputedStyle(b).borderColor,
        page: getComputedStyle(document.body).backgroundColor,
    }));
    const n = (s: string) => s.match(/\d+/g)!.slice(0, 3).map(Number);
    const lum = (t: number[]) => { const f = (v: number) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
        return 0.2126 * f(t[0]!) + 0.7152 * f(t[1]!) + 0.0722 * f(t[2]!); };
    const [a, b] = [lum(n(c.border)), lum(n(c.page))];
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    console.log('BORDER_RATIO ' + ratio.toFixed(2));
    expect(ratio).toBeGreaterThanOrEqual(3);
});

test('the modal heading does not outrank the page h1', async ({ page }) => {
    await startBranch(page, branchId);
    await playToGameOver(page, quiz);
    const h1 = await page.locator('h1').evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    await page.getByRole('button', { name: 'Review your answers' }).click();
    await page.waitForTimeout(400);
    const h2 = await page.locator('#question-history-modal h2').evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    console.log(`HEADINGS h1=${h1} h2=${h2}`);
    expect(h2).toBeLessThan(h1);
});
