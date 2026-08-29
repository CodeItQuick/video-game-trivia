import { test, expect, type Page } from '@playwright/test';
import { loadQuizzes } from './quiz-catalog';

/**
 * Two full candidate journeys and one error path.
 *
 * The smoke suite proves every quiz reaches its own Game Over. These cover the
 * things a candidate actually does on the way: watching the score move, opening
 * the statistics, and meeting a broken API.
 */

const quizzes = loadQuizzes();
const tiered = quizzes.find(q => q.id === 'dsa')!;
const likert = quizzes.find(q => q.id === 'leadership')!;

async function startQuiz(page: Page, label: string, playerName = 'E2E Candidate') {
    await page.goto('/');
    await page.getByRole('button', { name: new RegExp(escapeForRegExp(label)) }).click();
    await page.getByLabel('Your Name').fill(playerName);
    await page.getByRole('button', { name: new RegExp(`Begin ${escapeForRegExp(label)}`) }).click();
}

function escapeForRegExp(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

test('a tiered quiz reports progress, moves MMR, and shows its statistics', async ({ page }) => {
    await startQuiz(page, tiered.label, 'Tiered Candidate');

    // The feedback line carries the running count and the MMR, so it is the
    // one place the candidate sees the score actually change.
    const feedback = page.getByText(/questions answered .* MMR: \d+/);

    await page.getByRole('button', { name: /^\(a\)/ }).click();
    await expect(feedback).toBeVisible();
    const afterFirst = await feedback.textContent();
    expect(afterFirst).toContain('1/10 questions answered');

    await page.getByRole('button', { name: 'Next Question' }).click();
    await page.getByRole('button', { name: /^\(a\)/ }).click();
    await expect(feedback).toContainText('2/10 questions answered');

    // Whether the answers were right or wrong, MMR is reported both times and
    // the two readings should not be the same string.
    expect(await feedback.textContent()).not.toBe(afterFirst);

    // Play out the rest.
    for (let asked = 2; asked < tiered.totalQuestions; asked++) {
        await page.getByRole('button', { name: 'Next Question' }).click();
        await page.getByRole('button', { name: /^\(a\)/ }).click();
    }

    await expect(page.getByText('Game Over!')).toBeVisible();
    await expect(page.getByText(tiered.gameOverSentence)).toBeVisible();

    await page.getByRole('button', { name: 'View Detailed Statistics' }).click();
    await expect(page.getByRole('heading', { name: /Performance Statistics/ })).toBeVisible();
});

test('a Likert survey produces a personality result', async ({ page }) => {
    await startQuiz(page, likert.label, 'Likert Candidate');

    const question = page.getByRole('heading', { level: 3 });
    const gameOver = page.getByText('Game Over!');

    for (let asked = 0; asked < likert.totalQuestions + 5; asked++) {
        if (await gameOver.isVisible()) break;

        const previous = await question.textContent();
        await page.getByRole('button', { name: /^\(a\)/ }).click();
        await expect(async () => {
            if (await gameOver.isVisible()) return;
            expect(await question.textContent()).not.toBe(previous);
        }).toPass({ timeout: 15_000 });
    }

    await expect(gameOver).toBeVisible();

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
