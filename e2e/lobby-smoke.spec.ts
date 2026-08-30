import { test, expect } from '@playwright/test';
import { hiddenQuizzes, playableQuizzes, COMPLETION_SENTENCE } from './support/quiz-catalog';
import { startQuiz, playToGameOver } from './support/candidate';

/**
 * One case per registered quiz: start it, answer every question, and check the
 * results screen belongs to *that* quiz.
 *
 * This is the test the ticket exists for. A quiz can be registered in the lobby
 * with no questioner behind it and nothing throws: `QuestionerFactory.create`
 * falls through to `new Questioner()`, and `GameOver.vue` resolves its
 * definition with `?? quizRegistry[0]!`. The result is a working button that
 * serves developer questions under another quiz's name. No unit test sees it,
 * and validate-quiz.mjs cannot either, because every file is present.
 */


test.describe('every registered quiz plays end to end', () => {
    test('the lobby lists every playable quiz', async ({ page }) => {
        await page.goto('/');

        // Sorted both sides on purpose. The catalog is ordered by id and the
        // lobby renders quizRegistry order, and nothing promises those agree —
        // asserting the rendered order would be inventing a guarantee.
        const headings = await page.getByRole('heading', { level: 2 }).allInnerTexts();

        expect(headings.sort()).toEqual(playableQuizzes.map(quiz => quiz.label).sort());
    });

    for (const quiz of hiddenQuizzes) {
        test(`${quiz.id} is not offered while it is hidden`, async ({ page }) => {
            await page.goto('/');

            await expect(page.getByRole('heading', { name: quiz.label })).toHaveCount(0);
        });
    }

    for (const quiz of playableQuizzes) {
        test(`${quiz.id} reaches its own results screen`, async ({ page }) => {
            await startQuiz(page, quiz.label);
            await playToGameOver(page, quiz);

            await expect(page.getByText('Assessment complete')).toBeVisible();

            // Exactly one completion sentence, and it is this quiz's. Asserting
            // the whole set rather than "mine is present" is what rules out the
            // developer fallback, and it does so without a per-quiz condition:
            // for `developer` the expected sentence simply is the fallback one.
            await expect(
                page.getByText(COMPLETION_SENTENCE),
                `${quiz.id} did not render its own results screen`,
            ).toHaveText([quiz.gameOverSentence]);
        });
    }
});
