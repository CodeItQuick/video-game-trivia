import { test, expect, type Page } from '@playwright/test';
import { LESSON_TRACK as TRACK } from './support/candidate';

/**
 * E80 and E81. Progress is kept on the server under this browser's id, so it
 * survives a reload and a new browser session, and the counts are current
 * after a return by an in-page link.
 */

// The first lesson of How LLMs Work, in the topic Sampling & Reproducibility of five lessons.
const FIRST_TOPIC_COUNT = '#branch-llm-fundamentals .branch__topic-count';

/**
 * Opens the last step of the first lesson of How LLMs Work, which completes it,
 * and waits for the completion to reach the server. The request of step 1 can finish
 * late, so the wait names the request that completes the lesson.
 */
async function completeFirstLesson(page: Page) {
    await page.goto(`/?lessons=llm_fundamentals&track=${TRACK}`);
    const firstLesson = page.locator('.lesson-list-title').first();
    const firstHref = await firstLesson.getAttribute('href');
    await page.goto(firstHref!);
    const stepCount = await page.locator('.lesson-step-count').textContent();
    const lastStep = stepCount!.trim().split(' ').at(-1);
    const completion = page.waitForResponse(response => response.url().includes('/progress') && response.request().postDataJSON()?.completed === true);
    await page.goto(`${firstHref}&step=${lastStep}`);
    await completion;
}

// QUIZ-1129.
test('a completed lesson stays complete after a reload and in a new browser session', async ({ page, browser }) => {
    await completeFirstLesson(page);
    await page.goto(`/?track=${TRACK}`);
    await page.reload();

    await expect(page.locator(FIRST_TOPIC_COUNT).first()).toHaveText('1/5');

    const storageState = await page.context().storageState();
    const secondSession = await browser.newContext({ storageState });
    const secondPage = await secondSession.newPage();
    await secondPage.goto(`/?track=${TRACK}`);
    await expect(secondPage.locator(FIRST_TOPIC_COUNT).first()).toHaveText('1/5');
    await secondSession.close();
});

// QUIZ-1137.
test('the counts are current after a return by an in-page link, with no reload', async ({ page }) => {
    await completeFirstLesson(page);

    await page.locator('.lesson-list-link').click();
    await expect(page.locator('.lesson-list-completed')).toContainText('Lessons 1 of');

    await page.locator('.lesson-back').first().click();
    await expect(page.locator(FIRST_TOPIC_COUNT).first()).toHaveText('1/5');
});
