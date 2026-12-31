import { test, expect } from '@playwright/test';
import { trackBranches } from './support/quiz-catalog';
import { startBranch, firstOption, doubleClickFirstOption, countAnswersSubmitted } from './support/candidate';

/**
 * QUIZ-053: a candidate double-clicking an answer must not answer twice.
 *
 * The reply to an answer (QUIZ-1401) replaces the options in place, so a second
 * click lands on what came after. Only a multiple-choice quiz has a reply, and no
 * track holds a survey today.
 *
 * Asserted by counting `/api/answer-question` requests rather than by reading
 * the screen. Multiple-choice quizzes render no progress counter, and "how many
 * answers were submitted" is the claim anyway — the screen is downstream of it.
 *
 * The unit tests cover the guard directly. This covers what they cannot: a real
 * browser dispatching two real clicks at browser speed against a real re-render.
 */

const { branchId } = trackBranches.find(branch => branch.quiz.answerStyle === 'multiple-choice')!;

test('a double-click answers one question', async ({ page }) => {
    const answersSubmitted = await countAnswersSubmitted(page);

    await startBranch(page, branchId);
    await doubleClickFirstOption(page);

    expect(answersSubmitted()).toBe(1);
});

test('the answer buttons are disabled while an answer is in flight', async ({ page }) => {
    await startBranch(page, branchId);

    // Hold the answer request open until the assertion has run, so the
    // in-flight window lasts as long as the test needs it.
    let releaseAnswer: () => void = () => {};
    const answerHeld = new Promise<void>(resolve => { releaseAnswer = resolve; });
    await page.route('**/api/answer-question**', async route => {
        await answerHeld;
        await route.continue();
    });

    const option = firstOption(page);
    await expect(option).toBeVisible();
    await option.click({ noWaitAfter: true });

    await expect(option).toBeDisabled();
    releaseAnswer();
});
