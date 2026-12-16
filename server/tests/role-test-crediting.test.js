import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { readyApp } from './support/app.js';
import { seededRandom } from './support/random.js';
import { tierStore as tiers } from './support/player-tier.js';
import { RIGHT_ON_A_ZERO_DRAW, sitQuestions, stemsOf } from './support/sittings.js';

// The app reaches its stores through require, so an import here would build a
// second in-memory store and read an empty one.
const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);

/**
QUIZ-133. The role sitting draws from thirteen banks. Filing its answers
under `backend-developer` would credit none of the branches the player just
played, and a second sitting would repeat the same ten questions.
*/
// A fresh app and a new player for each test, read through this holder.
const state = { nextPlayer: 0 };

// The sitting draws its banks and questions at random. A seeded draw repeats on
// every run, so a count of branches cannot come up short by chance.
beforeEach(async () => {
    const randomSpy = vi.spyOn(Math, 'random');
    const seeded = seededRandom(1);
    randomSpy.mockImplementation(seeded);
    state.handler = await readyApp();
    state.nextPlayer++;
    state.player = `role-player-${state.nextPlayer}`;
});

afterEach(() => vi.restoreAllMocks());

/**
Sits the role test as this player, answering `count` questions with `answerIndex`.
*/
async function sitRoleTest(playerId, count, answerIndex = 1) {
    const query = `questioner_type=backend-developer&player_id=${playerId}`;
    const { start, asked, answers } = await sitQuestions(state.handler.fastify, query, count, answerIndex);
    const askedStems = stemsOf(asked);
    return { ...start, asked: askedStems, answers };
}

/**
The branches of the Backend Developer track that have a bank.
*/
function branchTypes() {
    const { backendDeveloperTrack, isBuilt } = require('../src/domain/dist/role-track');
    const built = backendDeveloperTrack.branches.filter(branch => isBuilt(branch));
    const types = built.map(branch => branch.questionerType);
    return types;
}

describe('the role test starts at all', () => {
    it('makes a game instance for a visitor with no player id', async () => {
        const { start } = await sitQuestions(state.handler.fastify, 'questioner_type=backend-developer', 0);

        expect(start.gameInstanceMade).toBe(true);
    });

    it('serves ten questions that are not blank', async () => {
        const sitting = await sitRoleTest(state.player, 10);

        const nonBlank = sitting.asked.filter(Boolean);
        expect(nonBlank).toHaveLength(10);
    });
});

describe('crediting a role sitting to the banks it drew from', () => {
    it('records answers against the branches, not against backend-developer', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        await sitRoleTest(state.player, 10);

        const own = await answered.keysFor(state.player, 'backend-developer');

        expect(own.size).toBe(0);
    });

    it('records ten answers spread across the branch banks', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        await sitRoleTest(state.player, 10);

        const types = branchTypes();
        const reads = types.map((type) => {
            const branchKeys = answered.keysFor(state.player, type);
            return branchKeys;
        });
        const perBranch = await Promise.all(reads);

        const recorded = perBranch.reduce((total, keys) => total + keys.size, 0);
        expect(recorded).toBe(10);
    });

    it('touches ten different branches, so the rotation is real', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        await sitRoleTest(state.player, 10);

        const types = branchTypes();
        const reads = types.map((type) => {
            const branchKeys = answered.keysFor(state.player, type);
            return branchKeys;
        });
        const perBranch = await Promise.all(reads);

        const touched = perBranch.filter(keys => keys.size > 0);
        expect(touched).toHaveLength(10);
    });

    it('gives the branches an accuracy, so the track can rate them', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        await sitRoleTest(state.player, 10);

        const types = branchTypes();
        const accuracy = await answered.accuracyFor(state.player, types);

        const branchAccuracies = Object.values(accuracy);
        const graded = branchAccuracies.reduce((total, branch) => total + branch.answered, 0);
        expect(graded).toBe(10);
    });

});

/**
QUIZ-154. A tier is a property of the climb, and the role test holds one
climb across thirteen banks. It used to be filed under the branch the last
question came from, so the role test wrote rows it could never read back and
overwrote branch tiers with a number from a different quiz.
*/
describe('the tier a role sitting reaches', () => {
    it('is recorded under the track, not under a branch', async () => {
        await sitRoleTest(state.player, 10);

        const store = tiers();
        const tier = await store.tierFor(state.player, 'backend-developer');
        expect(tier)
            .toMatch(/^(easy|medium|hard|extreme)$/);
    });

    it('leaves the branch tiers alone, so one quiz cannot rate another', async () => {
        await sitRoleTest(state.player, 10);

        const types = branchTypes();
        const reads = types.map((type) => {
            const store = tiers();
            const branchTier = store.tierFor(state.player, type);
            return branchTier;
        });
        const branchTiers = await Promise.all(reads);

        const reachedTiers = branchTiers.filter(Boolean);
        expect(reachedTiers).toEqual([]);
    });

    // One answer moves nothing: the climb needs two consecutive correct or
    // three consecutive wrong. So the tier read back is the tier it started
    // from, which is the resume QUIZ-075 promised and never delivered here.
    it('starts the next role test where the last one reached', async () => {
        const writer = tiers();
        await writer.record(state.player, 'backend-developer', 'hard');

        await sitRoleTest(state.player, 1);

        // QUIZ-923. A second store reads the tier, so the test cannot pass on
        // the writer's own fallback memory.
        const reader = tiers();
        const tier = await reader.tierFor(state.player, 'backend-developer');

        expect(tier).toBe('hard');
    });

    it('starts a first role test at easy, like every new player', async () => {
        await sitRoleTest(state.player, 1);

        const store = tiers();
        const tier = await store.tierFor(state.player, 'backend-developer');

        expect(tier).toBe('easy');
    });
});

describe('a player who sits the role test twice', () => {
    // QUIZ-513. A wrong answer comes back by design (QUIZ-079), so the rule is
    // about right answers, and the draw is fixed so that every answer is right.
    it('is not asked again a question they answered correctly', async () => {
        const randomSpy = vi.mocked(Math.random);
        randomSpy.mockReturnValue(0);
        const first = await sitRoleTest(state.player, 10, RIGHT_ON_A_ZERO_DRAW);
        const second = await sitRoleTest(state.player, 10, RIGHT_ON_A_ZERO_DRAW);

        const firstMarks = first.answers.map(answer => answer.correctAnswer);
        const allRight = Array.from({ length: 10 }, () => true);
        expect(firstMarks).toEqual(allRight);
        const repeated = second.asked.filter(stem => first.asked.includes(stem));
        expect(repeated).toEqual([]);
    });

    it('does not filter one sitting by another player history', async () => {
        await sitRoleTest(state.player, 10);
        const otherPlayer = `${state.player}-other`;
        const other = await sitRoleTest(otherPlayer, 10);

        const stems = other.asked.filter(stem => stem.length > 0);
        expect(stems).toHaveLength(10);
    });

    it('reports how much of the role is left to explore', async () => {
        const first = await sitRoleTest(state.player, 10);
        const second = await sitRoleTest(state.player, 0);

        const explored = first.questionsRemaining - second.questionsRemaining;
        expect(explored).toBe(10);
    });
});

describe('a single-bank sitting is unchanged', () => {
    it('still records against its own type', async () => {
        const { createAnsweredQuestions } = require('../src/answered-questions');
        const answered = createAnsweredQuestions();
        const app = state.handler.fastify;

        const startRequest = {
            method: 'GET',
            url: `/api/?questioner_type=security&player_id=${state.player}`,
        };
        const start = await app.inject(startRequest);
        const { sessionId } = JSON.parse(start.body);
        const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${sessionId}` };
        await app.inject(askRequest);
        const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` };
        await app.inject(answerRequest);

        const keys = await answered.keysFor(state.player, 'security');

        expect(keys.size).toBe(1);
    });
});

// ---------------------------------------------------------------------------
// A finished result knows who sat it — QUIZ-110
// ---------------------------------------------------------------------------

describe('a finished sitting', () => {
    it('records the player who sat it', async () => {
        const { playToGameOver } = await import('./support/sittings.js');
        const sessionId = await playToGameOver(state.handler.fastify, 'security', state.player);

        const stored = await state.handler.resultsRepository.findById(sessionId);
        expect(stored.playerId).toBe(state.player);
    });

    it('records no player when the visitor sent no id', async () => {
        const { playToGameOver } = await import('./support/sittings.js');
        const app = state.handler.fastify;
        const sessionId = await playToGameOver(app, 'security');

        const stored = await state.handler.resultsRepository.findById(sessionId);
        expect(stored.playerId).toBeNull();
    });
});
