import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { getJson, sitDrafted, spendTopic } from './support/sittings.js';

/**
QUIZ-890. A sitting drafted to one topic passes it at 7 of 10 correct, and the
track says which topics a player passed.
*/
const server = {};

beforeAll(async () => {
    await readyApp();
}, 60_000);

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
    // The draw at 0 puts the right answer at RIGHT_ON_A_ZERO_DRAW on every question.
    const random = vi.spyOn(Math, 'random');
    random.mockReturnValue(0);
});

afterEach(() => vi.restoreAllMocks());


const passedTopics = async playerId => {
    const trackUrl = `/api/track?track=ai-assisted-developer&player_id=${playerId}`;
    const track = await getJson(server.app, trackUrl);
    const agenticCoding = track.branches.find(branch => branch.id === 'agentic-coding');
    const passed = agenticCoding.topics.filter(topic => topic.passed);
    const titles = passed.map(topic => topic.title);
    return titles;
};

describe('GET /api/track topic passes', () => {
    it('passes a topic at 7 of 10 correct', async () => {
        await sitDrafted(server.app, 'passer-7', ['Agent Loops & Tools'], 7);

        const passed = await passedTopics('passer-7');
        expect(passed).toEqual(['Agent Loops & Tools']);
    });

    it('does not pass a topic at 6 of 10 correct', async () => {
        await sitDrafted(server.app, 'passer-6', ['Agent Loops & Tools'], 6);

        const passed = await passedTopics('passer-6');
        expect(passed).toEqual([]);
    });

    it('passes no topic from a sitting drafted to two', async () => {
        await sitDrafted(server.app, 'passer-two', ['Agent Loops & Tools', 'Guardrails & Permissions'], 10);

        const passed = await passedTopics('passer-two');
        expect(passed).toEqual([]);
    });

    // A topic holds 66 to 80 questions, so twelve failed sittings spend every one.
    it('still starts a sitting on a topic the player has spent, by recycling it', async () => {
        await spendTopic(server.app, 'spender', 'Agent Loops & Tools', 12);

        const topic = encodeURIComponent('Agent Loops & Tools');
        const startUrl = `/api/?questioner_type=agentic-coding&player_id=spender&tags=${topic}`;
        const start = await getJson(server.app, startUrl);

        expect(start).toMatchObject({ gameInstanceMade: true, recycled: true });
    }, 60_000);
});
