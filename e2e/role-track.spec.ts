import { test, expect } from '@playwright/test';
import { branchFor, trackBranches, COMPLETION_SENTENCE } from './support/quiz-catalog';
import { openTrack, startBranch, playToGameOver, questionHeading } from './support/candidate';

/**
 * QUIZ-118 to QUIZ-120. The track is only worth the page if a player can start
 * a branch from it and land back on it, with the branch they climbed rated.
 *
 * The branch under test is Concurrency, which is a built branch of the Backend
 * Developer track and is not the first row, so reaching it also proves the
 * rows rendered.
 */
const concurrency = branchFor('concurrency').quiz;

test('the track draws every branch of the role, each startable', async ({ page }) => {
    await openTrack(page);

    // QUIZ-124 to QUIZ-127 filled the last four branches, so none is unbuilt.
    await expect(page.locator('.branch')).toHaveCount(11);
    await expect(page.locator('.branch--unbuilt')).toHaveCount(0);
    await expect(page.locator('#branch-databases')).not.toContainText('No bank yet');
    await expect(page.locator('#branch-databases a.branch__link')).toHaveCount(1);
});

test('a branch is startable from its lessons and the track shows it rated', async ({ page }) => {
    await openTrack(page);
    await expect(page.locator('#branch-concurrency .branch__branch-quiz-start')).toHaveText('Take the whole-branch quiz');

    await startBranch(page, 'concurrency');
    await playToGameOver(page, concurrency);
    await page.getByRole('button', { name: 'Back to the track' }).click();

    // QUIZ-889. The sitting started on the branch's lessons, so it returns
    // there. QUIZ-1118: the chapter and the card now show the whole-branch quiz.
    await expect(page.locator('.lesson-list-branch-quiz')).toHaveText('Retake the whole-branch quiz');
    await page.locator('.lesson-back').click();
    await expect(page.locator('#branch-concurrency .branch__branch-quiz-start')).toHaveText('Retake the whole-branch quiz');
});

test('a track link opens the track directly', async ({ page }) => {
    await page.goto('/?track=backend-developer');

    await expect(page.getByRole('heading', { name: 'Backend Developer' })).toBeVisible();
});

// QUIZ-892. Backend Developer is unlisted until its branches have lessons.
test('the start page opens AI-Assisted Developer', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'AI-Assisted Developer' })).toBeVisible();
});

test('the navbar does not name the unlisted track', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('nav').getByRole('button', { name: 'AI-Assisted Developer' })).toHaveCount(1);
    await expect(page.locator('nav').getByRole('button', { name: 'Backend Developer' })).toHaveCount(0);
    // QUIZ-993. Forward Deployment Engineer is listed.
    await expect(page.locator('nav').getByRole('button', { name: 'Forward Deployment Engineer' })).toHaveCount(1);
});

// QUIZ-889. The chapter starts a quiz on one topic, through the same start as a branch.
test('a topic quiz starts from the branch lessons', async ({ page }) => {
    await page.goto('/?lessons=llm_fundamentals');

    await page.locator('.lesson-group-quiz').first().click();

    await expect(questionHeading(page)).toBeVisible();
    await expect(page.getByText('Question 1 of 10')).toBeVisible();
});

test('a link naming a track that does not exist says so', async ({ page }) => {
    await page.goto('/?track=astronaut');

    // QUIZ-308. A mistyped link used to open the Backend Developer track, and
    // with a second track that sat the player on the wrong one unannounced.
    await expect(page.getByRole('heading', { name: 'Track not found' })).toBeVisible();
});

/**
 * One case per branch: start it, answer every question, and check the results
 * screen belongs to *that* quiz. QUIZ-298 moved this off `lobby-smoke.spec.ts`
 * when the lobby went.
 *
 * This is the case the browser is still needed for. A branch can name a
 * questioner with nothing behind it and nothing throws: `QuestionerFactory`
 * falls through to `new Questioner()` and serves developer questions under
 * another quiz's name. `resolves-its-own-views.test.ts` covers the registry
 * half without a browser; only a real sitting covers the server half.
 */
test.describe('every branch plays end to end', () => {
    for (const { branchId, quiz } of trackBranches) {
        test(`${branchId} reaches its own results screen`, async ({ page }) => {
            await startBranch(page, branchId);
            await playToGameOver(page, quiz);

            await expect(page.getByText(/^(Quiz|Assessment) complete$/)).toBeVisible();

            // Exactly one completion sentence, and it is this quiz's. Asserting
            // the whole set rather than "mine is present" is what rules out the
            // developer fallback, and it does so without a per-quiz condition:
            // for `developer` the expected sentence simply is the fallback one.
            await expect(
                page.getByText(COMPLETION_SENTENCE),
                `${branchId} did not render its own results screen`,
            ).toHaveText([quiz.gameOverSentence]);
        });
    }
});
