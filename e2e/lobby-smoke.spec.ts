import { test, expect, type Page } from '@playwright/test';
import { loadQuizzes, DEVELOPER_FALLBACK_SENTENCE, type Quiz } from './quiz-catalog';

/**
 * One case per registered quiz: start it, answer every question, and check the
 * Game Over screen belongs to *that* quiz.
 *
 * This is the test the ticket exists for. A quiz can be registered in the lobby
 * with no questioner behind it and nothing throws: `QuestionerFactory.create`
 * falls through to `new Questioner()`, and `GameOver.vue` resolves its
 * definition with `?? quizRegistry[0]!`. The result is a working button that
 * serves developer questions under another quiz's name. No unit test sees it,
 * and validate-quiz.mjs cannot either, because every file is present.
 */

const quizzes = loadQuizzes();

/** Lobby to the first question. */
async function startQuiz(page: Page, quiz: Quiz, playerName: string) {
    await page.goto('/');

    // The CTA reads "Start Assessment" with the quiz label in an sr-only span,
    // so the accessible name carries both.
    await page.getByRole('button', { name: new RegExp(escapeForRegExp(quiz.label)) }).click();

    await page.getByLabel('Your Name').fill(playerName);
    await page.getByRole('button', { name: new RegExp(`Begin ${escapeForRegExp(quiz.label)}`) }).click();
}

/**
 * Plays to the end.
 *
 * Multiple-choice quizzes show feedback and wait for "Next Question"; Likert
 * surveys set `autoAdvance` and move on by themselves. Branching on the
 * definition rather than probing the DOM matters: an `isVisible()` check races
 * the re-render and reports false before Vue has swapped the panel in.
 */
async function playToGameOver(page: Page, quiz: Quiz) {
    const gameOver = page.getByText('Game Over!');
    const question = page.getByRole('heading', { level: 3 });
    const advance = page.getByRole('button', { name: 'Next Question' });

    // Loop until the game says it is over rather than counting to
    // totalQuestions. The count is the right expectation for the domain, but a
    // UI loop that trusts it turns any off-by-one into a timeout on a missing
    // button, which reads as "the quiz is broken" rather than "we clicked once
    // too many". The slack catches a genuinely stuck quiz.
    for (let asked = 0; asked < quiz.totalQuestions + 5; asked++) {
        if (await gameOver.isVisible()) return;

        const firstOption = page.getByRole('button', { name: /^\(a\)/ });
        await expect(firstOption).toBeVisible();

        // Auto-advancing quizzes replace the options in place, so the click has
        // to be followed by proof the question actually changed. Without it the
        // next iteration can click a stale button and answer twice.
        const previousQuestion = quiz.autoAdvance ? await question.textContent() : null;

        await firstOption.click();

        if (quiz.autoAdvance) {
            await expect(async () => {
                if (await gameOver.isVisible()) return;
                expect(await question.textContent()).not.toBe(previousQuestion);
            }).toPass({ timeout: 15_000 });
            continue;
        }

        // Not the last question: the feedback panel offers the next one. On the
        // last, the game-over screen replaces it instead.
        await expect(advance.or(gameOver).first()).toBeVisible();
        if (await advance.isVisible()) await advance.click();
    }

    await expect(gameOver, `${quiz.id} never reached Game Over`).toBeVisible();
}

function escapeForRegExp(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

test.describe('every registered quiz plays end to end', () => {
    test('the lobby lists exactly the registered quizzes', async ({ page }) => {
        await page.goto('/');

        for (const quiz of quizzes) {
            await expect(
                page.getByRole('heading', { name: quiz.label, exact: true }),
                `${quiz.id} is missing from the lobby`,
            ).toBeVisible();
        }
    });

    for (const quiz of quizzes) {
        test(`${quiz.id} reaches its own Game Over screen`, async ({ page }) => {
            await startQuiz(page, quiz, 'E2E Candidate');
            await playToGameOver(page, quiz);

            await expect(page.getByText('Game Over!')).toBeVisible();

            // The assertion that matters: its own sentence, not the fallback's.
            await expect(
                page.getByText(quiz.gameOverSentence),
                `${quiz.id} did not render its own Game Over screen`,
            ).toBeVisible();

            if (quiz.id !== 'developer') {
                await expect(
                    page.getByText(DEVELOPER_FALLBACK_SENTENCE),
                    `${quiz.id} fell back to the Developer quiz's Game Over screen`,
                ).toHaveCount(0);
            }
        });
    }
});
