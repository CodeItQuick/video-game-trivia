import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { playToGameOver, startSitting } from './support/sittings.js';
import { buildApp, buildHandler } from './support/app.js';

describe('API endpoints', () => {
    let app;
    let sessionId;

    beforeEach(async () => {
        app = buildApp();
        await app.ready();

        const res = await app.inject({ method: 'GET', url: '/api/' });
        sessionId = JSON.parse(res.body).sessionId;
    });

    describe('GET /api/', () => {
        it('returns 200 with a valid sessionId and developer questionerType by default', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/' });
            expect(res.statusCode).toBe(200);
            const body = JSON.parse(res.body);
            expect(body.gameInstanceMade).toBe(true);
            expect(typeof body.sessionId).toBe('string');
            expect(body.sessionId.length).toBeGreaterThan(0);
            expect(body.questionerType).toBe('developer');
        });

        it('returns the asked-for questionerType', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/?questioner_type=security' });
            expect(res.statusCode).toBe(200);
            const body = JSON.parse(res.body);
            expect(body.questionerType).toBe('security');
        });

        // QUIZ-108. The card is gone from the lobby, and a saved URL still
        // carries the type, so the refusal has to be here as well.
        it('refuses to start a hidden quiz', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/?questioner_type=mbti' });
            expect(res.statusCode).toBe(404);
            expect(JSON.parse(res.body)).toEqual({ error: 'Quiz not available' });
        });

        it('creates a unique sessionId on each call', async () => {
            const res1 = await app.inject({ method: 'GET', url: '/api/' });
            const res2 = await app.inject({ method: 'GET', url: '/api/' });
            expect(JSON.parse(res1.body).sessionId).not.toBe(JSON.parse(res2.body).sessionId);
        });
    });

    describe('GET /api/create-new-game', () => {
        it('returns 200 and confirms game was created', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` });
            expect(res.statusCode).toBe(200);
            expect(JSON.parse(res.body).newGameCreated).toBe(true);
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/create-new-game?playerOne=Evan' });
            expect(res.statusCode).toBe(400);
            expect(JSON.parse(res.body).error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/create-new-game?session_id=unknown&playerOne=Evan' });
            expect(res.statusCode).toBe(404);
            expect(JSON.parse(res.body).error).toBe('Session not found');
        });
    });

    describe('GET /api/ask-question', () => {
        beforeEach(async () => {
            await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` });
        });

        it('returns a non-empty question and category with the correct player name', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
            expect(res.statusCode).toBe(200);
            const body = JSON.parse(res.body);
            expect(body.currentPlayer).toBe('Evan');
            expect(typeof body.category).toBe('string');
            expect(body.category.length).toBeGreaterThan(0);
            expect(Array.isArray(body.question)).toBe(true);
            expect(typeof body.question[0]).toBe('string');
            expect(body.question[0].length).toBeGreaterThan(0);
            expect(body.totalQuestionsAnswered).toBe(0);
            expect(body.totalQuestionsNeeded).toBe(10);
            expect(body.currentPlayerMMR).toBe(2000);
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/ask-question' });
            expect(res.statusCode).toBe(400);
            expect(JSON.parse(res.body).error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/ask-question?session_id=unknown' });
            expect(res.statusCode).toBe(404);
            expect(JSON.parse(res.body).error).toBe('Session not found');
        });
    });

    describe('GET /api/answer-question', () => {
        beforeEach(async () => {
            await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` });
            await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        });

        it('increments totalQuestionsAnswered to 1 after answering', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
            expect(res.statusCode).toBe(200);
            const body = JSON.parse(res.body);
            expect(body.totalQuestionsAnswered).toBe(1);
            expect(body.currentPlayer).toBe('Evan');
            expect(body.gameOver).toBe(false);
        });

        it('returns correctAnswer as true, false, or partial after answering', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
            const body = JSON.parse(res.body);
            expect([true, false, 'partial']).toContain(body.correctAnswer);
        });

        it('returns a numeric MMR value after answering', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
            const body = JSON.parse(res.body);
            expect(typeof body.currentPlayerMMR).toBe('number');
            expect(body.currentPlayerMMR).toBeGreaterThan(0);
        });

        // Answer order is shuffled per question, so whether answer_idx=1 is
        // correct varies between runs. These assertions are the ones that hold
        // either way: app.js builds questionReview for every answer, right or
        // wrong. Anything that depends on correctness needs a fixed input, not
        // a condition around the assertion.
        it('returns questionReview with the question text and answers', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
            const body = JSON.parse(res.body);

            expect(typeof body.questionReview.questionText).toBe('string');
            expect(body.questionReview.questionText.length).toBeGreaterThan(0);
            expect(Array.isArray(body.questionReview.answers)).toBe(true);
            expect(body.questionReview.answers.length).toBeGreaterThan(0);
            expect(typeof body.questionReview.correctAnswerIndex).toBe('number');
            expect(body.questionReview.userAnswerIndex).toBe(0);
        });

        it('returns an explanation on questionReview when the bank carries one', async () => {
            // The developer bank has no explanations at all, so this cannot be
            // shown with the default session: the old version asserted a string
            // behind an `if` that was usually false, and would have failed the
            // moment the condition was removed. software_testing explains every
            // question.
            const startRes = await app.inject({ method: 'GET', url: '/api/?questioner_type=software-testing' });
            const explainedSessionId = JSON.parse(startRes.body).sessionId;
            await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${explainedSessionId}&playerOne=Evan` });
            await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${explainedSessionId}` });

            const res = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${explainedSessionId}&answer_idx=1` });
            const body = JSON.parse(res.body);

            expect(body.questionReview).not.toBeNull();
            expect(typeof body.questionReview.explanation).toBe('string');
            expect(body.questionReview.explanation.length).toBeGreaterThan(0);
        });

        it('returns a citations array on questionReview, empty for an unresearched bank', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
            const body = JSON.parse(res.body);

            // This session runs the developer bank, which is in no ledger. The
            // field must still be present: an absent array and an empty one
            // mean different things to the client.
            expect(body.questionReview).not.toBeNull();
            expect(Array.isArray(body.questionReview.citations)).toBe(true);
            expect(body.questionReview.citations).toEqual([]);
        });

        it('returns an error payload when answer_idx is out of range', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=10` });
            expect(res.statusCode).toBe(200);
            expect(JSON.parse(res.body).error).toBe('Wrong Input');
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/answer-question?answer_idx=1' });
            expect(res.statusCode).toBe(400);
            expect(JSON.parse(res.body).error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/answer-question?session_id=unknown&answer_idx=1' });
            expect(res.statusCode).toBe(404);
            expect(JSON.parse(res.body).error).toBe('Session not found');
        });
    });

    describe('GET /api/end-turn', () => {
        beforeEach(async () => {
            await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` });
            await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
            await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
        });

        it('returns the correct player name and retains answered question count', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/end-turn?session_id=${sessionId}` });
            expect(res.statusCode).toBe(200);
            const body = JSON.parse(res.body);
            expect(body.currentPlayer).toBe('Evan');
            expect(body.totalQuestionsAnswered).toBe(1);
            expect(typeof body.currentPlayerMMR).toBe('number');
            expect(body.currentPlayerMMR).toBeGreaterThan(0);
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/end-turn' });
            expect(res.statusCode).toBe(400);
            expect(JSON.parse(res.body).error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/end-turn?session_id=unknown' });
            expect(res.statusCode).toBe(404);
            expect(JSON.parse(res.body).error).toBe('Session not found');
        });
    });

    describe('GET /api/statistics', () => {
        beforeEach(async () => {
            await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` });
            await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
            await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
        });

        it('returns totalAttempts of 1 after one question answered', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` });
            expect(res.statusCode).toBe(200);
            const body = JSON.parse(res.body);
            expect(body.totalAttempts).toBe(1);
        });

        it('returns correctAnswers and incorrectAnswers that sum to totalAttempts', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` });
            const body = JSON.parse(res.body);
            expect(body.correctAnswers + body.incorrectAnswers).toBe(body.totalAttempts);
        });

        it('returns an accuracyRate between 0 and 100', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` });
            const body = JSON.parse(res.body);
            expect(body.accuracyRate).toBeGreaterThanOrEqual(0);
            expect(body.accuracyRate).toBeLessThanOrEqual(100);
        });

        it('returns developer questionerType for a developer session', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` });
            const body = JSON.parse(res.body);
            expect(body.questionerType).toBe('developer');
            expect(body.personalityType).toBeUndefined();
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/statistics' });
            expect(res.statusCode).toBe(400);
            expect(JSON.parse(res.body).error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/statistics?session_id=unknown' });
            expect(res.statusCode).toBe(404);
            expect(JSON.parse(res.body).error).toBe('Session not found');
        });
    });

    describe('GET /api/question-history', () => {
        beforeEach(async () => {
            await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` });
        });

        it('returns no reviews before any question is answered', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/question-history?session_id=${sessionId}` });
            expect(res.statusCode).toBe(200);
            expect(JSON.parse(res.body).reviews).toEqual([]);
        });

        /** Plays `count` questions and returns the stems in the order asked. */
        async function answerQuestions(count) {
            const stems = [];

            for (let asked = 0; asked < count; asked++) {
                const question = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
                stems.push(JSON.parse(question.body).question[0]);
                await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
                await app.inject({ method: 'GET', url: `/api/end-turn?session_id=${sessionId}` });
            }

            return stems;
        }

        it('returns one review per answered question, in answer order', async () => {
            const stems = await answerQuestions(3);

            const res = await app.inject({ method: 'GET', url: `/api/question-history?session_id=${sessionId}` });
            const { reviews } = JSON.parse(res.body);
            expect(reviews).toHaveLength(3);
            expect(reviews.map(review => review.questionText)).toEqual(stems);
        });

        it('returns a review carrying the answers and the answered index', async () => {
            await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
            await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=2` });

            const res = await app.inject({ method: 'GET', url: `/api/question-history?session_id=${sessionId}` });
            const [review] = JSON.parse(res.body).reviews;
            // answer_idx is 1-based on the wire, 0-based in the review.
            expect(review.userAnswerIndex).toBe(1);
            expect(review.answers.length).toBeGreaterThan(0);
            expect(typeof review.correctAnswerIndex).toBe('number');
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/question-history' });
            expect(res.statusCode).toBe(400);
            expect(JSON.parse(res.body).error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/question-history?session_id=unknown' });
            expect(res.statusCode).toBe(404);
            expect(JSON.parse(res.body).error).toBe('Session not found');
        });
    });

    describe('GET /api/statistics for a work-style survey', () => {
        // answer_idx is 1-based on the wire; 3 is the middle 'Neutral' choice.
        const NEUTRAL_ANSWER_IDX = 3;

        async function startSurvey() {
            const startRes = await app.inject({ method: 'GET', url: '/api/?questioner_type=work-style' });
            const surveySessionId = JSON.parse(startRes.body).sessionId;
            // Without a player, Game.askQuestion returns early and never
            // reaches the questioner, so nothing gets scored.
            await app.inject({
                method: 'GET',
                url: `/api/create-new-game?session_id=${surveySessionId}&playerOne=Evan`
            });
            return surveySessionId;
        }

        async function playFullSurvey() {
            const surveySessionId = await startSurvey();

            for (let i = 0; i < 99; i++) {
                await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${surveySessionId}` });
                await app.inject({
                    method: 'GET',
                    url: `/api/answer-question?session_id=${surveySessionId}&answer_idx=${NEUTRAL_ANSWER_IDX}`
                });
            }

            return surveySessionId;
        }

        it('needs 99 questions to finish', async () => {
            const surveySessionId = await startSurvey();

            const res = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${surveySessionId}` });
            expect(JSON.parse(res.body).totalQuestionsNeeded).toBe(99);
        });

        it('asks a question from a named factor once a player exists', async () => {
            const surveySessionId = await startSurvey();

            const res = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${surveySessionId}` });
            const body = JSON.parse(res.body);
            expect(body.category).toContain('Work Style');
            expect(body.tags).toHaveLength(1);
        });

        it('returns a nine-factor profile scored at 50 for a fully neutral sitting', async () => {
            const surveySessionId = await playFullSurvey();

            const res = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${surveySessionId}` });
            const body = JSON.parse(res.body);

            expect(body.questionerType).toBe('work-style');
            expect(Object.keys(body.personalityScores)).toHaveLength(9);
            expect(body.personalityScores.patience).toBe(50);
            expect(body.personalityScores['locus-of-control']).toBe(50);
            expect(typeof body.personalityType).toBe('string');
            expect(body.personalityType.length).toBeGreaterThan(0);
        });

        it('does not award MMR for a survey', async () => {
            const surveySessionId = await playFullSurvey();

            const res = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${surveySessionId}` });
            expect(JSON.parse(res.body).totalMmrGained).toBe(0);
        });

        it('omits the work-style profile for a developer session', async () => {
            const res = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${sessionId}` });
            const body = JSON.parse(res.body);
            expect(body.personalityScores).toBeUndefined();
            expect(body.personalityType).toBeUndefined();
        });
    });

    // QUIZ-026. The result outlives the session, so a link still resolves after
    // the session itself expires.
    describe('GET /api/results/:sessionId', () => {
        it('returns the stored result for a finished sitting', async () => {
            const finishedSessionId = await playToGameOver(app, 'developer');

            const res = await app.inject({ method: 'GET', url: `/api/results/${finishedSessionId}` });

            expect(res.statusCode).toBe(200);
            const body = JSON.parse(res.body);
            expect(body.sessionId).toBe(finishedSessionId);
            expect(body.questionerType).toBe('developer');
            expect(body.playerName).toBe('Evan');
            expect(typeof body.completedAt).toBe('string');
        });

        it('stores the same statistics the live session reports', async () => {
            const finishedSessionId = await playToGameOver(app, 'developer');
            const live = await app.inject({ method: 'GET', url: `/api/statistics?session_id=${finishedSessionId}` });

            const res = await app.inject({ method: 'GET', url: `/api/results/${finishedSessionId}` });

            // QUIZ-076, QUIZ-077 and QUIZ-082. None of the three is stored:
            // the map reads the player's whole history, the rank reads every
            // other player's, and the audit is derived from the reviews the
            // result already carries. A stored result is a record of one
            // sitting.
            const { tagMastery, cohort, beliefAudit, ...reported } = JSON.parse(live.body);
            expect(JSON.parse(res.body).statistics).toEqual(reported);
        });

        it('leaves the mastery map out of the stored result', async () => {
            const finishedSessionId = await playToGameOver(app, 'developer');

            const res = await app.inject({ method: 'GET', url: `/api/results/${finishedSessionId}` });

            expect(JSON.parse(res.body).statistics.tagMastery).toBeUndefined();
        });

        it('returns 404 for an unknown session id', async () => {
            const res = await app.inject({ method: 'GET', url: '/api/results/unknown' });

            expect(res.statusCode).toBe(404);
            expect(JSON.parse(res.body).error).toBe('Result not found');
        });

        it('returns 404 while the session is still in progress', async () => {
            const unfinishedSessionId = await startSitting(app, 'developer');
            await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${unfinishedSessionId}` });

            const res = await app.inject({ method: 'GET', url: `/api/results/${unfinishedSessionId}` });

            expect(res.statusCode).toBe(404);
        });
    });
});

// ---------------------------------------------------------------------------
// Boot — QUIZ-061. app.js reads NODE_ENV at import time to decide whether to
// register the dev-only CORS plugin, so both sides of that branch are a boot
// concern rather than a request one, and each needs its own app.
// ---------------------------------------------------------------------------

const ORIGINAL_NODE_ENV = process.env.NODE_ENV;
const DEV_ORIGIN = 'http://localhost:5173';

/** Imports app.js with NODE_ENV set to `nodeEnv`, then restores the real value. */
function buildAppWithNodeEnv(nodeEnv) {
    process.env.NODE_ENV = nodeEnv;
    const app = buildApp();
    process.env.NODE_ENV = ORIGINAL_NODE_ENV;
    return app;
}

/** Imports app.js with NODE_ENV absent, as `npm start` leaves it. */
function buildAppWithoutNodeEnv() {
    delete process.env.NODE_ENV;
    const app = buildApp();
    process.env.NODE_ENV = ORIGINAL_NODE_ENV;
    return app;
}

/** The origin app.js allows back, or undefined when CORS was not registered. */
async function allowedOrigin(app) {
    await app.ready();
    const res = await app.inject({
        method: 'GET',
        url: '/api/',
        headers: { origin: DEV_ORIGIN }
    });
    return res.headers['access-control-allow-origin'];
}

describe('boot', () => {
    afterEach(() => {
        process.env.NODE_ENV = ORIGINAL_NODE_ENV;
    });

    it('builds the app when NODE_ENV is not set', () => {
        expect(() => buildAppWithoutNodeEnv()).not.toThrow();
    });

    it('serves requests when NODE_ENV is not set', async () => {
        const app = buildAppWithoutNodeEnv();
        await app.ready();
        const res = await app.inject({ method: 'GET', url: '/api/' });
        expect(res.statusCode).toBe(200);
    });

    it('does not allow the dev frontend origin when NODE_ENV is not set', async () => {
        expect(await allowedOrigin(buildAppWithoutNodeEnv())).toBeUndefined();
    });

    it('allows the dev frontend origin when NODE_ENV is dev', async () => {
        expect(await allowedOrigin(buildAppWithNodeEnv('dev'))).toBe(DEV_ORIGIN);
    });

    it('tolerates whitespace around dev', async () => {
        expect(await allowedOrigin(buildAppWithNodeEnv(' dev\n'))).toBe(DEV_ORIGIN);
    });

    it('does not allow the dev frontend origin in production', async () => {
        expect(await allowedOrigin(buildAppWithNodeEnv('production'))).toBeUndefined();
    });
});

// ---------------------------------------------------------------------------
// QUIZ-029. The HR list. Sittings are written straight to the store: the write
// path itself belongs to QUIZ-026's tests, and playing four quizzes to the end
// would say nothing more about filtering.
// ---------------------------------------------------------------------------

const API_KEY = 'test-key';
const ORIGINAL_API_KEY = process.env.RESULTS_API_KEY;

function sitting(sessionId, questionerType, playerName, completedAt) {
    return { sessionId, questionerType, playerName, completedAt, statistics: { totalAttempts: 1 } };
}

const SITTINGS = [
    sitting('s1', 'developer', 'Evan', '2026-08-01T00:00:00.000Z'),
    sitting('s2', 'developer', 'Sam', '2026-08-02T00:00:00.000Z'),
    sitting('s3', 'mbti', 'Evan', '2026-08-03T00:00:00.000Z'),
    sitting('s4', 'mbti', 'Sam', '2026-08-04T00:00:00.000Z')
];

describe('GET /api/results', () => {
    let app;

    beforeEach(async () => {
        process.env.RESULTS_API_KEY = API_KEY;
        const handler = buildHandler();
        app = handler.fastify;
        await app.ready();
        for (const record of SITTINGS) await handler.resultsRepository.save(record);
    });

    afterEach(() => {
        process.env.RESULTS_API_KEY = ORIGINAL_API_KEY;
        if (ORIGINAL_API_KEY === undefined) delete process.env.RESULTS_API_KEY;
    });

    /** The session ids the endpoint returns for a query, newest sitting first. */
    async function listedIds(query) {
        const res = await app.inject({
            method: 'GET',
            url: `/api/results${query}`,
            headers: { 'x-api-key': API_KEY }
        });
        return JSON.parse(res.body).results.map(record => record.sessionId);
    }

    it('returns 401 without an api key', async () => {
        const res = await app.inject({ method: 'GET', url: '/api/results' });

        expect(res.statusCode).toBe(401);
        expect(JSON.parse(res.body).error).toBe('Unauthorized');
    });

    it('returns 401 for the wrong api key', async () => {
        const res = await app.inject({
            method: 'GET',
            url: '/api/results',
            headers: { 'x-api-key': 'wrong' }
        });

        expect(res.statusCode).toBe(401);
    });

    it('lists every sitting newest first', async () => {
        expect(await listedIds('')).toEqual(['s4', 's3', 's2', 's1']);
    });

    it('reports a default page size of 20', async () => {
        const res = await app.inject({
            method: 'GET',
            url: '/api/results',
            headers: { 'x-api-key': API_KEY }
        });

        expect(JSON.parse(res.body).limit).toBe(20);
    });

    it('filters by quiz type', async () => {
        expect(await listedIds('?quizType=developer')).toEqual(['s2', 's1']);
    });

    it('filters by player name', async () => {
        expect(await listedIds('?playerName=Evan')).toEqual(['s3', 's1']);
    });

    it('filters by quiz type and player name together', async () => {
        expect(await listedIds('?quizType=mbti&playerName=Sam')).toEqual(['s4']);
    });

    it('filters by a date range', async () => {
        expect(await listedIds('?from=2026-08-02T00:00:00.000Z&to=2026-08-03T00:00:00.000Z'))
            .toEqual(['s3', 's2']);
    });

    it('returns the first page for a limit', async () => {
        expect(await listedIds('?limit=2')).toEqual(['s4', 's3']);
    });

    it('returns the second page for a limit and an offset', async () => {
        expect(await listedIds('?limit=2&offset=2')).toEqual(['s2', 's1']);
    });

    it('caps an oversized page at 100', async () => {
        const res = await app.inject({
            method: 'GET',
            url: '/api/results?limit=5000',
            headers: { 'x-api-key': API_KEY }
        });

        expect(JSON.parse(res.body).limit).toBe(100);
    });
});
