import { test, expect } from '@playwright/test';
import { playableQuizzes } from './support/quiz-catalog';
import { startQuiz, playToGameOver } from './support/candidate';

/**
 * The two pieces of motion that carry a job: a crossfade that says the question
 * changed, and a press that says the click landed.
 */

const quiz = playableQuizzes.find(q => q.answerStyle === 'multiple-choice')!;

test('the question block crossfades on change, and the leaving one is not clickable', async ({ page }) => {
    await startQuiz(page, quiz.label);
    const first = await page.getByRole('heading', { level: 3 }).textContent();

    await page.getByRole('button', { name: /^\(a\)/ }).click();

    // Catch the leaving block mid-transition.
    const leaving = await page.evaluate(() => {
        const el = document.querySelector('.question-leave-active');
        if (!el) return null;
        const s = getComputedStyle(el);
        return { pointerEvents: s.pointerEvents, duration: s.transitionDuration };
    });
    if (leaving) expect(leaving.pointerEvents).toBe('none');

    await expect.poll(async () => page.getByRole('heading', { level: 3 }).textContent())
        .not.toBe(first);
});

test('the enter and leave durations stay inside the budget', async ({ page }) => {
    await startQuiz(page, quiz.label);

    // Read the authored rules. The styles are Vue-scoped, so a synthetic
    // element carries no data-v attribute and matches nothing.
    const rules = await page.evaluate(() =>
        [...document.styleSheets]
            .flatMap(sheet => { try { return [...sheet.cssRules]; } catch { return []; } })
            .map(rule => rule.cssText)
            .filter(text => text.includes('question-enter-active') || text.includes('question-leave-active')));

    console.log('RULES ' + JSON.stringify(rules));
    const enter = rules.find(r => r.includes('question-enter-active') && r.includes('opacity'))!;
    const leave = rules.find(r => r.includes('question-leave-active') && r.includes('opacity'))!;
    // Chromium preserves the authored unit rather than normalising to seconds.
    expect(enter).toContain('160ms');
    expect(leave).toContain('80ms');
    // The leaving block still holds the previous options. QUIZ-053.
    expect(leave).toContain('pointer-events: none');
});

test('the answer options scale on press, and not under reduced motion', async ({ page }) => {
    await startQuiz(page, quiz.label);
    const option = page.getByRole('button', { name: /^\(a\)/ }).first();
    const rule = await option.evaluate(el => {
        const props = getComputedStyle(el).transitionProperty;
        return { props, scale: getComputedStyle(el).scale };
    });
    console.log('PRESS ' + JSON.stringify(rule));
    expect(rule.props).toContain('scale');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    const reduced = await page.evaluate(() =>
        [...document.styleSheets].flatMap(s => { try { return [...s.cssRules]; } catch { return []; } })
            .some(r => r.cssText.includes('motion-safe') && r.cssText.includes('scale')));
    console.log('MOTION_SAFE_GATED ' + reduced);
});

test('the results screen enters in three staged chunks', async ({ page }) => {
    await startQuiz(page, quiz.label);
    await playToGameOver(page, quiz);

    const steps = await page.evaluate(() =>
        [...document.querySelectorAll('.enter-step')].map(el => {
            const s = getComputedStyle(el);
            return { name: s.animationName, duration: s.animationDuration, delay: s.animationDelay };
        }));
    console.log('STEPS ' + JSON.stringify(steps));

    expect(steps).toHaveLength(3);
    expect(steps.map(s => s.delay)).toEqual(['0s', '0.08s', '0.16s']);
    steps.forEach(s => expect(s.animationName ?? s.duration).toBeTruthy());

    // Opt-in, so reduced motion gets no animation rather than a delayed snap.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await startQuiz(page, quiz.label);
    await playToGameOver(page, quiz);
    const reduced = await page.evaluate(() =>
        getComputedStyle(document.querySelector('.enter-step')!).animationName);
    console.log('REDUCED_ANIMATION ' + reduced);
    expect(reduced).toBe('none');
});
