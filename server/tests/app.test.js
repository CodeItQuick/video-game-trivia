import { createRequire } from 'node:module';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { playToGameOver, startSitting } from './support/sittings.js';
import { buildApp, buildHandler } from './support/app.js';
import { answerQuestions, playTurns } from './support/turns.js';
import { storeResults } from './support/results.js';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);

// The first question of each bank. A draw fixed at 0 asks it first.
const FIRST_JUNIOR_DEV = require('../src/domain/dist/dev-questions/junior-developer.js').default[0];
const FIRST_JUNIOR_TESTER = require('../src/domain/dist/software-testing-questions/junior-tester.js').default[0];

// app.js:152 makes a session id with crypto.randomUUID().
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe('API endpoints', () => {
    let app;
    let sessionId;

    beforeEach(async () => {
        app = buildApp();
        await app.ready();

        const response =await app.inject({ method: 'GET', url: '/api/' });
        sessionId = JSON.parse(response.body).sessionId;
    });

    afterEach(() => vi.restoreAllMocks());

    /**
    Starts a sitting with Math.random() at 0. The draw then picks the easy
    tier (tiered-questioner.ts:189), the tier's first question (:138) and the
    answer ordering [0,1,2,4] (:130), so the answers keep bank order and
    answer_idx=3 is the correct one.
    */
    async function startFixedSitting(questionerType) {
        const randomSpy = vi.spyOn(Math, 'random');
        randomSpy.mockReturnValue(0);
        const startRequest = { method: 'GET', url: `/api/?questioner_type=${questionerType}` };
        const response =await app.inject(startRequest);
        const { sessionId } = JSON.parse(response.body);
        return sessionId;
    }

    describe('GET /api/', () => {
        it('returns 200 with a valid sessionId and developer questionerType by default', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/' });
            expect(response.statusCode).toBe(200);
            const body = JSON.parse(response.body);
            expect(body.gameInstanceMade).toBe(true);
            expect(body.sessionId).toMatch(UUID);
            expect(body.questionerType).toBe('developer');
        });

        it('returns the asked-for questionerType', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/?questioner_type=security' });
            expect(response.statusCode).toBe(200);
            const body = JSON.parse(response.body);
            expect(body.questionerType).toBe('security');
        });

        // QUIZ-108. The card is gone from the lobby, and a saved URL still
        // carries the type, so the refusal has to be here as well.
        it('refuses to start a hidden quiz', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/?questioner_type=mbti' });
            expect(response.statusCode).toBe(404);
            const body = JSON.parse(response.body);
            expect(body).toEqual({ error: 'Quiz not available' });
        });

        it('creates a unique sessionId on each call', async () => {
            const firstResponse = await app.inject({ method: 'GET', url: '/api/' });
            const secondResponse = await app.inject({ method: 'GET', url: '/api/' });
            const firstSessionId = JSON.parse(firstResponse.body).sessionId;
            const secondSessionId = JSON.parse(secondResponse.body).sessionId;
            expect(firstSessionId).not.toBe(secondSessionId);
        });
    });

    describe('GET /api/ask-question', () => {
        beforeEach(async () => {});

        it('returns the drawn question and its category with the correct player name', async () => {
            const fixedSessionId = await startFixedSitting('developer');

            const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${fixedSessionId}` };

            const response =await app.inject(askRequest);
            expect(response.statusCode).toBe(200);
            const body = JSON.parse(response.body);
            expect(body.currentPlayer).toBe('player');
            // questioner.ts labels the easy tier.
            expect(body.category).toBe('The category is Junior Developer');
            // tiered-questioner.ts:143 answers the stem, four answers and two empty slots.
            const { question, a, b, c, e } = FIRST_JUNIOR_DEV;
            expect(body.question).toEqual([question, a, b, c, e, '', '']);
            expect(body.totalQuestionsAnswered).toBe(0);
            expect(body.totalQuestionsNeeded).toBe(10);
            expect(body.currentPlayerMMR).toBe(2000);
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/ask-question' });
            expect(response.statusCode).toBe(400);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/ask-question?session_id=unknown' });
            expect(response.statusCode).toBe(404);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('Session not found');
        });
    });

    describe('GET /api/answer-question', () => {
        beforeEach(async () => {
            const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${sessionId}` };
            await app.inject(askRequest);
        });

        it('increments totalQuestionsAnswered to 1 after answering', async () => {
            const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` };
            const response =await app.inject(answerRequest);
            expect(response.statusCode).toBe(200);
            const body = JSON.parse(response.body);
            expect(body.totalQuestionsAnswered).toBe(1);
            expect(body.currentPlayer).toBe('player');
            expect(body.gameOver).toBe(false);
        });

        describe('with the draw fixed', () => {
            // Math.random() at 0 picks the ordering [0,1,2,4] at
            // tiered-questioner.ts:67, which shows the correct answer, original
            // index 2, third. The session starts here, after the spy.
            let fixedSessionId;

            beforeEach(async () => {
                const randomSpy = vi.spyOn(Math, 'random');
                randomSpy.mockReturnValue(0);
                const response =await app.inject({ method: 'GET', url: '/api/' });
                fixedSessionId = JSON.parse(response.body).sessionId;
            });

            afterEach(() => vi.restoreAllMocks());

            it('returns correctAnswer true for the right answer', async () => {
                const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${fixedSessionId}&answer_idx=3` };
                const response =await app.inject(answerRequest);
                const body = JSON.parse(response.body);
                expect(body.correctAnswer).toBe(true);
            });

            it('returns correctAnswer false for a wrong answer', async () => {
                const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${fixedSessionId}&answer_idx=1` };
                const response =await app.inject(answerRequest);
                const body = JSON.parse(response.body);
                expect(body.correctAnswer).toBe(false);
            });

            it('returns the MMR less half the question\'s worth after a wrong answer', async () => {
                const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${fixedSessionId}` };
                await app.inject(askRequest);

                const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${fixedSessionId}&answer_idx=1` };

                const response =await app.inject(answerRequest);
                // player.ts:34 deducts half the question's mmr from the starting 2000.
                const body = JSON.parse(response.body);
                expect(body.currentPlayerMMR).toBe(1975);
            });

            it('returns questionReview with the question text and answers', async () => {
                const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${fixedSessionId}` };
                await app.inject(askRequest);

                const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${fixedSessionId}&answer_idx=1` };

                const response =await app.inject(answerRequest);
                const body = JSON.parse(response.body);
                expect(body.questionReview).toMatchObject({
                    questionText: FIRST_JUNIOR_DEV.question,
                    answers: [FIRST_JUNIOR_DEV.a, FIRST_JUNIOR_DEV.b, FIRST_JUNIOR_DEV.c, FIRST_JUNIOR_DEV.e],
                    // game.ts:173. The correct answer, original index 2, shows third.
                    correctAnswerIndex: 2,
                    userAnswerIndex: 0
                });
            });
        });

        it('returns an explanation on questionReview when the bank carries one', async () => {
            // The developer bank has no explanations at all, so this cannot be
            // shown with the default session: the old version asserted a string
            // behind an `if` that was usually false, and would have failed the
            // moment the condition was removed. software_testing explains every
            // question.
            const explainedSessionId = await startFixedSitting('software-testing');
            const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${explainedSessionId}` };
            await app.inject(askRequest);

            const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${explainedSessionId}&answer_idx=1` };

            const response =await app.inject(answerRequest);

            const body = JSON.parse(response.body);

            expect(body.questionReview.explanation).toBe(FIRST_JUNIOR_TESTER.explanation);
        });

        it('returns a citations array on questionReview, empty for an unresearched bank', async () => {
            const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` };
            const response =await app.inject(answerRequest);
            const body = JSON.parse(response.body);

            // This session runs the developer bank, which is in no ledger. The
            // field must still be present: an absent array and an empty one
            // mean different things to the client.
            expect(body.questionReview.citations).toEqual([]);
        });

        it('returns an error payload when answer_idx is out of range', async () => {
            const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=10` };
            const response =await app.inject(answerRequest);
            expect(response.statusCode).toBe(200);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('Wrong Input');
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/answer-question?answer_idx=1' });
            expect(response.statusCode).toBe(400);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/answer-question?session_id=unknown&answer_idx=1' });
            expect(response.statusCode).toBe(404);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('Session not found');
        });
    });

    describe('GET /api/end-turn', () => {
        // The fixed draw makes answer_idx=1 a wrong answer to the first junior question.
        beforeEach(async () => {
            sessionId = await startFixedSitting('developer');
            const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${sessionId}` };
            await app.inject(askRequest);
            const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` };
            await app.inject(answerRequest);
        });

        it('returns the correct player name and retains answered question count', async () => {
            const endTurnRequest = { method: 'GET', url: `/api/end-turn?session_id=${sessionId}` };
            const response =await app.inject(endTurnRequest);
            expect(response.statusCode).toBe(200);
            const body = JSON.parse(response.body);
            expect(body.currentPlayer).toBe('player');
            expect(body.totalQuestionsAnswered).toBe(1);
            // player.ts:34 deducts half the question's mmr from the starting 2000.
            expect(body.currentPlayerMMR).toBe(1975);
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/end-turn' });
            expect(response.statusCode).toBe(400);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/end-turn?session_id=unknown' });
            expect(response.statusCode).toBe(404);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('Session not found');
        });
    });

    describe('GET /api/statistics', () => {
        // The fixed draw makes answer_idx=1 a wrong answer to the first junior question.
        beforeEach(async () => {
            sessionId = await startFixedSitting('developer');
            const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${sessionId}` };
            await app.inject(askRequest);
            const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` };
            await app.inject(answerRequest);
        });

        it('returns totalAttempts of 1 after one question answered', async () => {
            const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${sessionId}` };
            const response =await app.inject(statisticsRequest);
            expect(response.statusCode).toBe(200);
            const body = JSON.parse(response.body);
            expect(body.totalAttempts).toBe(1);
        });

        it('returns correctAnswers and incorrectAnswers that sum to totalAttempts', async () => {
            const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${sessionId}` };
            const response =await app.inject(statisticsRequest);
            const body = JSON.parse(response.body);
            const graded = body.correctAnswers + body.incorrectAnswers;
            expect(graded).toBe(body.totalAttempts);
        });

        it('returns an accuracyRate of 0 after one wrong answer', async () => {
            const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${sessionId}` };
            const response =await app.inject(statisticsRequest);
            const body = JSON.parse(response.body);
            expect(body.accuracyRate).toBe(0);
        });

        it('returns developer questionerType for a developer session', async () => {
            const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${sessionId}` };
            const response =await app.inject(statisticsRequest);
            const body = JSON.parse(response.body);
            expect(body.questionerType).toBe('developer');
            expect(body.personalityType).toBeUndefined();
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/statistics' });
            expect(response.statusCode).toBe(400);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/statistics?session_id=unknown' });
            expect(response.statusCode).toBe(404);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('Session not found');
        });
    });

    describe('GET /api/question-history', () => {
        beforeEach(async () => {});

        it('returns no reviews before any question is answered', async () => {
            const historyRequest = { method: 'GET', url: `/api/question-history?session_id=${sessionId}` };
            const response =await app.inject(historyRequest);
            expect(response.statusCode).toBe(200);
            const body = JSON.parse(response.body);
            expect(body.reviews).toEqual([]);
        });

        it('returns one review per answered question, in answer order', async () => {
            const stems = await playTurns(app, sessionId, 3, 1);

            const historyRequest = { method: 'GET', url: `/api/question-history?session_id=${sessionId}` };

            const response =await app.inject(historyRequest);
            const { reviews } = JSON.parse(response.body);
            expect(reviews).toHaveLength(3);
            const reviewed = reviews.map(review => review.questionText);
            expect(reviewed).toEqual(stems);
        });

        it('returns a review carrying the answers and the answered index', async () => {
            const fixedSessionId = await startFixedSitting('developer');
            const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${fixedSessionId}` };
            await app.inject(askRequest);
            const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${fixedSessionId}&answer_idx=2` };
            await app.inject(answerRequest);

            const historyRequest = { method: 'GET', url: `/api/question-history?session_id=${fixedSessionId}` };

            const response =await app.inject(historyRequest);
            const [review] = JSON.parse(response.body).reviews;
            expect(review).toMatchObject({
                answers: [FIRST_JUNIOR_DEV.a, FIRST_JUNIOR_DEV.b, FIRST_JUNIOR_DEV.c, FIRST_JUNIOR_DEV.e],
                // answer_idx is 1-based on the wire, 0-based in the review.
                userAnswerIndex: 1,
                // game.ts:173. The correct answer, original index 2, shows third.
                correctAnswerIndex: 2
            });
        });

        it('returns 400 with an error message when session_id is missing', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/question-history' });
            expect(response.statusCode).toBe(400);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('session_id is required');
        });

        it('returns 404 with an error message when session_id is unknown', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/question-history?session_id=unknown' });
            expect(response.statusCode).toBe(404);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('Session not found');
        });
    });

    async function startSurvey() {
        const startResponse = await app.inject({ method: 'GET', url: '/api/?questioner_type=work-style' });
        const surveySessionId = JSON.parse(startResponse.body).sessionId;
        return surveySessionId;
    }

    describe('GET /api/statistics for a work-style survey', () => {
        // answer_idx is 1-based on the wire; 3 is the middle 'Neutral' choice.
        const NEUTRAL_ANSWER_IDX = 3;

        async function playFullSurvey() {
            const surveySessionId = await startSurvey();
            await answerQuestions(app, surveySessionId, 99, NEUTRAL_ANSWER_IDX);
            return surveySessionId;
        }

        it('needs 99 questions to finish', async () => {
            const surveySessionId = await startSurvey();

            const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${surveySessionId}` };

            const response =await app.inject(askRequest);
            const body = JSON.parse(response.body);
            expect(body.totalQuestionsNeeded).toBe(99);
        });

        it('asks a question from a named factor once a player exists', async () => {
            const surveySessionId = await startSurvey();

            const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${surveySessionId}` };

            const response =await app.inject(askRequest);
            const body = JSON.parse(response.body);
            expect(body.category).toContain('Work Style');
            expect(body.tags).toHaveLength(1);
        });

        it('returns a nine-factor profile scored at 50 for a fully neutral sitting', async () => {
            const surveySessionId = await playFullSurvey();

            const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${surveySessionId}` };

            const response =await app.inject(statisticsRequest);
            const body = JSON.parse(response.body);

            expect(body.questionerType).toBe('work-style');
            const factors = Object.keys(body.personalityScores);
            expect(factors).toHaveLength(9);
            expect(body.personalityScores.patience).toBe(50);
            expect(body.personalityScores['locus-of-control']).toBe(50);
            // Every factor ties at 50, and the strict > at work-style-questioner.ts:205
            // keeps the first of WORK_STYLE_FACTORS, which is patience.
            expect(body.personalityType).toBe('Patience');
        });

        it('does not award MMR for a survey', async () => {
            const surveySessionId = await playFullSurvey();

            const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${surveySessionId}` };

            const response =await app.inject(statisticsRequest);
            const body = JSON.parse(response.body);
            expect(body.totalMmrGained).toBe(0);
        });

        it('omits the work-style profile for a developer session', async () => {
            const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${sessionId}` };
            const response =await app.inject(statisticsRequest);
            const body = JSON.parse(response.body);
            expect(body.personalityScores).toBeUndefined();
            expect(body.personalityType).toBeUndefined();
        });
    });

    // QUIZ-026. The result outlives the session, so a link still resolves after
    // the session itself expires.
    describe('GET /api/results/:sessionId', () => {
        it('returns the stored result for a finished sitting', async () => {
            const finishedSessionId = await playToGameOver(app, 'developer');

            const resultRequest = { method: 'GET', url: `/api/results/${finishedSessionId}` };

            const response =await app.inject(resultRequest);

            expect(response.statusCode).toBe(200);
            const body = JSON.parse(response.body);
            expect(body.sessionId).toBe(finishedSessionId);
            expect(body.questionerType).toBe('developer');
            // QUIZ-144. Nothing collects a name, so nothing is stored against
            // a finished sitting. The column keeps its older rows.
            expect(body.playerName).toBeNull();
            // app.js:146 stamps it with new Date().toISOString().
            expect(body.completedAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
        });

        it('stores the same statistics the live session reports', async () => {
            const finishedSessionId = await playToGameOver(app, 'developer');
            const statisticsRequest = { method: 'GET', url: `/api/statistics?session_id=${finishedSessionId}` };
            const live = await app.inject(statisticsRequest);

            const resultRequest = { method: 'GET', url: `/api/results/${finishedSessionId}` };

            const response =await app.inject(resultRequest);

            // QUIZ-076, QUIZ-077 and QUIZ-082. None of the three is stored:
            // the map reads the player's whole history, the rank reads every
            // other player's, and the audit is derived from the reviews the
            // result already carries. A stored result is a record of one
            // sitting.
            const { tagMastery, cohort, beliefAudit, ...reported } = JSON.parse(live.body);
            const body = JSON.parse(response.body);
            expect(body.statistics).toEqual(reported);
        });

        it('leaves the mastery map out of the stored result', async () => {
            const finishedSessionId = await playToGameOver(app, 'developer');

            const resultRequest = { method: 'GET', url: `/api/results/${finishedSessionId}` };

            const response =await app.inject(resultRequest);

            const body = JSON.parse(response.body);

            expect(body.statistics.tagMastery).toBeUndefined();
        });

        it('returns 404 for an unknown session id', async () => {
            const response =await app.inject({ method: 'GET', url: '/api/results/unknown' });

            expect(response.statusCode).toBe(404);
            const body = JSON.parse(response.body);
            expect(body.error).toBe('Result not found');
        });

        it('returns 404 while the session is still in progress', async () => {
            const unfinishedSessionId = await startSitting(app, 'developer');
            const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${unfinishedSessionId}` };
            await app.inject(askRequest);

            const resultRequest = { method: 'GET', url: `/api/results/${unfinishedSessionId}` };

            const response =await app.inject(resultRequest);

            expect(response.statusCode).toBe(404);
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

/**
Imports app.js with NODE_ENV set to `nodeEnvironment`, then restores the real value.
*/
function buildAppWithNodeEnvironment(nodeEnvironment) {
    process.env.NODE_ENV = nodeEnvironment;
    const app = buildApp();
    process.env.NODE_ENV = ORIGINAL_NODE_ENV;
    return app;
}

/**
Imports app.js with NODE_ENV absent, as `npm start` leaves it.
*/
function buildAppWithoutNodeEnvironment() {
    delete process.env.NODE_ENV;
    const app = buildApp();
    process.env.NODE_ENV = ORIGINAL_NODE_ENV;
    return app;
}

/**
The origin app.js allows back, or undefined when CORS was not registered.
*/
async function allowedOrigin(app) {
    await app.ready();
    const response =await app.inject({
        method: 'GET',
        url: '/api/',
        headers: { origin: DEV_ORIGIN }
    });
    return response.headers['access-control-allow-origin'];
}

describe('boot', () => {
    afterEach(() => {
        process.env.NODE_ENV = ORIGINAL_NODE_ENV;
    });

    it('builds the app when NODE_ENV is not set', () => {
        expect(buildAppWithoutNodeEnvironment).not.toThrow();
    });

    it('serves requests when NODE_ENV is not set', async () => {
        const app = buildAppWithoutNodeEnvironment();
        await app.ready();
        const response =await app.inject({ method: 'GET', url: '/api/' });
        expect(response.statusCode).toBe(200);
    });

    it('does not allow the dev frontend origin when NODE_ENV is not set', async () => {
        const app = buildAppWithoutNodeEnvironment();
        const origin = await allowedOrigin(app);
        expect(origin).toBeUndefined();
    });

    it('allows the dev frontend origin when NODE_ENV is dev', async () => {
        const app = buildAppWithNodeEnvironment('dev');
        const origin = await allowedOrigin(app);
        expect(origin).toBe('http://localhost:5173');
    });

    it('tolerates whitespace around dev', async () => {
        const app = buildAppWithNodeEnvironment(' dev\n');
        const origin = await allowedOrigin(app);
        expect(origin).toBe('http://localhost:5173');
    });

    it('does not allow the dev frontend origin in production', async () => {
        const app = buildAppWithNodeEnvironment('production');
        const origin = await allowedOrigin(app);
        expect(origin).toBeUndefined();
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
        await storeResults(handler.resultsRepository, SITTINGS);
    });

    afterEach(() => {
        process.env.RESULTS_API_KEY = ORIGINAL_API_KEY;
        if (ORIGINAL_API_KEY === undefined) {delete process.env.RESULTS_API_KEY;}
    });

    /**
    The session ids the endpoint returns for a query, newest sitting first.
    */
    async function listedIds(query) {
        const listRequest = {
            method: 'GET',
            url: `/api/results${query}`,
            headers: { 'x-api-key': API_KEY }
        };
        const response =await app.inject(listRequest);
        const { results } = JSON.parse(response.body);
        const sessionIds = results.map(record => record.sessionId);
        return sessionIds;
    }

    it('returns 401 without an api key', async () => {
        const response =await app.inject({ method: 'GET', url: '/api/results' });

        expect(response.statusCode).toBe(401);
        const body = JSON.parse(response.body);
        expect(body.error).toBe('Unauthorized');
    });

    it('returns 401 for the wrong api key', async () => {
        const response =await app.inject({
            method: 'GET',
            url: '/api/results',
            headers: { 'x-api-key': 'wrong' }
        });

        expect(response.statusCode).toBe(401);
    });

    it('lists every sitting newest first', async () => {
        const ids = await listedIds('');
        expect(ids).toEqual(['s4', 's3', 's2', 's1']);
    });

    it('reports a default page size of 20', async () => {
        const response =await app.inject({
            method: 'GET',
            url: '/api/results',
            headers: { 'x-api-key': API_KEY }
        });

        const body = JSON.parse(response.body);

        expect(body.limit).toBe(20);
    });

    it('filters by quiz type', async () => {
        const ids = await listedIds('?quizType=developer');
        expect(ids).toEqual(['s2', 's1']);
    });

    it('filters by player name', async () => {
        const ids = await listedIds('?playerName=Evan');
        expect(ids).toEqual(['s3', 's1']);
    });

    it('filters by quiz type and player name together', async () => {
        const ids = await listedIds('?quizType=mbti&playerName=Sam');
        expect(ids).toEqual(['s4']);
    });

    it('filters by a date range', async () => {
        const ids = await listedIds('?from=2026-08-02T00:00:00.000Z&to=2026-08-03T00:00:00.000Z');
        expect(ids)
            .toEqual(['s3', 's2']);
    });

    it('returns the first page for a limit', async () => {
        const ids = await listedIds('?limit=2');
        expect(ids).toEqual(['s4', 's3']);
    });

    it('returns the second page for a limit and an offset', async () => {
        const ids = await listedIds('?limit=2&offset=2');
        expect(ids).toEqual(['s2', 's1']);
    });

    it('caps an oversized page at 100', async () => {
        const response =await app.inject({
            method: 'GET',
            url: '/api/results?limit=5000',
            headers: { 'x-api-key': API_KEY }
        });

        const body = JSON.parse(response.body);

        expect(body.limit).toBe(100);
    });
});
