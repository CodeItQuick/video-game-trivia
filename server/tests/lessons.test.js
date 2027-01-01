import { describe, it, expect, beforeEach } from 'vitest';
import { readyApp } from './support/app.js';
import { unknownArea } from './fixtures/lessons.json';

/**
QUIZ-539. A lesson is served from the domain build, with no player or token.
*/
// A fresh app for each test, read through this holder.
const server = {};

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
});

describe('GET /api/lessons/:id', () => {
    it('serves the tool selection lesson with its question count', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lessons/tool-selection' });

        const body = JSON.parse(response.body);
        expect(body.questionCount).toBe(1);
    });

    it('sends the boss questions of a lesson with a boss fight, one for each claim', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lessons/when-a-team-of-agents-helps' });

        const { questions } = JSON.parse(response.body);
        const claims = questions.map(question => question.claimId);
        expect(claims)
            .toEqual(['agentic_coding-24', 'agentic_coding-99', 'agentic_coding-100', 'agentic_coding-108', 'agentic_coding-118']);
    });

    it('sends no boss questions for a lesson with a close', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lessons/tool-selection' });

        const body = JSON.parse(response.body);
        expect(body.questions).toBeUndefined();
    });

    // QUIZ-657. tool-selection is third of five in Agent Loops & Tools (groups.ts).
    it('sends the next lesson in the reading order', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lessons/tool-selection' });

        const body = JSON.parse(response.body);
        expect(body.nextLesson)
            .toEqual({ id: 'tool-returns-and-server-claims', title: 'What a tool returns and what a server claims' });
    });

    // QUIZ-676. The last lesson ends the branch.
    it('sends a null next lesson for the last lesson of an area', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lessons/what-makes-someone-good-at-prompting' });

        const body = JSON.parse(response.body);
        expect(body.nextLesson).toBeNull();
    });

    it('answers 404 for a lesson that does not exist', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lessons/nope' });

        expect(response.statusCode).toBe(404);
    });
});

describe('GET /api/lesson-index', () => {
    it('lists the lessons that teach a claim', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lesson-index' });

        const index = JSON.parse(response.body);
        expect(index['agentic_coding-26'])
            .toEqual([{ id: 'tool-selection', title: 'How an agent chooses a tool' }]);
    });
});

describe('GET /api/lessons?area=', () => {
    it('lists the lessons of the area with the track that owns it', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lessons?area=agentic_coding' });
        const body = JSON.parse(response.body);

        const toolSelection = body.lessons.find(lesson => lesson.id === 'tool-selection');
        expect({ count: body.lessons.length, questionCount: toolSelection.questionCount, trackId: body.trackId })
            .toEqual({ count: 26, questionCount: 1, trackId: 'ai-assisted-developer' });
    });

    it('gives an empty list and nulls for an unknown area', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lessons?area=nope' });

        const body = JSON.parse(response.body);
        expect(body).toEqual(unknownArea);
    });
});

describe('GET /api/folklore', () => {
    it('serves the 14 folklore claims of agent_specs and the track', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/folklore?area=agent_specs' });
        const body = JSON.parse(response.body);

        expect(body.claims).toHaveLength(14);
        expect(body.claims[0].claimId).toBe('agent_specs-08');
        expect(body.trackId).toBe('ai-assisted-developer');
    });

    it('serves no claims for an area outside the AI track', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/folklore?area=security' });

        const body = JSON.parse(response.body);
        expect(body).toEqual({ claims: [], trackId: 'backend-developer' });
    });
});

/**
QUIZ-658. The store is one per process, so each test names its own player.
*/
const complete = (lessonId, playerId, isCompleted = true) => {
    const url = `/api/lessons/${lessonId}/progress?player_id=${playerId}`;
    const completion = server.app.inject({ method: 'POST', url, payload: { completed: isCompleted } });
    return completion;
};
const statusOf = async (playerId) => {
    const url = `/api/lessons?area=agentic_coding&player_id=${playerId}`;
    const response = await server.app.inject({ method: 'GET', url });
    const { lessons } = JSON.parse(response.body);
    const toolSelection = lessons.find(lesson => lesson.id === 'tool-selection');
    return toolSelection.status;
};

describe('lesson progress', () => {
    it('shows a lesson as completed once the player reaches its last step', async () => {
        await complete('tool-selection', 'reader-1');

        const status = await statusOf('reader-1');
        expect(status).toBe('completed');
    });

    // QUIZ-660.
    it('shows a lesson as started when a step page before the last loads', async () => {
        await complete('tool-selection', 'reader-2', false);

        const status = await statusOf('reader-2');
        expect(status).toBe('started');
    });

    it('shows a started lesson that is then completed as completed', async () => {
        await complete('tool-selection', 'reader-6', false);
        await complete('tool-selection', 'reader-6');

        const status = await statusOf('reader-6');
        expect(status).toBe('completed');
    });

    it('shows an unopened lesson as neither', async () => {
        const status = await statusOf('reader-7');
        expect(status).toBeNull();
    });

    it('keeps the completions of one player off the list of another', async () => {
        await complete('tool-selection', 'reader-3');

        const status = await statusOf('reader-4');
        expect(status).toBeNull();
    });

    it('answers 404 for a lesson that does not exist', async () => {
        const response = await complete('nope', 'reader-5');

        expect(response.statusCode).toBe(404);
    });

    it('records nothing for a caller with no player id', async () => {
        const response = await server.app.inject({ method: 'POST', url: '/api/lessons/tool-selection/progress', payload: { completed: true } });

        const body = JSON.parse(response.body);
        expect(body).toEqual({ recorded: false });
    });
});

/**
QUIZ-994. Agents & Tool Use sits on the AI-Assisted Developer and the Forward
Deployment Engineer tracks, so each route names the track the player came from.
*/
describe('a branch that two tracks share', () => {
    it.each([
        '/api/lessons/tool-selection?track=forward-deployment-engineer',
        '/api/lessons?area=agentic_coding&track=forward-deployment-engineer',
        '/api/folklore?area=agentic_coding&track=forward-deployment-engineer'
    ])('links back to the track that %s names', async url => {
        const response = await server.app.inject({ method: 'GET', url });

        const body = JSON.parse(response.body);
        expect(body.trackId).toBe('forward-deployment-engineer');
    });

    it('links back to the first track that holds the area when the named track does not', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/lessons?area=agentic_coding&track=backend-developer' });

        const body = JSON.parse(response.body);
        expect(body.trackId).toBe('ai-assisted-developer');
    });
});
