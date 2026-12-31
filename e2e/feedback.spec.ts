import { test, expect } from '@playwright/test';
import { answerOptions, nextButton, playToGameOver, startBranch, verdict } from './support/candidate';
import { trackBranches } from './support/quiz-catalog';

/**
 * QUIZ-1243. Feedback from the reply to an answer, and from the review after the quiz.
 * Only a browser shows that the form works by keyboard.
 */
const { branchId, quiz } = trackBranches[0]!;

test('a player gives feedback on an answered question by keyboard, and the quiz stays where it is', async ({ page }) => {
    await startBranch(page, branchId);
    await answerOptions(page).first().click();

    await page.getByText('Give feedback on this question').focus();
    await page.keyboard.press('Enter');
    await page.getByLabel('What do you think of it?').selectOption('More than one answer seems correct');
    await page.getByRole('button', { name: 'Send feedback' }).press('Enter');
    await expect(page.getByText('Your feedback is saved. Thank you.')).toBeFocused();
    await expect(verdict(page)).toBeVisible();

    await nextButton(page).click();
    await expect(page.getByText('Question 2 of')).toBeVisible();
});

test('feedback that fails is sent again from the review of a finished quiz', async ({ page }) => {
    await startBranch(page, branchId);
    await playToGameOver(page, quiz);
    await page.getByRole('button', { name: 'Review your answers' }).click();
    const report = page.getByRole('dialog').locator('.question-report').first();
    await report.getByText('Give feedback on this question').click();
    await report.getByLabel('What do you think of it?').selectOption('The question was clear');

    await page.route('**/api/question-reports**', route => route.abort(), { times: 1 });
    await report.getByRole('button', { name: 'Send feedback' }).click();
    await expect(report.getByRole('alert')).toHaveText('Your feedback was not saved. Send it again.');
    await report.getByRole('button', { name: 'Send feedback' }).click();
    await expect(report.getByRole('status')).toHaveText('Your feedback is saved. Thank you.');
});
