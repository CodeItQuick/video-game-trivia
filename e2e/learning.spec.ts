import { test, expect, type Page, type Response } from '@playwright/test';
import { LESSON_TRACK as TRACK, answerOptions, forgetLessonSteps, openTrack, playToGameOver, startBranch } from './support/candidate';
import { trackBranches } from './support/quiz-catalog';

/**
 * E86 to E88. One player from a first visit to a wrong answer, its practice
 * and a clean start. The rules themselves are tested in the domain and the
 * routes. Only a browser shows that the pages hand over to each other.
 */
const { quiz } = trackBranches.find(branch => branch.branchId === 'llm-fundamentals')!;

const isSecondStepSaved = (response: Response) =>
    response.request().postData() === '{"completed":false,"step":2}';

/** Plays one quiz with the first option each time, which leaves wrong answers. */
async function playOneQuiz(page: Page) {
    await startBranch(page, 'llm-fundamentals');
    await playToGameOver(page, quiz);
}

// QUIZ-1187, QUIZ-1186.
test('a new player gets a first lesson, and continues it at the same step in a cleared browser store', async ({ page }) => {
    await openTrack(page, TRACK);
    await expect(page.locator('.learning-intro')).toBeVisible();
    await page.locator('.learning-next__go').click();
    await expect(page.locator('.lesson-step-count')).toContainText('Step 1 of');
    const saved = page.waitForResponse(isSecondStepSaved);
    await page.locator('.lesson-step-next').click();
    await saved;
    await forgetLessonSteps(page);

    await openTrack(page, TRACK);
    await page.locator('.learning-next__go').click();
    await expect(page.locator('.lesson-step-count')).toContainText('Step 2 of');
});

// QUIZ-1171, QUIZ-1173, QUIZ-1174, QUIZ-1175.
test('a wrong answer is practiced from the results, and the session waits for its player', async ({ page }) => {
    await playOneQuiz(page);
    await page.locator('.sitting-mistakes__practice').click();
    await expect(page.locator('.practice-position')).toContainText('Question 1 of');
    await answerOptions(page).first().click();
    await expect(page.locator('.practice-verdict')).toBeFocused();

    await page.locator('.practice-leave').click();
    await expect(page.locator('#right-answers')).toBeVisible();

    await page.locator('#nav-mistakes').click();
    await page.locator('.mistakes-unfinished a').click();
    await expect(page.locator('.practice-position')).toContainText('Question 2 of');
});

// QUIZ-1181, QUIZ-1184. Every answer of today is due later, so there is a date.
test('the reviews page says when the first review is', async ({ page }) => {
    await playOneQuiz(page);
    await openTrack(page, TRACK);
    await page.locator('.learning-numbers__reviews a').click();
    await expect(page.locator('.reviews-next')).toContainText('The next review is on');
});

// QUIZ-1193.
test('a reset empties the mistakes', async ({ page }) => {
    await playOneQuiz(page);
    await openTrack(page, TRACK);
    page.on('dialog', dialog => dialog.accept());
    await page.locator('.study-settings summary').click();
    await page.locator('#reset-progress').click();
    await expect(page.locator('.learning-intro')).toBeVisible();

    await page.locator('#nav-mistakes').click();
    await expect(page.locator('.mistakes-empty')).toBeVisible();
});
