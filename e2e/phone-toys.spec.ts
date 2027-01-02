import { test, expect, type Page } from '@playwright/test';
import { LESSON_TRACK as TRACK } from './support/candidate';

/**
 * The review of E113. What a player needs stays on the screen of a phone that
 * shows the bars of its browser. Only a browser has a layout to check.
 */
test.use({ viewport: { width: 390, height: 664 } });

const openToy = async (page: Page, lessonId: string) => {
    await page.goto(`/?lesson=${lessonId}&step=1&track=${TRACK}`);
    await page.getByText('I think so').click();
    await page.getByRole('button', { name: 'Lock it in' }).click();
};

// QUIZ-1451.
test('the first answer stays above the Stop button while the second one comes', async ({ page }) => {
    await openToy(page, 'temperature-zero-still-varies');
    await page.getByRole('button', { name: 'Ask it again' }).click();

    await expect(page.getByRole('button', { name: 'Stop' })).toBeVisible();
    const firstAnswer = await page.locator('.stop-run__job').boundingBox();
    const stopBar = await page.locator('.stop-run__actions').boundingBox();

    expect(firstAnswer!.y + firstAnswer!.height).toBeLessThan(stopBar!.y);
});

// QUIZ-1452.
test('the bar at 0 is on the screen when its toy opens', async ({ page }) => {
    await openToy(page, 'one-run-is-one-draw');

    await expect(page.locator('.draw__handle')).toBeInViewport({ ratio: 1 });
    await expect(page.getByText('No two alike')).toBeInViewport({ ratio: 1 });
});

// The review of E112.
test('a bar that starts higher is on the screen with its question when its toy opens', async ({ page }) => {
    await openToy(page, 'what-makes-someone-good-at-prompting');

    await expect(page.locator('.draw__handle')).toBeInViewport({ ratio: 1 });
    // The header stays on top of the page, so the question has to start below it.
    const gapBelowHeader = () => page.evaluate(() =>
        document.querySelector('#draw-question')!.getBoundingClientRect().top - document.querySelector('nav')!.getBoundingClientRect().bottom);
    await expect.poll(gapBelowHeader).toBeGreaterThan(0);
});

// The review of E116. Its bar hangs from the middle line, and not from the ground.
test('a bar that hangs is on the screen when its toy opens', async ({ page }) => {
    await openToy(page, 'fewer-tokens-better-answers');

    await expect(page.locator('.draw__handle')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('#draw-question')).toBeInViewport({ ratio: 1 });
});

// QUIZ-1561 and QUIZ-1571. Each question is long, and the bar is on the screen together with it.
for (const { lesson, width } of [
    { lesson: 'can-a-judge-grade-correctness', width: 320 },
    { lesson: 'can-a-judge-grade-correctness', width: 390 },
    { lesson: 'what-a-reported-gap-says', width: 320 },
]) {
    test(`a long question starts below the header in ${lesson} on a screen ${width} wide`, async ({ page }) => {
        await page.setViewportSize({ width, height: 664 });
        await openToy(page, lesson);

        const gapBelowHeader = () => page.evaluate(() =>
            document.querySelector('#draw-question')!.getBoundingClientRect().top - document.querySelector('nav')!.getBoundingClientRect().bottom);
        await expect.poll(gapBelowHeader).toBeGreaterThan(0);
        await expect(page.locator('.draw__handle')).toBeInViewport({ ratio: 1 });
    });
}

// The review of E116. On the shortest phones the handle matters more than the question.
test('the handle is on the screen of a phone of 320 by 568', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await openToy(page, 'fewer-tokens-better-answers');

    await expect(page.locator('.draw__handle')).toBeInViewport({ ratio: 1 });
});

for (const { lesson, width } of [
    { lesson: 'can-a-judge-grade-correctness', width: 320 },
    { lesson: 'a-is-b-but-not-b-is-a', width: 375 },
]) {
    test(`the captions of ${lesson} stay on their panel on a screen ${width} wide`, async ({ page }) => {
        await page.setViewportSize({ width, height: 664 });
        await openToy(page, lesson);
        // A caption can take one line more in the font of the site.
        await page.evaluate(async () => { await document.fonts.ready; });

        const roomBelowLowestCaption = () => page.evaluate(() => {
            const bottoms = [...document.querySelectorAll('.draw__caption')].map(caption => caption.getBoundingClientRect().bottom);
            return document.querySelector('.draw__side')!.getBoundingClientRect().bottom - Math.max(...bottoms);
        });
        await expect.poll(roomBelowLowestCaption).toBeGreaterThan(0);
    });
}

// QUIZ-1455. A short phone, one in between, and a tall one.
for (const height of [664, 700, 844]) {
    test.describe(`on a screen ${height} high`, () => {
        test.use({ viewport: { width: 390, height } });

        // The page keeps the headline of the bet, out of sight, so this asks for the one with these words.
        const gapBelowHeader = async (page: Page, name: string) => {
            const headline = await page.getByRole('heading', { name }).boundingBox();
            const header = await page.locator('nav').first().boundingBox();
            return headline!.y - (header!.y + header!.height);
        };

        test('the verdict of a drawing is below the header', async ({ page }) => {
            await openToy(page, 'what-developers-think-they-gained');
            await page.getByRole('button', { name: 'Show me the clock' }).click();

            await expect(page.getByRole('heading', { name: '19% slower.' })).toBeInViewport({ ratio: 1 });
            await expect.poll(() => gapBelowHeader(page, '19% slower.')).toBeGreaterThan(0);
        });

        // QUIZ-1479.
        test('both gaps and their captions are in sight with the verdict', async ({ page }) => {
            await openToy(page, 'how-sure-a-model-says-it-is');
            await page.getByRole('button', { name: 'Show me the gap' }).click();

            await expect.poll(() => gapBelowHeader(page, '0.6 to 5.4 points.')).toBeGreaterThan(0);
            await expect(page.locator('.draw__value').getByText('0.6 points', { exact: true })).toBeInViewport({ ratio: 1 });
            await expect(page.locator('.draw__value').getByText('5.4 points', { exact: true })).toBeInViewport({ ratio: 1 });
            await expect(page.getByText('Smallest gap', { exact: true })).toBeInViewport({ ratio: 1 });
            await expect(page.getByText('Largest gap', { exact: true })).toBeInViewport({ ratio: 1 });
        });

        test('the bar for tricks and its caption are in sight with the verdict', async ({ page }) => {
            await openToy(page, 'what-makes-someone-good-at-prompting');
            await page.getByRole('button', { name: 'Show me the tricks' }).click();

            await expect.poll(() => gapBelowHeader(page, '1%.')).toBeGreaterThan(0);
            await expect(page.locator('.draw__value').getByText('1%', { exact: true })).toBeInViewport({ ratio: 1 });
            await expect(page.getByText('Tricks', { exact: true })).toBeInViewport({ ratio: 1 });
            await expect(page.getByText('Clear requirements', { exact: true })).toBeInViewport({ ratio: 1 });
        });

        test('the headline of a round at the shield is in sight after the press', async ({ page }) => {
            await openToy(page, 'orders-hidden-in-an-email');
            await page.getByRole('button', { name: 'Send 100 emails' }).click();
            await page.getByRole('button', { name: 'Add the rule and send 100 more' }).click();

            await expect(page.getByRole('heading', { name: '22 got in.' })).toBeInViewport({ ratio: 1 });
            await expect.poll(() => gapBelowHeader(page, '22 got in.')).toBeGreaterThan(0);
        });
    });
}

// QUIZ-1477. The bar sticks to the edge of the screen, and where its height is no whole number of pixels, a part
// of one pixel can fall outside. Its padding is 14 px, so the words are all there.
const WHOLE_BAR = 0.98;
for (const { lessonId, pages } of [
    { lessonId: 'near-misses-hurt-most', pages: ['Shipping', 'Refunds, sale items'] },
    { lessonId: 'where-reasoning-models-break', pages: ['The plan', 'The group'] },
]) {
    test(`the new answer is on the screen after each pull in ${lessonId}`, async ({ page }) => {
        await openToy(page, lessonId);
        const answer = page.locator('.pull__status');

        await page.getByRole('button', { name: pages[0], exact: true }).click();
        await expect(answer).toContainText(pages[0]!);
        await expect(answer).toBeInViewport({ ratio: WHOLE_BAR });

        // No scroll in between.
        await page.getByRole('button', { name: pages[1], exact: true }).click();
        await expect(answer).toContainText(pages[1]!);
        await expect(answer).toBeInViewport({ ratio: WHOLE_BAR });
    });
}

// QUIZ-1480. A short phone, a smaller one, and a phone held sideways.
for (const { width, height } of [{ width: 390, height: 500 }, { width: 320, height: 568 }, { width: 844, height: 390 }]) {
    test.describe(`on a screen of ${width} by ${height}`, () => {
        test.use({ viewport: { width, height } });

        test('a part is in sight when the toy opens', async ({ page }) => {
            await openToy(page, 'where-reasoning-models-break');
            const part = page.getByRole('button', { name: 'The plan', exact: true });
            // Held sideways, the screen cuts its lower edge.
            await expect(part).toBeInViewport({ ratio: 0.5 });

            // A part under the answer is in the viewport too, so this asks what stands there.
            const isCovered = await part.evaluate(button => {
                const { left, top, width: partWidth, height: partHeight } = button.getBoundingClientRect();
                return !button.contains(document.elementFromPoint(left + partWidth / 2, top + partHeight / 2));
            });
            expect(isCovered).toBe(false);
        });
    });
}

// QUIZ-1482. The line itself can be 720 px above the verdict.
test('the missed line is in sight with the verdict, on both lists', async ({ page }) => {
    await openToy(page, 'references-that-do-not-exist');
    const missed = page.locator('.lens__missed');

    await page.getByRole('button', { name: 'Show me the answer' }).click();
    await expect(page.getByRole('heading', { name: 'You missed line 9.' })).toBeInViewport({ ratio: 1 });
    await expect(missed).toContainText('Varga 2014, Naps on night shifts');
    await expect(missed).toBeInViewport({ ratio: 1 });

    await page.getByRole('button', { name: 'Try another list' }).click();
    await page.getByRole('button', { name: 'Costa 2012, Bees in the city' }).click();
    await page.getByRole('button', { name: 'Hand it out' }).click();
    await expect(page.getByRole('heading', { name: 'You missed line 3.' })).toBeInViewport({ ratio: 1 });
    await expect(missed).toContainText('Haas 2015, Bees on roof gardens');
    await expect(missed).toBeInViewport({ ratio: 1 });
});

// QUIZ-1580. Not a phone: the glass is round and beside the lines only on a wide screen.
test('the glass leaves the mark beside a long line in sight on a wide screen', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await openToy(page, 'references-that-do-not-exist');
    await page.getByRole('button', { name: 'Show me the answer' }).click();
    await page.getByRole('button', { name: 'Try another list' }).click();
    await page.locator('.lens__line').nth(3).click();
    await page.getByRole('button', { name: 'Hand it out' }).click();

    const roomBesideGlass = () => page.evaluate(() => {
        const glass = document.querySelector('.lens__glass--end')!.getBoundingClientRect();
        const mark = [...document.querySelectorAll('.lens__looked')].at(-1)!.getBoundingClientRect();
        const middle = { x: glass.left + glass.width / 2, y: glass.top + glass.height / 2 };
        const nearest = { x: Math.min(mark.right, middle.x), y: Math.max(mark.top, Math.min(middle.y, mark.bottom)) };
        return Math.hypot(nearest.x - middle.x, nearest.y - middle.y) - glass.width / 2;
    });
    // The glass moves for a moment, and it has to be clear when it stops.
    await page.evaluate(async () => { await document.fonts.ready; });
    await page.evaluate(async () => { await Promise.all(document.getAnimations().map(animation => animation.finished)); });
    expect(await roomBesideGlass()).toBeGreaterThan(0);
});
