// A web-first assertion waits for the condition, not for a time.
test('loads the next question', async ({ page }) => {
    await page.getByRole('button', { name: 'Answer' }).click();
    await expect(page.getByRole('heading')).toHaveText('Question 2');
});
