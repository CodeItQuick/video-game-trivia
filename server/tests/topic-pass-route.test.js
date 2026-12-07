import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { RIGHT_ON_A_ZERO_DRAW, getJson } from './support/sittings.js';

/**
QUIZ-890. A sitting drafted to one topic passes it at 8 of 10 correct, and the
track says which topics a player passed.
*/
const server = {};
const WRONG = 1;
const MAX_QUESTIONS = 40;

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
Sits one drafted sitting: `right` questions answered right, then wrong ones until it ends.
*/
const sitDrafted = async (playerId, tags, right) => {
    const encoded = tags.map(tag => encodeURIComponent(tag));
    const start = await getJson(server.app, `/api/?questioner_type=agentic-coding&player_id=${playerId}&tags=${encoded.join(',')}`);
    for (let asked = 0; asked < MAX_QUESTIONS; asked++) {
        await getJson(server.app, `/api/ask-question?session_id=${start.sessionId}`);
        const answer = await getJson(server.app, `/api/answer-question?session_id=${start.sessionId}&answer_idx=${asked < right ? RIGHT_ON_A_ZERO_DRAW : WRONG}`);
        if (answer.gameOver) return;
    }
    throw new Error(`the sitting did not end within ${MAX_QUESTIONS} questions`);
};

/**
Sits `sittings` failed sittings on one topic, in turn.
*/
const spendTopic = async (playerId, topic, sittings) => {
    for (let sitting = 0; sitting < sittings; sitting++) {
        await sitDrafted(playerId, [topic], 0);
    }
};

const passedTopics = async playerId => {
    const track = await getJson(server.app, `/api/track?track=ai-assisted-developer&player_id=${playerId}`);
    const agenticCoding = track.branches.find(branch => branch.id === 'agentic-coding');
    const passed = agenticCoding.topics.filter(topic => topic.passed);
    return passed.map(topic => topic.title);
};

describe('GET /api/track topic passes', () => {
    it('passes a topic at 8 of 10 correct', async () => {
        await sitDrafted('passer-8', ['Agent Loops & Tools'], 8);

        expect(await passedTopics('passer-8')).toEqual(['Agent Loops & Tools']);
    });

    it('does not pass a topic at 7 of 10 correct', async () => {
        await sitDrafted('passer-7', ['Agent Loops & Tools'], 7);

        expect(await passedTopics('passer-7')).toEqual([]);
    });

    it('passes no topic from a sitting drafted to two', async () => {
        await sitDrafted('passer-two', ['Agent Loops & Tools', 'Guardrails & Permissions'], 10);

        expect(await passedTopics('passer-two')).toEqual([]);
    });

    // A topic holds 66 to 80 questions, so twelve failed sittings spend every one.
    it('still starts a sitting on a topic the player has spent, by recycling it', async () => {
        await spendTopic('spender', 'Agent Loops & Tools', 12);

        const start = await getJson(server.app, `/api/?questioner_type=agentic-coding&player_id=spender&tags=${encodeURIComponent('Agent Loops & Tools')}`);

        expect(start).toMatchObject({ gameInstanceMade: true, recycled: true });
    }, 60_000);
});
