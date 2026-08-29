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

export const DEFAULT_CANDIDATE = 'E2E Candidate';

/** Escapes a quiz label so it can sit inside an accessible-name RegExp. */
export function escapeForRegExp(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Lobby to the first question.
 *
 * The lobby CTA reads "Start Assessment" with the quiz label in an `sr-only`
 * span, so the accessible name carries both and a label match is enough.
 */
export async function startQuiz(page: Page, label: string, playerName = DEFAULT_CANDIDATE) {
    await page.goto('/');
    await page.getByRole('button', { name: new RegExp(escapeForRegExp(label)) }).click();

    await page.getByLabel('Your Name').fill(playerName);
    await page.getByRole('button', { name: new RegExp(`Begin ${escapeForRegExp(label)}`) }).click();
}

const firstOption = (page: Page) => page.getByRole('button', { name: /^\(a\)/ });
const gameOverBanner = (page: Page) => page.getByText('Game Over!');
const questionHeading = (page: Page) => page.getByRole('heading', { level: 3 });
const nextQuestion = (page: Page) => page.getByRole('button', { name: 'Next Question' });

/**
 * Answers one question and waits for the quiz to move on.
 *
 * Auto-advancing quizzes replace the options in place, so the click has to be
 * followed by proof the question actually changed — otherwise the next call
 * clicks a stale button and answers twice. See QUIZ-053: the app has the same
 * race, and a candidate double-clicking hits it for real.
 */
async function answerOne(page: Page, quiz: Quiz) {
    const option = firstOption(page);
    await expect(option).toBeVisible();

    const previousQuestion = quiz.autoAdvance ? await questionHeading(page).textContent() : null;
    await option.click();

    await (quiz.autoAdvance
        ? waitForNextQuestion(page, previousQuestion)
        : advancePastFeedback(page));
}

async function waitForNextQuestion(page: Page, previousQuestion: string | null) {
    await expect(async () => {
        const over = await gameOverBanner(page).isVisible();
        expect(over || (await questionHeading(page).textContent()) !== previousQuestion).toBe(true);
    }).toPass({ timeout: 15_000 });
}

/**
 * Multiple-choice quizzes show feedback and wait for "Next Question". On the
 * last question the game-over screen replaces the panel instead.
 */
async function advancePastFeedback(page: Page) {
    const advance = nextQuestion(page);
    await expect(advance.or(gameOverBanner(page)).first()).toBeVisible();

    const stillPlaying = await advance.isVisible();
    await (stillPlaying ? advance.click() : Promise.resolve());
}

/**
 * Plays until the game says it is over.
 *
 * Loops to Game Over rather than counting to `totalQuestions`: the count is the
 * right expectation for the domain, but a UI loop that trusts it turns an
 * off-by-one into a timeout on a missing button, which reads as "the quiz is
 * broken" rather than "we clicked once too many". The slack catches a genuinely
 * stuck quiz.
 */
export async function playToGameOver(page: Page, quiz: Quiz) {
    for (let asked = 0; asked < quiz.totalQuestions + 5; asked++) {
        const over = await gameOverBanner(page).isVisible();
        if (over) return;

        await answerOne(page, quiz);
    }

    await expect(gameOverBanner(page), `${quiz.id} never reached Game Over`).toBeVisible();
}
