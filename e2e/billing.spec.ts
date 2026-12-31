import { test, expect, type Page } from '@playwright/test';

/**
 * QUIZ-953. The locked view and the upgrade button, in a browser.
 *
 * The suite server has no Stripe keys, so it locks nothing. Each test
 * answers the server's billing fields itself, and the rest of the response
 * stays real. The server side of the lock is in server/tests/billing-route.test.js.
 */
const lockEveryBranchButTheFirst = async (page: Page) => {
    await page.route('**/api/track?**', async route => {
        const response = await route.fetch();
        const track = await response.json();
        const branches = track.branches.map((branch: { id: string }, index: number) => ({ ...branch, locked: index > 0 }));
        const lockedTrack = { ...track, branches, billing: { enabled: true, subscribed: false } };
        await route.fulfill({ response, json: lockedTrack });
    });
};

test('a paid branch says that it is for subscribers', async ({ page }) => {
    await lockEveryBranchButTheFirst(page);

    await page.goto('/?track=ai-assisted-developer');

    await expect(page.locator('#branch-prompting')).toContainText('Subscribers only');
    await expect(page.locator('#branch-llm-fundamentals')).not.toContainText('Subscribers only');
});

test('a player with no account is asked to log in to subscribe', async ({ page }) => {
    await lockEveryBranchButTheFirst(page);

    await page.goto('/?track=ai-assisted-developer');

    await expect(page.locator('#subscribe')).toHaveText('Log in to subscribe');
});

test('a locked lesson says that it needs a subscription', async ({ page }) => {
    await page.route('**/api/lessons/*', route => route.fulfill({ status: 402, json: { subscriptionRequired: true } }));

    await page.goto('/?lesson=prompting-any');

    await expect(page.locator('#lesson-locked')).toContainText('This subject needs a subscription.');
});
