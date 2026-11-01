// A fixed wait guesses how long the next question takes to load.
test('loads the next question', async ({ page }) => {
    await page.getByRole('button', { name: 'Answer' }).click();
    await page.waitForTimeout(600);
    await expect(page.getByRole('heading')).toHaveText('Question 2');
});
