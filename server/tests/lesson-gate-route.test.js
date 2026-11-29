import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { RIGHT_ON_A_ZERO_DRAW, getJson } from './support/sittings.js';

/**
QUIZ-891. A branch whose quiz reached the threshold is complete only once every
lesson of the branch is complete too.
*/
const server = {};
const MAX_QUESTIONS = 40;
const PLAYER = 'gate-reader';
const SITTINGS_PAST_THRESHOLD = 8;

beforeAll(async () => {
    await readyApp();
}, 60_000);

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
    // The draw at 0 puts the right answer at RIGHT_ON_A_ZERO_DRAW on every question.
    vi.spyOn(Math, 'random').mockReturnValue(0);
});

afterEach(() => vi.restoreAllMocks());


/**
Sits one whole-branch sitting with every answer right.
*/
const sitAllRight = async () => {
    const start = await getJson(server.app, `/api/?questioner_type=agentic-coding&player_id=${PLAYER}`);
    for (let asked = 0; asked < MAX_QUESTIONS; asked++) {
        await getJson(server.app, `/api/ask-question?session_id=${start.sessionId}`);
        const answer = await getJson(server.app, `/api/answer-question?session_id=${start.sessionId}&answer_idx=${RIGHT_ON_A_ZERO_DRAW}`);
        if (answer.gameOver) return;
    }
    throw new Error(`the sitting did not end within ${MAX_QUESTIONS} questions`);
};

/**
Sits whole-branch sittings until the quiz is well past its threshold.
*/
const passTheQuiz = async () => {
    for (let sitting = 0; sitting < SITTINGS_PAST_THRESHOLD; sitting++) {
        await sitAllRight();
    }
};

/**
Marks each lesson complete for the player.
*/
const completeLessons = async ids => {
    for (const id of ids) {
        await server.app.inject({ method: 'POST', url: `/api/lessons/${id}/progress?player_id=${PLAYER}`, payload: { completed: true } });
    }
};

const agentsBranch = async () => {
    const track = await getJson(server.app, `/api/track?track=ai-assisted-developer&player_id=${PLAYER}`);
    return track.branches.find(branch => branch.id === 'agentic-coding');
};

describe('GET /api/track lesson gate', () => {
    it('completes a branch past its threshold only once its last lesson is complete', async () => {
        await passTheQuiz();
        const { lessons } = await getJson(server.app, `/api/lessons?area=agentic_coding&player_id=${PLAYER}`);
        const ids = lessons.map(lesson => lesson.id);
        await completeLessons(ids.slice(0, -1));
        const oneUnread = await agentsBranch();
        await completeLessons(ids.slice(-1));
        const allRead = await agentsBranch();

        expect([oneUnread.progress.complete, allRead.progress.complete]).toEqual([false, true]);
    }, 120_000);
});
