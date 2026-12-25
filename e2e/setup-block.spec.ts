import { test, expect } from '@playwright/test';
import { startBranch } from './support/candidate';

/**
 * QUIZ-1344, QUIZ-1345. A block, a table and a list of a setup in a phone window. Only a browser shows the line breaks, the
 * width of the page and the way of the keyboard. The bank question changes with each run, so the
 * test puts its own setup into the reply of the server.
 */
const LOG_LINE = `02:00:01 GET /orders?note=<script>document.title='run'</script> ${'x'.repeat(80)}`;

test('a block keeps its lines, shows a script as text, and scrolls inside itself', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.route('**/api/ask-question**', async route => {
        const response = await route.fetch();
        const question = await response.json();
        await route.fulfill({ response, json: { ...question, setup: `The log says:\n\`\`\`log\n${LOG_LINE}\n02:00:02 stop\n\`\`\`` } });
    });
    await startBranch(page, 'fundamentals');

    const block = page.getByRole('region', { name: 'Log' });
    await expect.poll(() => block.innerText()).toBe(`${LOG_LINE}\n02:00:02 stop`);
    await expect(page).not.toHaveTitle('run');
    const widths = () => page.evaluate(() => ({
        isPageWider: document.documentElement.scrollWidth > window.innerWidth,
        isBlockScrolled: document.querySelector('pre')!.scrollWidth > document.querySelector('pre')!.clientWidth,
    }));
    await expect.poll(widths).toEqual({ isPageWider: false, isBlockScrolled: true });

    await page.locator('#quit-quiz').focus();
    await page.keyboard.press('Tab');
    await expect(block).toBeFocused();
    await expect(block).toHaveCSS('outline-style', 'solid');
});

const TABLE_AND_LIST = [
    '| Cache | Hit rate | Memory | Restart | Owner |',
    '| --- | --- | --- | --- | --- |',
    '| Local | 90% | 200 MB | Empty | Checkout |',
    '| Shared | 60% | 4 GB | Full | Platform |',
    '1. A deploy starts.',
    '2. Each server restarts.',
].join('\n');

for (const width of [375, 320]) {
    test(`a table of five columns scrolls inside itself at ${width} px, and a list shows its numbers`, async ({ page }) => {
        await page.setViewportSize({ width, height: 812 });
        await page.route('**/api/ask-question**', async route => {
            const response = await route.fetch();
            const question = await response.json();
            await route.fulfill({ response, json: { ...question, setup: TABLE_AND_LIST } });
        });
        await startBranch(page, 'fundamentals');

        const table = page.getByRole('region', { name: 'Table' });
        await expect(table.getByRole('columnheader')).toHaveText(['Cache', 'Hit rate', 'Memory', 'Restart', 'Owner']);
        await expect(table.getByRole('rowheader')).toHaveText(['Local', 'Shared']);
        const widths = () => table.evaluate(box => ({
            isPageWider: document.documentElement.scrollWidth > window.innerWidth,
            isTableScrolled: box.scrollWidth > box.clientWidth,
        }));
        await expect.poll(widths).toEqual({ isPageWider: false, isTableScrolled: true });

        await page.locator('#quit-quiz').focus();
        await page.keyboard.press('Tab');
        await expect(table).toBeFocused();

        const list = page.locator('.question-setup').getByRole('list');
        await expect(list.getByRole('listitem')).toHaveText(['A deploy starts.', 'Each server restarts.']);
        await expect(list).toHaveCSS('list-style-type', 'decimal');
    });
}
