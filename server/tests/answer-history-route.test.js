import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { UNREACHABLE } from './support/database.js';
import { historyOfApp, learnerOfApp, postJson, seedAnswer, SAMPLING_QUESTION } from './support/learning.js';
import { signedTokenFor, trustLocalTenant } from './support/signed-token.js';
import { getJson, sitQuestions, RIGHT_ON_A_ZERO_DRAW } from './support/sittings.js';

/**
QUIZ-1170. What a quiz writes to the history, through the routes.
*/
const server = {};

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
    vi.spyOn(Math, 'random').mockReturnValue(0);
});

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
});

const eventsFor = player => historyOfApp().eventsFor(player);

describe('GET /api/answer-question and the history', () => {
    it('keeps each answer of a sitting that the player left', async () => {
        await sitQuestions(server.app, 'questioner_type=security&player_id=leaver', 2, 1);

        const events = await eventsFor('leaver');
        expect(events.map(event => [event.questionerType, event.source, event.isCorrect])).toEqual([['security', 'quiz', false], ['security', 'quiz', false]]);
    });

    it('keeps the texts that the player saw', async () => {
        const { answers } = await sitQuestions(server.app, 'questioner_type=security&player_id=reader', 1, 1);

        const [event] = await eventsFor('reader');
        const review = answers[0].questionReview;
        expect([event.questionText, event.chosenAnswer, event.correctAnswer]).toEqual([review.questionText, review.answers[0], review.answers[2]]);
    });

    it('keeps a right answer as right', async () => {
        await sitQuestions(server.app, 'questioner_type=security&player_id=right-one', 1, RIGHT_ON_A_ZERO_DRAW);

        const [event] = await eventsFor('right-one');
        expect(event.isCorrect).toBe(true);
    });

    it('keeps the answers in the order they were shown, and the time on the screen', async () => {
        const { start } = await sitQuestions(server.app, 'questioner_type=security&player_id=timed', 0);
        const { question } = await getJson(server.app, `/api/ask-question?session_id=${start.sessionId}`);
        await getJson(server.app, `/api/answer-question?session_id=${start.sessionId}&answer_idx=1&active_ms=1500`);

        const [event] = await eventsFor('timed');
        expect([event.answerOrder, event.activeMs]).toEqual([question.slice(1, 5), 1500]);
    });

    it('keeps no time when the browser sends none', async () => {
        await sitQuestions(server.app, 'questioner_type=security&player_id=untimed', 1, 1);

        const [event] = await eventsFor('untimed');
        expect(event.activeMs).toBeNull();
    });

    it('records a question that was shown and not answered as abandoned', async () => {
        const { start } = await sitQuestions(server.app, 'questioner_type=security&player_id=walker', 1, 1);
        await getJson(server.app, `/api/ask-question?session_id=${start.sessionId}`);

        const abandoned = await historyOfApp().abandonedFor('walker');
        expect(abandoned.map(shown => [shown.sessionId, shown.questionerType])).toEqual([[start.sessionId, 'security']]);
    });

    it('records no display of a survey', async () => {
        const { start } = await sitQuestions(server.app, 'questioner_type=leadership&player_id=surveyed', 0);
        await getJson(server.app, `/api/ask-question?session_id=${start.sessionId}`);

        const abandoned = await historyOfApp().abandonedFor('surveyed');
        expect(abandoned).toEqual([]);
    });

    it('adds no row when the same answer is sent twice', async () => {
        const { start } = await sitQuestions(server.app, 'questioner_type=security&player_id=double', 1, 1);
        await getJson(server.app, `/api/answer-question?session_id=${start.sessionId}&answer_idx=${RIGHT_ON_A_ZERO_DRAW}`);

        const events = await eventsFor('double');
        expect(events.map(event => event.isCorrect)).toEqual([false]);
    });

    it('adds no row for a question that was asked and not answered', async () => {
        const { start } = await sitQuestions(server.app, 'questioner_type=security&player_id=asked-only', 0);
        await getJson(server.app, `/api/ask-question?session_id=${start.sessionId}`);

        const events = await eventsFor('asked-only');
        expect(events).toEqual([]);
    });

    it.each(['', '&answer_idx=6'])('adds no row for an answer that the question does not have: "%s"', async answer => {
        const player = `no-answer${answer.length}`;
        const { start } = await sitQuestions(server.app, `questioner_type=security&player_id=${player}`, 0);
        await getJson(server.app, `/api/ask-question?session_id=${start.sessionId}`);
        await getJson(server.app, `/api/answer-question?session_id=${start.sessionId}${answer}`);

        const events = await eventsFor(player);
        expect(events).toEqual([]);
    });

    it.each(['work-style', 'leadership'])('adds no row for the %s survey', async survey => {
        await sitQuestions(server.app, `questioner_type=${survey}&player_id=${survey}-taker`, 1, 1);

        const events = await eventsFor(`${survey}-taker`);
        expect(events).toEqual([]);
    });

    it('keeps an answer of a role test under the branch it came from', async () => {
        await sitQuestions(server.app, 'questioner_type=ai-assisted-developer&player_id=role-taker', 1, 1);

        const [event] = await eventsFor('role-taker');
        expect(event.questionerType).toBe('context-retrieval');
    });

    it('names the question in the review, so it can be reported', async () => {
        const { answers } = await sitQuestions(server.app, 'questioner_type=security&player_id=reporter', 1, 1);

        const [event] = await eventsFor('reporter');
        const { questionerType, questionKey } = answers[0].questionReview;
        expect([questionerType, questionKey]).toEqual(['security', event.questionKey]);
    });

    it('goes on with the quiz when the history cannot be written', async () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);
        const { fastify } = await readyApp();

        const { answers } = await sitQuestions(fastify, 'questioner_type=security&player_id=no-database', 2, 1);
        expect(answers.map(answer => answer.questionReview.userAnswerIndex)).toEqual([0, 0]);
    });
});

describe('the history of an account', () => {
    it('takes the answers and the choices of the browser that claims it', async () => {
        trustLocalTenant();
        const { fastify } = await readyApp();
        const token = await signedTokenFor('auth0|claimer');
        await seedAnswer('claiming-browser', SAMPLING_QUESTION);
        await learnerOfApp().changeSettings('claiming-browser', { dailyTarget: 5 });

        await postJson(fastify, '/api/claim', { playerId: 'claiming-browser' }, { authorization: `Bearer ${token}` });

        const events = await eventsFor('auth0|claimer');
        const settings = await learnerOfApp().settingsFor('auth0|claimer');
        expect([events.length, settings]).toEqual([1, { dailyTarget: 5 }]);
    });

    it('stays when another account claims it', async () => {
        trustLocalTenant();
        const { fastify } = await readyApp();
        const token = await signedTokenFor('auth0|attacker');
        await seedAnswer('auth0|victim', SAMPLING_QUESTION);

        const { status } = await postJson(fastify, '/api/claim', { playerId: 'auth0|victim' }, { authorization: `Bearer ${token}` });

        const events = await eventsFor('auth0|victim');
        expect([status, events.length]).toEqual([400, 1]);
    });

    it('goes when the account is deleted', async () => {
        trustLocalTenant();
        const { fastify } = await readyApp();
        const token = await signedTokenFor('auth0|leaver');
        await seedAnswer('auth0|leaver', SAMPLING_QUESTION);

        await fastify.inject({ method: 'DELETE', url: '/api/me', headers: { authorization: `Bearer ${token}` } });

        const events = await eventsFor('auth0|leaver');
        expect(events).toEqual([]);
    });
});
