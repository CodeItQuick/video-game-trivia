import { describe, it, expect, beforeEach } from 'vitest';
import { readyApp } from './support/app.js';

/** QUIZ-539. A lesson is served from the domain build, with no player or token. */
let app;

beforeEach(async () => {
    app = (await readyApp()).fastify;
});

describe('GET /api/lessons/:id', () => {
    it('serves the tool selection lesson with its question count', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/lessons/tool-selection' });

        expect(JSON.parse(response.body).questionCount).toBe(1);
    });

    it('sends the boss questions of a lesson with a boss fight, one for each claim', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/lessons/same-request-different-words' });

        expect(JSON.parse(response.body).questions.map(question => question.claimId))
            .toEqual(['prompting-19', 'prompting-107', 'prompting-108', 'prompting-109', 'prompting-110']);
    });

    it('sends no boss questions for a lesson with a close', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/lessons/tool-selection' });

        expect(JSON.parse(response.body).questions).toBe(undefined);
    });

    // QUIZ-657. tool-selection is third of five in Agent Loops & Tools (groups.ts).
    it('sends the next lesson in the reading order', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/lessons/tool-selection' });

        expect(JSON.parse(response.body).nextLesson)
            .toEqual({ id: 'tool-returns-and-server-claims', title: 'What a tool returns and what a server claims' });
    });

    // QUIZ-663. A stranger has completed nothing, so the path goes back to the first lesson.
    it('leads the last lesson of an area back to the earliest lesson not completed', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/lessons/what-makes-someone-good-at-prompting' });

        expect(JSON.parse(response.body).nextLesson).toEqual({ id: 'how-much-format-moves-a-model', title: 'How much format moves a model' });
    });

    it('answers 404 for a lesson that does not exist', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/lessons/nope' });

        expect(response.statusCode).toBe(404);
    });
});

describe('GET /api/lesson-index', () => {
    it('lists the lessons that teach a claim', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/lesson-index' });

        expect(JSON.parse(response.body)['agentic_coding-26'])
            .toEqual([{ id: 'tool-selection', title: 'How an agent chooses a tool' }]);
    });
});

describe('GET /api/lessons?area=', () => {
    it('lists the lessons of the area with the track that owns it', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/lessons?area=agentic_coding' });
        const body = JSON.parse(response.body);

        expect({ count: body.lessons.length, questionCount: body.lessons.find(lesson => lesson.id === 'tool-selection').questionCount, trackId: body.trackId })
            .toEqual({ count: 26, questionCount: 1, trackId: 'ai-assisted-developer' });
    });

    it('gives an empty list and nulls for an unknown area', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/lessons?area=nope' });

        expect(JSON.parse(response.body)).toEqual({ lessons: [], branchId: null, trackId: null });
    });
});

describe('GET /api/folklore', () => {
    it('serves the 14 folklore claims of agent_specs and the track', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/folklore?area=agent_specs' });
        const body = JSON.parse(response.body);

        expect(body.claims).toHaveLength(14);
        expect(body.claims[0].claimId).toBe('agent_specs-08');
        expect(body.trackId).toBe('ai-assisted-developer');
    });

    it('serves no claims for an area outside the AI track', async () => {
        const response = await app.inject({ method: 'GET', url: '/api/folklore?area=security' });

        expect(JSON.parse(response.body)).toEqual({ claims: [], trackId: 'backend-developer' });
    });
});

/**
 * QUIZ-658. The store is one per process, so each test names its own player.
 */
describe('lesson progress', () => {
    const complete = (lessonId, playerId, completed = true) =>
        app.inject({ method: 'POST', url: `/api/lessons/${lessonId}/progress?player_id=${playerId}`, payload: { completed } });
    const statusOf = async (lessonId, playerId) => {
        const response = await app.inject({ method: 'GET', url: `/api/lessons?area=agentic_coding&player_id=${playerId}` });
        return JSON.parse(response.body).lessons.find(lesson => lesson.id === lessonId).status;
    };

    it('shows a lesson as completed once the player reaches its last step', async () => {
        await complete('tool-selection', 'reader-1');

        expect(await statusOf('tool-selection', 'reader-1')).toBe('completed');
    });

    // QUIZ-660.
    it('shows a lesson as started when a step page before the last loads', async () => {
        await complete('tool-selection', 'reader-2', false);

        expect(await statusOf('tool-selection', 'reader-2')).toBe('started');
    });

    it('shows a started lesson that is then completed as completed', async () => {
        await complete('tool-selection', 'reader-6', false);
        await complete('tool-selection', 'reader-6');

        expect(await statusOf('tool-selection', 'reader-6')).toBe('completed');
    });

    it('shows an unopened lesson as neither', async () => {
        expect(await statusOf('tool-selection', 'reader-7')).toBe(null);
    });

    it('keeps the completions of one player off the list of another', async () => {
        await complete('tool-selection', 'reader-3');

        expect(await statusOf('tool-selection', 'reader-4')).toBe(null);
    });

    // QUIZ-663. tool-selection leads to tool-returns-and-server-claims, then agent-loop-cost (groups.ts).
    it('leads past a next lesson the player completed', async () => {
        await complete('tool-returns-and-server-claims', 'reader-8');

        const response = await app.inject({ method: 'GET', url: '/api/lessons/tool-selection?player_id=reader-8' });

        expect(JSON.parse(response.body).nextLesson).toEqual({ id: 'agent-loop-cost', title: 'What an agent loop costs' });
    });

    it('answers 404 for a lesson that does not exist', async () => {
        const response = await complete('nope', 'reader-5');

        expect(response.statusCode).toBe(404);
    });

    it('records nothing for a caller with no player id', async () => {
        const response = await app.inject({ method: 'POST', url: '/api/lessons/tool-selection/progress', payload: { completed: true } });

        expect(JSON.parse(response.body)).toEqual({ recorded: false });
    });
});
