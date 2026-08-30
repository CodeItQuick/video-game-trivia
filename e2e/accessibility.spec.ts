import { test, expect } from '@playwright/test';
import { playableQuizzes } from './support/quiz-catalog';
import { startQuiz, playToGameOver } from './support/candidate';
const quiz = playableQuizzes[0]!;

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
        await page.goto('/');
        const probe = await page.evaluate(() => ({
            mediaMatches: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            cardCta: getComputedStyle(document.querySelector('.quiz-card__cta')!).transitionDuration,
            card: getComputedStyle(document.querySelector('.quiz-card')!).transitionDuration,
            spinnerAnim: getComputedStyle(document.querySelector('.quiz-card__cta')!).animationDuration,
        }));
        expect(probe.mediaMatches).toBe(true);
        expect(probe.cardCta).toBe('1e-05s');
        expect(probe.spinnerAnim).toBe('1e-05s');
        await expect(page.locator(`#start-${quiz.id}`)).toContainText('Start Assessment');
    });
});

test('the close button announces Close', async ({ page }) => {
    await startQuiz(page, quiz.label);
    await playToGameOver(page, quiz);
    await page.getByRole('button', { name: 'Review Your Answers' }).click();
    await expect(page.getByRole('button', { name: 'Close' })).toBeVisible();
});

test('a failed end-turn does not raise a banner the player cannot act on', async ({ page }) => {
    await page.route('**/api/end-turn**', route => route.abort());

    await startQuiz(page, quiz.label);
    await page.locator('button:has-text("(a)")').first().click();
    await page.waitForTimeout(600);

    // The answer landed and the next question loaded, so there is nothing for
    // the player to retry. Previously this painted "Failed to advance turn".
    await expect(page.getByText('Failed to advance turn')).toHaveCount(0);
    await expect(page.locator('button:has-text("(a)")').first()).toBeVisible();
});

test.describe('the result modals are real dialogs', () => {
    const openHistory = async (page: import('@playwright/test').Page) => {
        await startQuiz(page, quiz.label);
        await playToGameOver(page, quiz);
        await page.getByRole('button', { name: 'Review Your Answers' }).click();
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
        await expect(page.getByRole('button', { name: 'Review Your Answers' })).toBeFocused();
    });

    test('the background is inert while it is open', async ({ page }) => {
        await openHistory(page);

        // A button behind the dialog cannot be reached by the pointer.
        const blocked = await page.getByRole('button', { name: 'Start New Game' })
            .click({ timeout: 1500 })
            .then(() => false, () => true);
        expect(blocked).toBe(true);
    });
});
