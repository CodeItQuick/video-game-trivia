import { test, expect } from '@playwright/test';
import { playableQuizzes } from './support/quiz-catalog';
import { questionHeading } from './support/candidate';

/**
 * The lobby card reads as one unit, so the whole surface starts the sitting.
 *
 * This can only be checked on a rendered page: the card is stretched by a
 * pseudo-element on the CTA, and a mounted-component test sees no geometry.
 * Both cases click real coordinates rather than an element, because clicking
 * the body *by locator* is exactly what Playwright refuses once the overlay
 * covers it.
 */

const quiz = playableQuizzes[0]!;

// mouse.click takes viewport coordinates and does no scrolling of its own, so
// the element has to be on screen before its box is read.
const clickCentreOf = async (locator: import('@playwright/test').Locator) => {
    await locator.scrollIntoViewIfNeeded();
    const box = await locator.boundingBox();
    if (!box) throw new Error('the element has no box to click');
    await locator.page().mouse.click(box.x + box.width / 2, box.y + box.height / 2);
};

test('the card body starts the sitting, not just the bar', async ({ page }) => {
    await page.goto('/');

    const card = page.locator('.quiz-card').filter({ has: page.locator(`#start-${quiz.id}`) });

    await clickCentreOf(card.locator('.quiz-card__body'));

    await expect(questionHeading(page)).toBeVisible();
});

test('the topic picker stays above the stretched card', async ({ page }) => {
    await page.goto('/');
    await page.locator(`#topics-toggle-${quiz.id}`).click();

    await clickCentreOf(page.locator(`#topics-${quiz.id} button`).first());

    // Picking a topic drafts it. It must not start the sitting.
    await expect(questionHeading(page)).toHaveCount(0);
    await expect(page.locator(`#topics-toggle-${quiz.id}`)).toContainText('1 picked');
});
