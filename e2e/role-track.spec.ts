import { test, expect } from '@playwright/test';
import { playableQuizzes } from './support/quiz-catalog';
import { playToGameOver } from './support/candidate';

/**
 * QUIZ-118 to QUIZ-120, with the header of QUIZ-150.
 *
 * The track is only worth the page if a player can start a branch from it and
 * land back on it. QUIZ-153 removed the gate QUIZ-149 put in front of the
 * branches: the role test is the recommendation, by placement, and never the
 * only way in.
 *
 * The branch under test is DSA, which is a built branch of the Backend
 * Developer track and is not the first row, so reaching it also proves the rows
 * rendered.
 */
const dsa = playableQuizzes.find(quiz => quiz.id === 'dsa')!;

const openTrack = async (page: import('@playwright/test').Page) => {
    await page.goto('/');
    await page.locator('#open-track').click();
    await expect(page.getByRole('heading', { name: 'Backend Developer' })).toBeVisible();
};

test('the track draws every branch of the role, each startable', async ({ page }) => {
    await openTrack(page);

    // QUIZ-124 to QUIZ-127 filled the last four branches, so none is unbuilt.
    await expect(page.locator('.branch')).toHaveCount(13);
    await expect(page.locator('.branch--unbuilt')).toHaveCount(0);
    await expect(page.locator('#branch-databases')).not.toContainText('No bank yet');
    await expect(page.locator('#start-branch-databases')).toHaveCount(1);
});

test('a first visit offers the role test and the branches together', async ({ page }) => {
    await openTrack(page);

    await expect(page.locator('#start-role-test')).toHaveCount(1);
    await expect(page.locator('#start-branch-dsa')).toHaveCount(1);
    await expect(page.locator('#branch-dsa')).not.toContainText('Locked');
});

test('the header names the role level and counts the branches at Staff', async ({ page }) => {
    await openTrack(page);

    await expect(page.locator('.track-score')).toContainText('Backend Developer');
    await expect(page.locator('.track-score')).toContainText('branches at Staff');
    await expect(page.locator('.track-score')).not.toContainText('/ 100');
});

test('a branch is startable from the track and returns to it', async ({ page }) => {
    await openTrack(page);

    await expect(page.locator('#branch-dsa')).toContainText('Not started');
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
