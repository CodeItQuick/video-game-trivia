import { test, expect } from '@playwright/test';
import { playableQuizzes } from './support/quiz-catalog';
import { escapeForRegExp, startQuiz, playToGameOver } from './support/candidate';

/**
 * Two full candidate journeys and one error path.
 *
 * The smoke suite proves every quiz reaches its own results screen. These cover the
 * things a candidate actually does on the way: watching the score move, opening
 * the statistics, and meeting a broken API.
 */


const tiered = playableQuizzes.find(q => q.id === 'dsa')!;
// Every Likert survey is hidden while its scoring is wrong, so this journey
// has nothing to play. It comes back with the first playable one.
const likert = playableQuizzes.find(q => q.answerStyle === 'likert');

test('a tiered quiz reports a final score and shows its statistics', async ({ page }) => {
    await startQuiz(page, tiered.label, 'Tiered Candidate');
    await playToGameOver(page, tiered);

    await expect(page.getByText('Assessment complete')).toBeVisible();
    await expect(page.getByText(tiered.gameOverSentence)).toBeVisible();

    // Since QUIZ-073 the score is not shown during play at all: every quiz
    // auto-advances and the answers are reviewed together at the end. The
    // game-over screen is now the only place the candidate sees the number, so
    // it is the only place this can be asserted.
    await expect(page.getByText(/^\d{3,5}$/)).toBeVisible();
    await expect(page.getByText(/Code Apprentice|Junior Developer|Software Engineer|Senior|Principal/)).toBeVisible();

    await page.getByRole('button', { name: 'View detailed statistics' }).click();
    await expect(page.getByRole('heading', { name: /Performance Statistics/ })).toBeVisible();
});

test('a Likert survey produces a personality result', async ({ page }) => {
    test.skip(likert === undefined, 'no Likert survey is playable');

    await startQuiz(page, likert!.label, 'Likert Candidate');

    await playToGameOver(page, likert!);

    await expect(page.getByText('Assessment complete')).toBeVisible();

    // The result itself, not just the screen: four letters, one per dimension.
    // An empty placeholder here means the server sent no leadershipStyle, which
    // is the failure QUIZ-051 exists to make impossible.
    await expect(page.getByText(/^[DF][AU][TP][SC]$/)).toBeVisible();
    await expect(page.getByText(/^The .+/)).toBeVisible();
});

test('a failing API shows an error and offers a retry, not a blank screen', async ({ page }) => {
    await page.goto('/');

    // Break only the call that starts a game, so the lobby renders first and
    // the failure lands on a deliberate action.
    await page.route('**/api/?questioner_type=*', route => route.abort('failed'));

    await page.getByRole('button', { name: new RegExp(escapeForRegExp(tiered.label)) }).click();

    const alert = page.getByRole('alert');
    await expect(alert).toBeVisible();
    await expect(alert).toContainText(/fail|error|unable|try again/i);
    await expect(page.getByRole('button', { name: 'Dismiss' })).toBeVisible();
});
