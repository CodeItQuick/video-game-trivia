import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { completeLessons, getJson, sitAllRightRepeatedly } from './support/sittings.js';

/**
QUIZ-891. A branch whose quiz reached the threshold is complete only once every
lesson of the branch is complete too.
*/
const server = {};
const PLAYER = 'gate-reader';
const SITTINGS_PAST_THRESHOLD = 8;

beforeAll(async () => {
    await readyApp();
}, 60_000);

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
    // The draw at 0 puts the right answer at RIGHT_ON_A_ZERO_DRAW on every question.
    const randomSpy = vi.spyOn(Math, 'random');
    randomSpy.mockReturnValue(0);
});

afterEach(() => vi.restoreAllMocks());


/**
Sits whole-branch sittings until the quiz is well past its threshold.
*/
const passTheQuiz = () => sitAllRightRepeatedly(server.app, PLAYER, SITTINGS_PAST_THRESHOLD);

const agentsBranch = async () => {
    const trackUrl = `/api/track?track=ai-assisted-developer&player_id=${PLAYER}`;
    const track = await getJson(server.app, trackUrl);
    const agenticCoding = track.branches.find(branch => branch.id === 'agentic-coding');
    return agenticCoding;
};

describe('GET /api/track lesson gate', () => {
    it('completes a branch past its threshold only once its last lesson is complete', async () => {
        await passTheQuiz();
        const lessonsUrl = `/api/lessons?area=agentic_coding&player_id=${PLAYER}`;
        const { lessons } = await getJson(server.app, lessonsUrl);
        const ids = lessons.map(lesson => lesson.id);
        const allButLastIds = ids.slice(0, -1);
        await completeLessons(server.app, PLAYER, allButLastIds);
        const oneUnread = await agentsBranch();
        const lastIds = ids.slice(-1);
        await completeLessons(server.app, PLAYER, lastIds);
        const allRead = await agentsBranch();

        expect([oneUnread.progress.complete, allRead.progress.complete]).toEqual([false, true]);
    }, 120_000);
});
