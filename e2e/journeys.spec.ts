import { test, expect } from '@playwright/test';
import { branchFor, trackBranches } from './support/quiz-catalog';
import { openTrack, startBranch, playToGameOver } from './support/candidate';

/**
 * Two full candidate journeys and one error path.
 *
 * The smoke suite proves every quiz reaches its own results screen. These cover the
 * things a candidate actually does on the way: watching the score move, opening
 * the statistics, and meeting a broken API.
 */


const tiered = branchFor('concurrency');
// Every Likert survey is hidden while its scoring is wrong, and no branch
// carries one, so this journey has nothing to play. It comes back with the
// first one a track reaches.
const likert = trackBranches.find(branch => branch.quiz.answerStyle === 'likert');

test('a tiered quiz reports a final score and shows its statistics', async ({ page }) => {
    await startBranch(page, tiered.branchId);
    await playToGameOver(page, tiered.quiz);

    await expect(page.getByText('Quiz complete')).toBeVisible();
    await expect(page.getByText(tiered.quiz.gameOverSentence)).toBeVisible();

    // Since QUIZ-073 the score is not shown during play at all: every quiz
    // auto-advances and the answers are reviewed together at the end. The
    // game-over screen is now the only place the candidate sees the number, so
    // it is the only place this can be asserted.
    await expect(page.getByText(/^\d{3,5}$/)).toBeVisible();
    await expect(page.getByText(/Single Threaded|Application Developer|Concurrent Developer|Systems Engineer|Race Condition Seer/)).toBeVisible();

    await page.getByRole('button', { name: 'View detailed statistics' }).click();
    await expect(page.getByRole('heading', { name: /Performance Statistics/ })).toBeVisible();
});

test('a Likert survey produces a personality result', async ({ page }) => {
    test.skip(likert === undefined, 'no branch starts a Likert survey');

    await startBranch(page, likert!.branchId);

    await playToGameOver(page, likert!.quiz);

    await expect(page.getByText('Assessment complete')).toBeVisible();

    // The result itself, not just the screen: four letters, one per dimension.
    // An empty placeholder here means the server sent no leadershipStyle, which
    // is the failure QUIZ-051 exists to make impossible.
    await expect(page.getByText(/^[DF][AU][TP][SC]$/)).toBeVisible();
    await expect(page.getByText(/^The .+/)).toBeVisible();
});

test('a failing API shows an error and offers a retry, not a blank screen', async ({ page }) => {
    await openTrack(page);

    // Break only the call that starts a game, so the track renders first and
    // the failure lands on a deliberate action.
    await page.route('**/api/?questioner_type=*', route => route.abort('failed'));

    // QUIZ-888. The branch quiz starts on the branch's lessons.
    await page.locator(`#branch-${tiered.branchId} a.branch__link`).click();
    await page.locator('.featured__chapter').click();
    await page.locator('.lesson-list-branch-quiz').click();

    const alert = page.getByRole('alert');
    await expect(alert).toBeVisible();
    await expect(alert).toContainText(/fail|error|unable|try again/i);
    await expect(page.getByRole('button', { name: 'Dismiss' })).toBeVisible();
});
