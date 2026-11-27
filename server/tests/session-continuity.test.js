import { describe, it, expect, afterEach, vi } from 'vitest';
import { createRequire } from 'node:module';
import { readyApp } from './support/app.js';

const require = createRequire(import.meta.url);
const { QuestionerFactory } = require('../src/domain/dist/questioners/questioner-factory.js');

afterEach(() => vi.restoreAllMocks());

/**
The first developer question as a draw at Math.random() 0 shows it: easy[0],
in the answer ordering [0,1,2,4] (tiered-questioner.ts:130-150).
*/
function firstDeveloperQuestionDrawnAtZero() {
    const [drawn] = QuestionerFactory.create('developer').easy;
    return [drawn.message(), drawn.answer(0), drawn.answer(1), drawn.answer(2), drawn.answer(4), '', ''];
}

// QUIZ-099. Each readyApp() stands for a second serverless instance: app.js and
// the domain load again, so the new app has an empty SessionStore, while
// session-snapshots.js stays cached and keeps the one shared store the two
// instances agree about, the way one database does in production.

describe('a session served by a second instance', () => {
    it('asks a question against an instance that never made the session', async () => {
        vi.spyOn(Math, 'random').mockReturnValue(0);
        const first = await readyApp();
        const start = await first.fastify.inject({ method: 'GET', url: '/api/' });
        const { sessionId } = JSON.parse(start.body);

        const second = await readyApp();
        expect(second.sessionStore.get(sessionId)).toBeUndefined();

        // QUIZ-144 removed the second call that used to carry the player's
        // name, so the first request a new instance sees is this one. The
        // snapshot still has to carry the session, and the player added with it.
        const asked = await second.fastify.inject({
            method: 'GET',
            url: `/api/ask-question?session_id=${sessionId}`
        });

        expect(asked.statusCode).toBe(200);
        expect(JSON.parse(asked.body).question).toEqual(firstDeveloperQuestionDrawnAtZero());
    });

    it('carries the score into a third instance mid-quiz', async () => {
        const first = await readyApp();
        const start = await first.fastify.inject({ method: 'GET', url: '/api/' });
        const { sessionId } = JSON.parse(start.body);

        const second = await readyApp();
        await second.fastify.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        await second.fastify.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });

        const third = await readyApp();
        const stats = await third.fastify.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` });

        expect(stats.statusCode).toBe(200);
        expect(JSON.parse(stats.body).totalAttempts).toBe(1);
    });

    it('still refuses a session id that was never created', async () => {
        const app = await readyApp();

        const response = await app.fastify.inject({ method: 'GET', url: '/api/ask-question?session_id=never' });

        expect(response.statusCode).toBe(404);
    });
});
