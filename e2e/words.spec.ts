import { test, expect, type Page } from '@playwright/test';
import { LESSON_TRACK } from './support/candidate';

/**
 * QUIZ-1404. A player reads "subject". A developer can take "branch" for a Git
 * branch, so the code and `CONTEXT.md` keep that word to themselves.
 */
const pages = [
    { name: 'the track page', address: `/?track=${LESSON_TRACK}`, ready: '#start-role-test' },
    { name: 'the chapter page', address: `/?lessons=llm_fundamentals&track=${LESSON_TRACK}`, ready: '.lesson-list-branch-quiz' },
    { name: 'the progress page', address: `/?progress=llm_fundamentals&track=${LESSON_TRACK}`, ready: '.progress-formulas' },
    { name: 'the mistakes page', address: '/?mistakes', ready: 'main h1' },
    { name: 'the reviews page', address: `/?reviews&track=${LESSON_TRACK}`, ready: 'main h1' },
];

const wordsOf = (page: Page) => page.locator('main').innerText();

for (const { name, address, ready } of pages) {
    test(`${name} says subject, and never branch`, async ({ page }) => {
        await page.goto(address);
        await expect(page.locator(ready).first()).toBeVisible();
        await page.waitForLoadState('networkidle');

        expect(await wordsOf(page)).not.toMatch(/branch/i);
    });
}
