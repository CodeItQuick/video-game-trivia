import { describe, it, expect, beforeEach } from 'vitest';
import { createRequire } from 'module';
import { readyApp } from './support/app.js';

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

beforeEach(async () => {
    handler = await readyApp();
    nextPlayer++;
    player = `role-player-${nextPlayer}`;
});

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

    it('leaves a tier on the branches it drew from', async () => {
        const { createPlayerTier } = require('../src/player-tier');
        const tiers = createPlayerTier();
        await sitRoleTest(player, 10);

        const reached = await Promise.all(branchTypes().map(type => tiers.tierFor(player, type)));

        expect(reached.filter(Boolean).length).toBeGreaterThan(0);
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

    // QUIZ-146. What is left is what has not been answered correctly, so ten
    // questions take out only the ones the player got right.
    it('reports how much of the role is left to answer correctly', async () => {
        const answeredStore = require('../src/answered-questions.js').createAnsweredQuestions();
        const first = await sitRoleTest(player, 10);

        let gotRight = 0;
        for (const branch of branchTypes()) {
            gotRight += (await answeredStore.correctKeysFor(player, branch)).size;
        }
        const second = await sitRoleTest(player, 0);

        expect(second.questionsRemaining).toBe(first.questionsRemaining - gotRight);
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
