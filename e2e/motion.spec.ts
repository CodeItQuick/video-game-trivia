import { test, expect } from '@playwright/test';
import { trackBranches } from './support/quiz-catalog';
import { startBranch, playToGameOver, firstOption, nextButton, questionHeading } from './support/candidate';
import { authoredRules, watchLeavingQuestion } from './support/styles';

/**
 * The two pieces of motion that carry a job: a crossfade that says the question
 * changed, and a press that says the click landed.
 */

const { branchId, quiz } = trackBranches.find(b => b.quiz.answerStyle === 'multiple-choice')!;

test('the question block crossfades on change, and the leaving one is not clickable', async ({ page }) => {
    await startBranch(page, branchId);
    const first = await questionHeading(page).textContent();
    const leavingPointerEvents = await watchLeavingQuestion(page);

    await firstOption(page).click();
    await expect.poll(leavingPointerEvents).toBe('none');
    await nextButton(page).click();
    await expect(questionHeading(page)).not.toHaveText(first!);
});

test('the enter and leave durations stay inside the budget', async ({ page }) => {
    await startBranch(page, branchId);

    // Read the authored rules. The styles are Vue-scoped, so a synthetic
    // element carries no data-v attribute and matches nothing.
    const opacityRule = async (selector: string) =>
        (await authoredRules(page, selector)).find(rule => rule.includes('opacity'));
    const enter = await opacityRule('question-enter-active');
    const leave = await opacityRule('question-leave-active');

    // Chromium preserves the authored unit rather than normalising to seconds.
    expect(enter).toContain('160ms');
    expect(leave).toContain('80ms');
    // The leaving block still holds the previous options. QUIZ-053.
    expect(leave).toContain('pointer-events: none');
});

test('the answer options scale on press, and not under reduced motion', async ({ page }) => {
    await startBranch(page, branchId);
    const option = firstOption(page);
    // ButtonGroup.vue gives each option motion-safe:active:scale-[0.97].
    const scaleOfOption = () => option.evaluate(el => getComputedStyle(el).scale);

    // Release off the option, so the press does not answer the question.
    await option.hover();
    await page.mouse.down();
    await expect.poll(scaleOfOption).toBe('0.97');
    await page.mouse.move(0, 0);
    await page.mouse.up();

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await option.hover();
    await page.mouse.down();
    await expect.poll(scaleOfOption).toBe('none');
});

test('the results screen enters in three staged chunks', async ({ page }) => {
    await startBranch(page, branchId);
    await playToGameOver(page, quiz);

    const enterSteps = () => page.locator('.enter-step').evaluateAll(steps => steps.map(step => {
        const style = getComputedStyle(step);
        return { name: style.animationName, delay: style.animationDelay };
    }));
    // Vue scopes the keyframes, so the name carries a suffix. GameOver.vue.
    const entering = expect.stringMatching(/^game-over-enter/);
    // The right-answers line shares the first chunk with the heading. QUIZ-623.
    await expect.poll(enterSteps).toEqual([
        { name: entering, delay: '0s' },
        { name: entering, delay: '0s' },
        { name: entering, delay: '0.08s' },
        { name: entering, delay: '0.16s' },
    ]);

    // Opt-in, so reduced motion gets no animation rather than a delayed snap.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await startBranch(page, branchId);
    await playToGameOver(page, quiz);
    await expect.poll(enterSteps).toEqual([
        { name: 'none', delay: '0s' },
        { name: 'none', delay: '0s' },
        { name: 'none', delay: '0s' },
        { name: 'none', delay: '0s' },
    ]);
});
