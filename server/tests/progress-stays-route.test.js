import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { completeLessons, getJson, sitDrafted } from './support/sittings.js';
import { signedTokenFor, trustLocalTenant } from './support/signed-token.js';

/**
E80. Progress is kept on the server, follows a guest onto the account, and
reads the same from every client.
*/
const server = { nextPlayer: 0 };

beforeAll(async () => {
    await readyApp();
}, 60_000);

beforeEach(async () => {
    trustLocalTenant();
    const ready = await readyApp();
    server.app = ready.fastify;
    server.nextPlayer++;
    server.guest = `guest-${server.nextPlayer}`;
    server.account = `auth0|stays-${server.nextPlayer}`;
    // The draw at 0 puts the right answer at RIGHT_ON_A_ZERO_DRAW on every question.
    const random = vi.spyOn(Math, 'random');
    random.mockReturnValue(0);
});

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
});

const claim = async () => {
    const token = await signedTokenFor(server.account);
    const response = await server.app.inject({
        method: 'POST',
        url: '/api/claim',
        headers: { authorization: `Bearer ${token}` },
        payload: { playerId: server.guest },
    });
    return response.json();
};

const readAccountTrack = async () => {
    const token = await signedTokenFor(server.account);
    const response = await server.app.inject({
        url: '/api/track?track=ai-assisted-developer',
        headers: { authorization: `Bearer ${token}` },
    });
    return response.json();
};

const agentsBranchOf = track => track.branches.find(branch => branch.id === 'agentic-coding');

describe('a claim at sign-in', () => {
    // QUIZ-1131.
    it('answers the lessons and the quizzes it moved', async () => {
        await completeLessons(server.app, server.guest, ['what-drives-agent-result']);
        await sitDrafted(server.app, server.guest, ['Agent Loops & Tools'], 7);

        const claimed = await claim();

        expect(claimed).toEqual({ claimed: true, lessons: 1, quizzes: 1 });
    });

    it('answers nothing moved for a guest with no progress', async () => {
        const claimed = await claim();

        expect(claimed).toEqual({ claimed: true, lessons: 0, quizzes: 0 });
    });

    it('does not count a lesson that the account already completed', async () => {
        await completeLessons(server.app, server.account, ['what-drives-agent-result']);
        await completeLessons(server.app, server.guest, ['what-drives-agent-result']);

        const claimed = await claim();

        expect(claimed.lessons).toBe(0);
    });

    // QUIZ-1124.
    it('moves a topic quiz attempt onto the account', async () => {
        await sitDrafted(server.app, server.guest, ['Agent Loops & Tools'], 7);

        await claim();

        const track = await readAccountTrack();
        const loops = agentsBranchOf(track).topics.find(topic => topic.title === 'Agent Loops & Tools');
        expect(loops.quiz.latest.correct).toBe(7);
    });
});

// QUIZ-1129. The account, not the client, holds the progress.
describe('one account read from two clients', () => {
    it('reads the same counts', async () => {
        await completeLessons(server.app, server.account, ['what-drives-agent-result']);

        const firstClient = await readAccountTrack();
        const secondClient = await readAccountTrack();

        const counts = [firstClient, secondClient].map(track => agentsBranchOf(track).lessonsCompleted);
        expect(counts).toEqual([1, 1]);
    });
});

describe('the completion time of a lesson', () => {
    // QUIZ-1132.
    it('goes with each completed lesson of a topic on the track', async () => {
        await completeLessons(server.app, server.guest, ['what-drives-agent-result']);

        const track = await getJson(server.app, `/api/track?track=ai-assisted-developer&player_id=${server.guest}`);

        const loops = agentsBranchOf(track).topics.find(topic => topic.title === 'Agent Loops & Tools');
        const times = loops.lessons.slice(0, 2).map(lesson => typeof lesson.completedAt);
        expect(times).toEqual(['string', 'object']);
    });

    // QUIZ-1133.
    it('goes with a lesson that the player completed', async () => {
        await completeLessons(server.app, server.guest, ['what-drives-agent-result']);

        const lesson = await getJson(server.app, `/api/lessons/what-drives-agent-result?player_id=${server.guest}`);

        expect(lesson.completedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    });

    it('is null on a lesson that the player did not complete', async () => {
        const lesson = await getJson(server.app, `/api/lessons/what-drives-agent-result?player_id=${server.guest}`);

        expect(lesson.completedAt).toBeNull();
    });
});
