import { describe, it, expect } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/**
 * QUIZ-099. A fresh module registry stands for a second serverless instance:
 * app.js and the domain load again, so the new app has an empty SessionStore,
 * while session-snapshots.js stays cached and keeps the one shared store the
 * two instances agree about, the way one database does in production.
 */
function buildOtherInstance() {
    Object.keys(require.cache).forEach(key => {
        if (key.includes('app.js') || key.includes('domain/dist')) {
            delete require.cache[key];
        }
    });
    return require('../src/app.js');
}

async function readyApp() {
    const handler = buildOtherInstance();
    await handler.fastify.ready();
    return handler;
}

describe('a session served by a second instance', () => {
    it('accepts the name submitted against an instance that never made the session', async () => {
        const first = await readyApp();
        const start = await first.fastify.inject({ method: 'GET', url: '/api/' });
        const { sessionId } = JSON.parse(start.body);

        const second = await readyApp();
        expect(second.sessionStore.get(sessionId)).toBeUndefined();

        const named = await second.fastify.inject({
            method: 'GET',
            url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan`
        });

        expect(named.statusCode).toBe(200);
        expect(JSON.parse(named.body)).toEqual({ newGameCreated: true });
    });

    it('carries the score into a third instance mid-quiz', async () => {
        const first = await readyApp();
        const start = await first.fastify.inject({ method: 'GET', url: '/api/' });
        const { sessionId } = JSON.parse(start.body);
        await first.fastify.inject({ method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` });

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

        const res = await app.fastify.inject({ method: 'GET', url: '/api/ask-question?session_id=never' });

        expect(res.statusCode).toBe(404);
    });
});
