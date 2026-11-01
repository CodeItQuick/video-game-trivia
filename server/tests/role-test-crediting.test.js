import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRequire } from 'module';
import { readyApp } from './support/app.js';
import { seededRandom } from './support/random.js';

// The app reaches its stores through require, so an import here would build a
// second in-memory store and read an empty one.
const require = createRequire(import.meta.url);

/**
 * QUIZ-133. The role sitting draws from thirteen banks. Filing its answers
 * under `backend-developer` would credit none of the branches the player just
 * played, and a second sitting would repeat the same ten questions.
 */
let handler;
let player;
let nextPlayer = 0;

// The sitting draws its banks and questions at random. A seeded draw repeats on
// every run, so a count of branches cannot come up short by chance.
beforeEach(async () => {
    vi.spyOn(Math, 'random').mockImplementation(seededRandom(1));
    handler = await readyApp();
    nextPlayer++;
    player = `role-player-${nextPlayer}`;
});

afterEach(() => vi.restoreAllMocks());

async function sitRoleTest(playerId, count = 10) {
    const app = handler.fastify;
    const identity = playerId === null ? '' : `&player_id=${playerId}`;
    const start = await app.inject({
        method: 'GET',
        url: `/api/?questioner_type=backend-developer${identity}`,
    });
    const body = JSON.parse(start.body);
    if (!body.gameInstanceMade) return body;

    const { sessionId } = body;

    const asked = [];
    for (let answeredSoFar = 0; answeredSoFar < count; answeredSoFar++) {
        const question = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        asked.push(JSON.parse(question.body).question);
        await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
    }
    return { ...body, asked, sessionId };
}

/** The branches of the Backend Developer track that have a bank. */
function branchTypes() {
    const { backendDeveloperTrack, isBuilt } = require('../src/domain/dist/role-track');
    return backendDeveloperTrack.branches.filter(isBuilt).map(branch => branch.questionerType);
}

describe('the role test starts at all', () => {
    it('makes a game instance for a visitor with no player id', async () => {
        const sitting = await sitRoleTest(null, 0);

        expect(sitting.gameInstanceMade).toBe(true);
    });

    it('serves ten questions that are not blank', async () => {
        const sitting = await sitRoleTest(player, 10);

        expect(sitting.asked.filter(stem => stem && stem.length > 0)).toHaveLength(10);
    });
});

describe('crediting a role sitting to the banks it drew from', () => {
    it('records answers against the branches, not against backend-developer', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        await sitRoleTest(player, 10);

        const own = await answered.keysFor(player, 'backend-developer');

        expect(own.size).toBe(0);
    });

    it('records ten answers spread across the branch banks', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        await sitRoleTest(player, 10);

        const perBranch = await Promise.all(
            branchTypes().map(type => answered.keysFor(player, type)),
        );

        expect(perBranch.reduce((total, keys) => total + keys.size, 0)).toBe(10);
    });

    it('touches ten different branches, so the rotation is real', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        await sitRoleTest(player, 10);

        const perBranch = await Promise.all(
            branchTypes().map(type => answered.keysFor(player, type)),
        );

        expect(perBranch.filter(keys => keys.size > 0)).toHaveLength(10);
    });

    it('gives the branches an accuracy, so the track can rate them', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        await sitRoleTest(player, 10);

        const accuracy = await answered.accuracyFor(player, branchTypes());

        const graded = Object.values(accuracy).reduce((total, branch) => total + branch.answered, 0);
        expect(graded).toBe(10);
    });

});

/**
 * QUIZ-154. A tier is a property of the climb, and the role test holds one
 * climb across thirteen banks. It used to be filed under the branch the last
 * question came from, so the role test wrote rows it could never read back and
 * overwrote branch tiers with a number from a different quiz.
 */
describe('the tier a role sitting reaches', () => {
    const tiers = () => require('../src/player-tier').createPlayerTier();

    it('is recorded under the track, not under a branch', async () => {
        await sitRoleTest(player, 10);

        expect(await tiers().tierFor(player, 'backend-developer'))
            .toMatch(/^(easy|medium|hard|extreme)$/);
    });

    it('leaves the branch tiers alone, so one quiz cannot rate another', async () => {
        await sitRoleTest(player, 10);

        const branchTiers = await Promise.all(
            branchTypes().map(type => tiers().tierFor(player, type))
        );

        expect(branchTiers.filter(Boolean)).toEqual([]);
    });

    // One answer moves nothing: the climb needs two consecutive correct or
    // three consecutive wrong. So the tier read back is the tier it started
    // from, which is the resume QUIZ-075 promised and never delivered here.
    it('starts the next role test where the last one reached', async () => {
        await tiers().record(player, 'backend-developer', 'hard');

        await sitRoleTest(player, 1);

        expect(await tiers().tierFor(player, 'backend-developer')).toBe('hard');
    });

    it('starts a first role test at easy, like every new player', async () => {
        await sitRoleTest(player, 1);

        expect(await tiers().tierFor(player, 'backend-developer')).toBe('easy');
    });
});

describe('a player who sits the role test twice', () => {
    it('is not asked a question they already answered', async () => {
        const first = await sitRoleTest(player, 10);
        const second = await sitRoleTest(player, 10);

        const repeated = second.asked.filter(stem => first.asked.includes(stem));
        expect(repeated).toEqual([]);
    });

    it('does not filter one sitting by another player history', async () => {
        await sitRoleTest(player, 10);
        const other = await sitRoleTest(`${player}-other`, 10);

        expect(other.asked.filter(stem => stem.length > 0)).toHaveLength(10);
    });

    it('reports how much of the role is left to explore', async () => {
        const first = await sitRoleTest(player, 10);
        const second = await sitRoleTest(player, 0);

        expect(second.questionsRemaining).toBe(first.questionsRemaining - 10);
    });
});

describe('a single-bank sitting is unchanged', () => {
    it('still records against its own type', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        const app = handler.fastify;

        const start = await app.inject({
            method: 'GET',
            url: `/api/?questioner_type=security&player_id=${player}`,
        });
        const { sessionId } = JSON.parse(start.body);
        await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });

        const keys = await answered.keysFor(player, 'security');

        expect(keys.size).toBe(1);
    });
});

// ---------------------------------------------------------------------------
// A finished result knows who sat it — QUIZ-110
// ---------------------------------------------------------------------------

describe('a finished sitting', () => {
    it('records the player who sat it', async () => {
        const { playToGameOver } = await import('./support/sittings.js');
        const app = handler.fastify;

        const start = await app.inject({
            method: 'GET',
            url: `/api/?questioner_type=security&player_id=${player}`,
        });
        const { sessionId } = JSON.parse(start.body);
        for (let asked = 0; asked < 30; asked++) {
            await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
            const res = await app.inject({
                method: 'GET',
                url: `/api/answer-question?session_id=${sessionId}&answer_idx=1`,
            });
            if (JSON.parse(res.body).gameOver) break;
        }

        const stored = await handler.resultsRepository.findById(sessionId);
        expect(stored.playerId).toBe(player);
    });

    it('records no player when the visitor sent no id', async () => {
        const { playToGameOver } = await import('./support/sittings.js');
        const app = handler.fastify;
        const sessionId = await playToGameOver(app, 'security');

        const stored = await handler.resultsRepository.findById(sessionId);
        expect(stored.playerId).toBeNull();
    });
});
