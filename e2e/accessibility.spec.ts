import { test, expect } from '@playwright/test';
import { trackBranches } from './support/quiz-catalog';
import { openTrack, startBranch, playToGameOver, firstOption, nextButton } from './support/candidate';
import { contrastRatio } from './support/styles';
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
        // The app mounts behind didInstallAuth0, which dynamically imports the
        // Auth0 SDK when a tenant is configured, so the track is not in the DOM
        // when `load` fires. Without this the probe reads a null element.
        await expect(page.locator('#start-role-test')).toBeVisible();
        const probe = await page.evaluate(() => ({
            mediaMatches: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            cardCta: getComputedStyle(document.querySelector('#start-role-test')!).transitionDuration,
            card: getComputedStyle(document.querySelector('.branch')!).transitionDuration,
            spinnerAnim: getComputedStyle(document.querySelector('#start-role-test')!).animationDuration,
        }));
        expect(probe.mediaMatches).toBe(true);
        expect(probe.cardCta).toBe('1e-05s');
        expect(probe.spinnerAnim).toBe('1e-05s');
        await expect(page.locator(`#branch-${branchId} a.branch__link`)).toBeVisible();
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
    const endTurnFailed = page.waitForEvent('requestfailed', request => request.url().includes('/api/end-turn'));
    await firstOption(page).click();
    await endTurnFailed;

    // The answer landed and the quiz can go on, so there is nothing for the
    // player to retry. Previously this painted "Failed to advance turn".
    await nextButton(page).click();
    await expect(page.getByText('Question 2 of')).toBeVisible();
    await expect(page.getByText('Failed to advance turn')).toHaveCount(0);
});

test.describe('the result modals are real dialogs', () => {
    const openHistory = async (page: import('@playwright/test').Page) => {
        await startBranch(page, branchId);
        await playToGameOver(page, quiz);
        await page.getByRole('button', { name: 'Review your answers' }).click();
        await expect(page.locator('#question-history-modal')).toBeVisible();
    };

    test('it opens modally, moves focus in and names itself', async ({ page }) => {
        await openHistory(page);

        const dialogState = () => page.locator('#question-history-overlay').evaluate((d: HTMLDialogElement) => ({
            open: d.open,
            isTopLayer: d.matches(':modal'),
            labelledBy: d.getAttribute('aria-labelledby'),
            focusInside: d.contains(document.activeElement),
        }));
        await expect.poll(dialogState).toEqual({
            open: true, isTopLayer: true, labelledBy: 'question-history-title', focusInside: true,
        });
    });

    test('Escape closes it and focus returns to the trigger', async ({ page }) => {
        await openHistory(page);

        await page.keyboard.press('Escape');

        await expect(page.locator('#question-history-modal')).toHaveCount(0);
        await expect(page.getByRole('button', { name: 'Review your answers' })).toBeFocused();
    });

    test('the background is inert while it is open', async ({ page }) => {
        await openHistory(page);

        // A button behind the dialog cannot be reached by the pointer.
        const blocked = await page.getByRole('button', { name: 'Back to the track' })
            .click({ timeout: 1500 })
            .then(() => false, () => true);
        expect(blocked).toBe(true);
    });
});

test('landmark, skip link and nav semantics', async ({ page }) => {
    await page.goto('/?track=backend-developer');
    const landmarks = () => page.evaluate(() => ({
        mains: document.querySelectorAll('main').length,
        navIsButton: document.querySelector('nav [aria-current], nav button')?.tagName,
        deadLinks: document.querySelectorAll('nav a:not([href]), nav a[href="#"]').length,
    }));
    await expect.poll(landmarks).toEqual({ mains: 1, navIsButton: 'BUTTON', deadLinks: 0 });

    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
});

test('an answer option shows the focus ring of every other button', async ({ page }) => {
    await startBranch(page, branchId);
    // The browser draws the ring only after a key. A setup can hold a table that takes
    // the focus first, so the test then moves the focus to the option itself.
    await page.keyboard.press('Tab');
    await firstOption(page).focus();
    await expect(firstOption(page)).toHaveCSS('outline-width', '3px');
    await expect(firstOption(page)).toHaveCSS('outline-color', 'rgb(52, 70, 143)');
    await expect(firstOption(page)).toHaveCSS('outline-offset', '3px');
});

test('the answer options carry a 3:1 boundary', async ({ page }) => {
    await startBranch(page, branchId);
    // Target an answer option by its label. 'button:has(span)' matched the nav
    // button, whose accent border read 4.35 then and passed for the wrong reason.
    const option = firstOption(page);
    await expect(option).toBeVisible();
    const borderRatio = async () => {
        const colors = await option.evaluate(b => ({
            border: getComputedStyle(b).borderColor,
            page: getComputedStyle(document.body).backgroundColor,
        }));
        return contrastRatio(colors.border, colors.page);
    };
    await expect.poll(borderRatio).toBeGreaterThanOrEqual(3);
});

test('the modal heading does not outrank the page h1', async ({ page }) => {
    await startBranch(page, branchId);
    await playToGameOver(page, quiz);
    const fontSizeOf = (selector: string) =>
        page.locator(selector).evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    const h1 = await fontSizeOf('h1');
    await page.getByRole('button', { name: 'Review your answers' }).click();

    await expect.poll(() => fontSizeOf('#question-history-modal h2')).toBeLessThan(h1);
});
