import { expect, type Page } from '@playwright/test';
import type { Quiz } from './quiz-catalog';

/**
 * Driving a candidate through a sitting: the steps every spec needs, none of
 * the assertions a spec is about.
 *
 * Nothing here decides what a test asserts. The one `expect` is
 * `toBeVisible()` on the control about to be clicked, which is Playwright's
 * wait rather than a claim about behaviour.
 */

/** Escapes a quiz label so it can sit inside an accessible-name RegExp. */
export function escapeForRegExp(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * The lobby to the first question, for the one spec that is still about the
 * lobby. `lobby-smoke.spec.ts` and this retire together in QUIZ-298; every
 * other spec enters through `startBranch`.
 *
 * The lobby CTA reads "Start assessment" with the quiz label in an `sr-only`
 * span, so the accessible name carries both and a label match is enough.
 */
export async function startQuiz(page: Page, label: string) {
    await page.goto('/');
    await page.getByRole('button', { name: new RegExp(escapeForRegExp(label)) }).click();
}

/**
 * The track, from a cold start. QUIZ-297.
 *
 * The one place that knows how the app is entered. While the lobby is still
 * the landing page this takes a click to get past it; QUIZ-298 makes `/` the
 * track and this becomes the `goto` alone.
 */
export async function openTrack(page: Page) {
    await page.goto('/');
    await page.locator('#open-track').click();
    await expect(page.getByRole('heading', { name: 'Backend Developer' })).toBeVisible();
}

/**
 * The track to the first question. QUIZ-144 removed the name screen that used
 * to sit between them, so this is one click.
 *
 * By branch id rather than by quiz id: the branch `clean-code` starts the quiz
 * `clean-code-book`, and `#start-branch-<id>` names the branch. `branchFor` in
 * `quiz-catalog.ts` maps one to the other.
 *
 * Every branch starts from a cold track. `dependsOn` renders an "After X"
 * hint and gates nothing, which `CONTEXT.md` holds as an invariant.
 */
export async function startBranch(page: Page, branchId: string) {
    await openTrack(page);

    const start = page.locator(`#start-branch-${branchId}`);
    await expect(start).toBeVisible();
    await start.click();
}

/**
 * The answer options, by the group that names them.
 *
 * Not by their text: the options render their answer alone, so there is no
 * stable name to match on and "the first one" is only expressible by position
 * within the set. Selecting by the `(a)` prefix broke the day that prefix was
 * dropped; the group survives a relabelling.
 */
export const answerOptions = (page: Page) =>
    page.getByRole('group', { name: 'Answer options' }).getByRole('button');

export const firstOption = (page: Page) => answerOptions(page).first();
const gameOverBanner = (page: Page) => page.getByText('Assessment complete');
/**
 * The question on the table. QUIZ-144 made this the signal that a sitting has
 * started: the name field used to stand in for it, and there is no longer one.
 * The track's branch labels are level 2, so level 3 is the question alone.
 */
export const questionHeading = (page: Page) => page.getByRole('heading', { level: 3 });

/**
 * How far into the sitting the quiz is, as "Question 3 of 10".
 *
 * This is what says the quiz moved on, not the question text. Four DSA
 * questions read "Which structure fits?", so a sitting that drew two of them
 * in a row left the text unchanged while the quiz had in fact advanced, and
 * the wait below timed out on a working app. The counter is monotonic, so it
 * cannot collide. Every quiz renders it.
 */
const positionInSitting = (page: Page) => page.getByText(/Question \d+ of \d+/).first();

/**
 * Answers one question and waits for the quiz to move on.
 *
 * Every quiz auto-advances (QUIZ-073), so the options are replaced in place and
 * the click has to be followed by proof the question actually changed. Without
 * that, the next call clicks a stale button and answers twice. QUIZ-053 fixed
 * the same race in the app; this wait is what keeps the test honest about it
 * rather than dependent on the fix.
 */
async function answerOne(page: Page) {
    const option = firstOption(page);
    await expect(option).toBeVisible();

    const previousPosition = await positionInSitting(page).textContent();
    await option.click();
    await waitForNextQuestion(page, previousPosition);
}

async function waitForNextQuestion(page: Page, previousPosition: string | null) {
    await expect(async () => {
        const over = await gameOverBanner(page).isVisible();
        if (over) return;

        expect(await positionInSitting(page).textContent()).not.toBe(previousPosition);
    }).toPass({ timeout: 15_000 });
}

/**
 * Plays until the game says it is over.
 *
 * Loops to the results screen rather than counting to `totalQuestions`: the count is the
 * right expectation for the domain, but a UI loop that trusts it turns an
 * off-by-one into a timeout on a missing button, which reads as "the quiz is
 * broken" rather than "we clicked once too many". The slack catches a genuinely
 * stuck quiz.
 */
export async function playToGameOver(page: Page, quiz: Quiz) {
    for (let asked = 0; asked < quiz.totalQuestions + 5; asked++) {
        const over = await gameOverBanner(page).isVisible();
        if (over) return;

        await answerOne(page);
    }

    await expect(gameOverBanner(page), `${quiz.id} never reached the results screen`).toBeVisible();
}
