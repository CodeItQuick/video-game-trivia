import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { readyApp } from './support/app.js';

const thisModule = import.meta.url;
const require = createRequire(thisModule);
const { QuestionerFactory } = require('../src/domain/dist/questioners/questioner-factory.js');

afterEach(() => vi.restoreAllMocks());

/**
The first developer question as a draw at Math.random() 0 shows it: easy[0],
in the answer ordering [0,1,2,4] (tiered-questioner.ts:130-150).
*/
function firstDeveloperQuestionDrawnAtZero() {
    const [drawn] = QuestionerFactory.create('developer').easy;
    const questionRow = [drawn.message(), drawn.answer(0), drawn.answer(1), drawn.answer(2), drawn.answer(4), '', ''];
    return questionRow;
}

// QUIZ-099. Each readyApp() stands for a second serverless instance: app.js and
// the domain load again, so the new app has an empty SessionStore, while
// session-snapshots.js stays cached and keeps the one shared store the two
// instances agree about, the way one database does in production.

describe('a session served by a second instance', () => {
    it('asks a question against an instance that never made the session', async () => {
        const random = vi.spyOn(Math, 'random');
        random.mockReturnValue(0);
        const first = await readyApp();
        const start = await first.fastify.inject({ method: 'GET', url: '/api/' });
        const { sessionId } = JSON.parse(start.body);

        const second = await readyApp();
        const held = second.sessionStore.get(sessionId);
        expect(held).toBeUndefined();

        // QUIZ-144 removed the second call that used to carry the player's
        // name, so the first request a new instance sees is this one. The
        // snapshot still has to carry the session, and the player added with it.
        const askUrl = `/api/ask-question?session_id=${sessionId}`;
        const asked = await second.fastify.inject({
            method: 'GET',
            url: askUrl
        });

        expect(asked.statusCode).toBe(200);
        const body = JSON.parse(asked.body);
        const drawnQuestion = firstDeveloperQuestionDrawnAtZero();
        expect(body.question).toEqual(drawnQuestion);
    });

    it('carries the score into a third instance mid-quiz', async () => {
        const first = await readyApp();
        const start = await first.fastify.inject({ method: 'GET', url: '/api/' });
        const { sessionId } = JSON.parse(start.body);

        const second = await readyApp();
        const askUrl = `/api/ask-question?session_id=${sessionId}`;
        await second.fastify.inject({ method: 'GET', url: askUrl });
        const answerUrl = `/api/answer-question?session_id=${sessionId}&answer_idx=1`;
        await second.fastify.inject({ method: 'GET', url: answerUrl });

        const third = await readyApp();
        const statisticsUrl = `/api/statistics?session_id=${sessionId}`;
        const stats = await third.fastify.inject({ method: 'GET', url: statisticsUrl });

        expect(stats.statusCode).toBe(200);
        const statistics = JSON.parse(stats.body);
        expect(statistics.totalAttempts).toBe(1);
    });

    it('still refuses a session id that was never created', async () => {
        const app = await readyApp();

        const response = await app.fastify.inject({ method: 'GET', url: '/api/ask-question?session_id=never' });

        expect(response.statusCode).toBe(404);
    });
});
