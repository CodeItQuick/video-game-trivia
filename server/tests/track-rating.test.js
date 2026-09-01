import { describe, it, expect, beforeEach } from 'vitest';
import { createRequire } from 'module';
import { readyApp } from './support/app.js';

/**
 * QUIZ-147. A branch is rated on the share of its bank the player has answered
 * correctly, and QUIZ-151 ranks that against the same counts across players.
 *
 * The rating used to be the tier a sitting stalled at, which fell when a player
 * got three wrong. These tests seed correct answers rather than play, because
 * an answer index against a shuffled ordering is a guess and a rung needs ten
 * of them to land.
 *
 * The app reaches its stores through require, so this file does too: an import
 * would build a second in-memory store and read an empty one.
 */
const require = createRequire(import.meta.url);
const answeredStore = require('../src/answered-questions.js').createAnsweredQuestions();
const { questionKey } = require('../src/question-key.js');
const { questionerForPlayer, bankSize, ADAPTIVE_DRAW } = require('../src/player-questioner.js');
const { QUESTION_CAP } = require('../src/domain/dist/role-track.js');

/** The bank this player is allowed, in the order QUIZ-148 capped it to. */
function bankFor(playerId, questionerType) {
    const { questioner } = questionerForPlayer(
        questionerType, ADAPTIVE_DRAW, new Set(), new Set(), [], playerId,
    );
    return ['easy', 'medium', 'hard', 'extreme'].flatMap(tier => questioner[tier]);
}

/**
 * Records questions `from` through `from + count` of this player's bank as
 * answered, correctly or not. The offset is how a test marks one set right and
 * a different set wrong.
 */
async function answer(playerId, questionerType, count, correct = true, from = 0) {
    for (const question of bankFor(playerId, questionerType).slice(from, from + count)) {
        await answeredStore.record(playerId, questionerType, questionKey(question));
        await answeredStore.markAnswer(playerId, questionerType, questionKey(question), correct);
    }
}

describe('GET /api/track ratings', () => {
    let app;

    beforeEach(async () => {
        app = (await readyApp()).fastify;
    });

    const branchesFor = async (query) =>
        JSON.parse((await app.inject({ method: 'GET', url: `/api/track${query}` })).body).branches;

    const find = (branches, id) => branches.find(branch => branch.id === id);

    it('rates a branch the player has never sat as not started', async () => {
        const branches = await branchesFor('?player_id=stranger');

        expect(find(branches, 'dsa').rating)
            .toEqual({ level: 0, label: 'Not started', correct: 0, of: QUESTION_CAP, accuracy: null });
    });

    it('rates a quarter of the bank as Junior', async () => {
        await answer('quarter-player', 'dsa', bankSize('dsa') / 4);

        expect(find(await branchesFor('?player_id=quarter-player'), 'dsa').rating)
            .toMatchObject({ level: 1, label: 'Junior' });
    });

    it('rates the whole bank as Staff, which is the only way to reach it', async () => {
        await answer('complete-player', 'dsa', bankSize('dsa'));

        expect(find(await branchesFor('?player_id=complete-player'), 'dsa').rating)
            .toMatchObject({ level: 4, label: 'Staff', correct: bankSize('dsa') });
    });

    it('rates a bank answered wrongly throughout as not started', async () => {
        await answer('wrong-player', 'dsa', bankSize('dsa'), false);

        expect(find(await branchesFor('?player_id=wrong-player'), 'dsa').rating.level).toBe(0);
    });

    it('never falls, because a count of correct answers cannot', async () => {
        await answer('steady-player', 'dsa', 20);
        const before = find(await branchesFor('?player_id=steady-player'), 'dsa').rating.level;

        await answer('steady-player', 'security', bankSize('security'), false);
        const after = find(await branchesFor('?player_id=steady-player'), 'dsa').rating.level;

        expect(after).toBe(before);
    });

    it('reports the accuracy a player has shown on the branch', async () => {
        await answer('accurate-player', 'dsa', 4);

        expect(find(await branchesFor('?player_id=accurate-player'), 'dsa').rating.accuracy).toBe(100);
    });

    it('leaves accuracy null on a branch the player has answered nothing on', async () => {
        await answer('narrow-player', 'dsa', 4);

        expect(find(await branchesFor('?player_id=narrow-player'), 'security').rating.accuracy).toBeNull();
    });

    it('separates how far through the bank a player is from how convincingly', async () => {
        await answer('halting-player', 'code-quality', 10);
        await answer('halting-player', 'code-quality', 4, false, 10);

        const rating = find(await branchesFor('?player_id=halting-player'), 'code-quality').rating;

        expect(rating.correct).toBe(10);
        expect(rating.accuracy).toBeLessThan(100);
    });

    it('leaves the other branches of the track unrated by that sitting', async () => {
        await answer('one-branch-only', 'dsa', 20);

        expect(find(await branchesFor('?player_id=one-branch-only'), 'security').rating.level).toBe(0);
    });

    it('rates every branch that has a bank', async () => {
        const branches = await branchesFor('?player_id=stranger');

        // A branch with no bank rates null; that path is exercised in
        // domain/tests/branch-rating.test.ts, since this track has no such
        // branch left.
        for (const branch of branches) {
            expect(branch.rating, branch.id).not.toBeNull();
        }
    });

    it('rates every built branch as not started when no player is named', async () => {
        const branches = await branchesFor('');

        for (const branch of branches.filter(branch => branch.built)) {
            expect(branch.rating.level).toBe(0);
        }
    });
});

describe('GET /api/track cohort', () => {
    let app;

    beforeEach(async () => {
        app = (await readyApp()).fastify;
    });

    const branchesFor = async (query) =>
        JSON.parse((await app.inject({ method: 'GET', url: `/api/track${query}` })).body).branches;

    const find = (branches, id) => branches.find(branch => branch.id === id);

    it('withholds a percentile until the cohort is big enough to mean anything', async () => {
        await answer('lonely', 'devops', 20);

        const cohort = find(await branchesFor('?player_id=lonely'), 'devops').cohort;

        expect(cohort.percentile).toBeNull();
        expect(cohort.plays).toBeGreaterThan(0);
    });

    it('ranks a branch against what other players answered correctly, once there are enough', async () => {
        for (let player = 0; player < 25; player++) {
            await answer(`crowd-${player}`, 'security', 10);
        }
        await answer('the-best', 'security', bankSize('security'));

        const cohort = find(await branchesFor('?player_id=the-best'), 'security').cohort;

        expect(cohort.plays).toBeGreaterThanOrEqual(26);
        // Staff beats every one of the twenty-five at Junior, and ties nobody.
        expect(cohort.percentile).toBeGreaterThanOrEqual(95);
    });

    // A tie beating nobody is `cohortRank`'s rule and is asserted on the pure
    // function in domain/tests/cohort-rank.test.ts. It cannot be asserted here:
    // the in-memory store lives for the whole process, so every other test file
    // that answers a question is in this cohort too.
    it('ranks a player above one who has answered less of the same bank', async () => {
        for (let player = 0; player < 25; player++) {
            await answer(`pack-${player}`, 'concurrency', 10);
        }
        await answer('ahead-of-the-pack', 'concurrency', 30);
        await answer('behind-the-pack', 'concurrency', 10);

        const ahead = find(await branchesFor('?player_id=ahead-of-the-pack'), 'concurrency').cohort;
        const behind = find(await branchesFor('?player_id=behind-the-pack'), 'concurrency').cohort;

        expect(ahead.percentile).toBeGreaterThan(behind.percentile);
    });

    it('puts a cohort on every branch that has a bank', async () => {
        const branches = await branchesFor('?player_id=stranger');

        for (const branch of branches) {
            expect(branch.cohort, branch.id).not.toBeNull();
        }
    });

    it('names no player in the counts it ranks against', async () => {
        await answer('private-player', 'observability', 12);

        const counts = await answeredStore.correctCountDistributionsFor(['observability']);

        expect(counts.observability).toEqual(expect.arrayContaining([12]));
        expect(JSON.stringify(counts)).not.toContain('private-player');
    });
});
