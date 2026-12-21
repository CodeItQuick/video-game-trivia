import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { completeLessons, getJson, sitDrafted } from './support/sittings.js';

/**
QUIZ-1121. A branch is complete when every lesson and every topic of it is
complete, and its whole-branch quiz has an attempt, whatever the score. This
replaces QUIZ-891's MMR threshold.
*/
const server = {};
const TOPIC_PASS_SCORE = 10;
const LOW_BRANCH_SCORE = 2;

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


const agentsBranch = async player => {
    const trackUrl = `/api/track?track=ai-assisted-developer&player_id=${player}`;
    const track = await getJson(server.app, trackUrl);
    const agenticCoding = track.branches.find(branch => branch.id === 'agentic-coding');
    return agenticCoding;
};

/**
Completes every agentic-coding lesson for `player`.
*/
const readEveryLesson = async player => {
    const lessonsUrl = `/api/lessons?area=agentic_coding&player_id=${player}`;
    const { lessons } = await getJson(server.app, lessonsUrl);
    const ids = lessons.map(lesson => lesson.id);
    await completeLessons(server.app, player, ids);
};

/**
Passes each named topic quiz for `player`, in turn.
*/
const passTopics = async (player, titles) => {
    for (const title of titles) {
        await sitDrafted(server.app, player, [title], TOPIC_PASS_SCORE);
    }
};

describe('GET /api/track branch completion', () => {
    it('completes a branch once its whole-branch quiz has an attempt, at a low score too', async () => {
        await readEveryLesson('completer');
        const { topics } = await agentsBranch('completer');
        const titles = topics.map(topic => topic.title);
        await passTopics('completer', titles);
        const beforeBranchQuiz = await agentsBranch('completer');
        await sitDrafted(server.app, 'completer', [], LOW_BRANCH_SCORE);
        const afterBranchQuiz = await agentsBranch('completer');

        expect([beforeBranchQuiz.progress.complete, afterBranchQuiz.progress.complete]).toEqual([false, true]);
    }, 120_000);

    it('leaves a branch incomplete while one topic quiz is not passed', async () => {
        await readEveryLesson('one-topic-short');
        const { topics } = await agentsBranch('one-topic-short');
        const allButLastTitles = topics.slice(0, -1).map(topic => topic.title);
        await passTopics('one-topic-short', allButLastTitles);
        await sitDrafted(server.app, 'one-topic-short', [], LOW_BRANCH_SCORE);

        const branch = await agentsBranch('one-topic-short');

        expect(branch.progress.complete).toBe(false);
    }, 120_000);
});
