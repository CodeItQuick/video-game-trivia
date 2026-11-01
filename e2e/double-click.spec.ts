import { test, expect } from '@playwright/test';
import { trackBranches } from './support/quiz-catalog';
import { startBranch, firstOption } from './support/candidate';

/**
 * QUIZ-053: a candidate double-clicking an answer must not answer twice.
 *
 * Every quiz auto-advances, so the options are replaced in place and the second
 * click of a double-click lands on the *next* question, in the same screen
 * position, before the candidate has read a word of it. On a scored quiz they
 * lose a question they never saw. On the 99-item work-style survey it skews a
 * factor score, and the result is a profile an employer may act on.
 *
 * Asserted by counting `/api/answer-question` requests rather than by reading
 * the screen. Multiple-choice quizzes render no progress counter, and "how many
 * answers were submitted" is the claim anyway — the screen is downstream of it.
 *
 * The unit tests cover the guard directly. This covers what they cannot: a real
 * browser dispatching two real clicks at browser speed against a real re-render.
 */

/** One per answer style: the two paths render different option counts. */
const oneOfEachStyle = ['multiple-choice', 'likert']
    .map(style => trackBranches.find(branch => branch.quiz.answerStyle === style))
    .filter((branch): branch is NonNullable<typeof branch> => branch !== undefined);

test.describe('a double-click answers one question', () => {
    for (const { branchId, quiz } of oneOfEachStyle) {
        test(`${quiz.id} ignores the second click`, async ({ page }) => {
            let answersSubmitted = 0;
            await page.route('**/api/answer-question**', route => {
                answersSubmitted++;
                return route.continue();
            });

            await startBranch(page, branchId);

            const option = firstOption(page);
            await expect(option).toBeVisible();
            const firstQuestion = await page.getByRole('heading', { level: 3 }).textContent();

            // Two clicks with nothing awaited between them. `dblclick` is one
            // gesture; this is the candidate who clicks again because the first
            // felt unresponsive, which is the case that actually happens.
            await option.click({ noWaitAfter: true });
            await option.click({ force: true, noWaitAfter: true }).catch(() => {
                // The guard disables the button, so Playwright may refuse the
                // second click. That is the fix working, not a failure.
            });

            // Let the app settle on whichever question it landed on.
            await expect(async () => {
                const heading = await page.getByRole('heading', { level: 3 }).textContent();
                expect(heading).not.toBe(firstQuestion);
            }).toPass({ timeout: 15_000 });

            expect(
                answersSubmitted,
                `${quiz.id}: a double-click submitted ${answersSubmitted} answers`,
            ).toBe(1);
        });
    }
});

test('the answer buttons are disabled while an answer is in flight', async ({ page }) => {
    const { branchId } = oneOfEachStyle[0]!;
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
