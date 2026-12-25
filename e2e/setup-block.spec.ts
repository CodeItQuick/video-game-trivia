import { test, expect } from '@playwright/test';
import { startBranch } from './support/candidate';

/**
 * QUIZ-1344. A block of a setup in a phone window. Only a browser shows the line breaks, the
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
