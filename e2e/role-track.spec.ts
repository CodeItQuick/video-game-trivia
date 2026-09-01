import { test, expect } from '@playwright/test';
import { playableQuizzes } from './support/quiz-catalog';
import { playToGameOver } from './support/candidate';

/**
 * QUIZ-118 to QUIZ-120, reshaped by QUIZ-149 and QUIZ-150.
 *
 * The track is only worth the page if a player can start a branch from it and
 * land back on it. What changed is the way in: thirteen branches on a first
 * visit is thirteen decisions and no reason to prefer one, so the ten-question
 * role test is the only action until it is finished.
 *
 * The branch under test is DSA, which is a built branch of the Backend
 * Developer track and is not the first row, so reaching it also proves the rows
 * rendered.
 */
const dsa = playableQuizzes.find(quiz => quiz.id === 'dsa')!;
const roleTest = playableQuizzes.find(quiz => quiz.id === 'backend-developer') ?? dsa;

const openTrack = async (page: import('@playwright/test').Page) => {
    await page.goto('/');
    await page.locator('#open-track').click();
    await expect(page.getByRole('heading', { name: 'Backend Developer' })).toBeVisible();
};

/** Sits the role test to the end and comes back to the track. */
const takeTheRoleTest = async (page: import('@playwright/test').Page) => {
    await page.locator('#start-role-test').click();
    await playToGameOver(page, roleTest);
    await page.getByRole('button', { name: 'Start another assessment' }).click();
    await expect(page.getByRole('heading', { name: 'Backend Developer' })).toBeVisible();
};

test('the track draws every branch of the role', async ({ page }) => {
    await openTrack(page);

    // QUIZ-124 to QUIZ-127 filled the last four branches, so none is unbuilt.
    await expect(page.locator('.branch')).toHaveCount(13);
    await expect(page.locator('.branch--unbuilt')).toHaveCount(0);
    await expect(page.locator('#branch-databases')).not.toContainText('No bank yet');
});

test('a first visit offers the role test and nothing else', async ({ page }) => {
    await openTrack(page);

    await expect(page.locator('.track-score')).toContainText('Take the test to see your level');
    await expect(page.locator('#start-role-test')).toHaveCount(1);
    await expect(page.locator('#start-branch-dsa')).toHaveCount(0);
    await expect(page.locator('#branch-dsa')).toContainText('Locked');
});

test('the role test unlocks every branch and names the role level', async ({ page }) => {
    await openTrack(page);
    await takeTheRoleTest(page);

    await expect(page.locator('#start-branch-dsa')).toHaveCount(1);
    await expect(page.locator('#branch-dsa')).not.toContainText('Locked');
    await expect(page.locator('.track-score')).toContainText('branches at Staff');
    await expect(page.locator('.track-score')).not.toContainText('/ 100');
});

test('a branch is startable from the track and returns to it', async ({ page }) => {
    await openTrack(page);
    await takeTheRoleTest(page);

    await page.locator('#start-branch-dsa').click();
    await playToGameOver(page, dsa);
    await page.getByRole('button', { name: 'Start another assessment' }).click();

    // Back on the track rather than on the lobby.
    await expect(page.getByRole('heading', { name: 'Backend Developer' })).toBeVisible();
    await expect(page.locator('#start-branch-dsa')).toHaveCount(1);
});

test('a track link opens the track directly', async ({ page }) => {
    await page.goto('/?track=backend-developer');

    await expect(page.getByRole('heading', { name: 'Backend Developer' })).toBeVisible();
});

test('a link naming a track that does not exist lands on the lobby', async ({ page }) => {
    await page.goto('/?track=astronaut');

    await expect(page.getByRole('heading', { name: 'Select your assessment' })).toBeVisible();
});
