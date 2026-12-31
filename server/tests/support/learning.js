import { createRequire } from 'node:module';

const thisModuleUrl = import.meta.url;
const require = createRequire(thisModuleUrl);
const { createAnswerHistory } = require('../../src/answer-history');
const { createLearnerStore } = require('../../src/learner-store');
const { createLessonProgress } = require('../../src/lesson-progress');
const { absent } = require('../../src/absent.json');
const { entryFor, RIGHT_SLOT } = require('../../src/question-catalog');

/**
The time that the route tests hold the clock at.
*/
export const NOW = Date.parse('2026-06-10T12:00:00.000Z');

/**
Three questions of the llm-fundamentals bank. Each tests a claim of
its own, `llm_fundamentals-08`, `-16` and `-22`, and each claim has more questions.
*/
export const SAMPLING_QUESTION = 'G5Wa2yjFOd5W';
export const FABRICATION_QUESTION = 'mFMSblN8LB1P';
export const CONFIDENCE_QUESTION = 'TSBxoEeEwcih';

/**
The history and the learner store that the app under test reads.
*/
export const historyOfApp = () => createAnswerHistory();
export const learnerOfApp = () => createLearnerStore();
export const lessonProgressOfApp = () => createLessonProgress();

/**
Puts one answer to a llm-fundamentals question in the history, as a quiz
writes it. Wrong unless the test says otherwise.
*/
export async function seedAnswer(playerId, questionKey, fields = {}) {
    const entry = entryFor('llm-fundamentals', questionKey);
    await historyOfApp().record(playerId, {
        sessionId: 'seeded-sitting',
        questionerType: 'llm-fundamentals',
        questionKey,
        claimId: entry?.claimId ?? absent,
        topic: entry?.topic ?? 'Retired Topic',
        questionText: entry?.question.message() ?? 'A question that left the bank',
        setup: '',
        chosenAnswer: entry?.question.answer(0) ?? 'The old wrong answer',
        correctAnswer: entry?.question.answer(RIGHT_SLOT) ?? 'The old right answer',
        isCorrect: false,
        source: 'quiz',
        ...fields
    });
}

/**
POSTs `payload`, and answers the status with the body.
*/
export async function postJson(app, url, payload, headers = {}) {
    const response = await app.inject({ method: 'POST', url, payload, headers });
    return { status: response.statusCode, body: JSON.parse(response.body) };
}

const answerIndexOf = (question, isRight) => {
    const entry = entryFor('llm-fundamentals', question.key);
    const rightIndex = question.answers.indexOf(entry.question.answer(RIGHT_SLOT));
    return isRight ? rightIndex : (rightIndex + 1) % question.answers.length;
};

/**
Answers the next question of a practice session of `player`, right or wrong.
Answers the question that was asked and the reply.
*/
export async function answerNext(app, player, sessionId, isRight) {
    const state = await app.inject({ method: 'GET', url: `/api/practice/${sessionId}?player_id=${player}` });
    const { question } = JSON.parse(state.body);
    const payload = { questionKey: question.key, answerIndex: answerIndexOf(question, isRight) };
    const reply = await postJson(app, `/api/practice/${sessionId}/answers?player_id=${player}`, payload);
    return { question, payload, reply };
}

/**
Puts one wrong answer in the history for each key, in `count` sittings.
*/
export async function seedWrong(playerId, questionKeys, count = 1) {
    for (const questionKey of questionKeys) {
        for (let sitting = 0; sitting < count; sitting++) {
            await seedAnswer(playerId, questionKey, { sessionId: `sitting-${sitting}`, answeredAt: '2026-06-01T00:00:00.000Z' });
        }
    }
}

const EIGHT_DAYS = 8 * 86_400_000;

/**
Puts a first right answer in the history, then one review for each result.
Every review comes after it was due.
*/
export async function seedReviews(playerId, results) {
    await seedAnswer(playerId, SAMPLING_QUESTION, { isCorrect: true, answeredAt: '2025-01-01T00:00:00.000Z' });
    let answeredAt = Date.parse('2025-06-01T00:00:00.000Z');
    for (const [index, isCorrect] of results.entries()) {
        await seedAnswer(playerId, SAMPLING_QUESTION, { sessionId: `review-${index}`, source: 'review', isCorrect, answeredAt: new Date(answeredAt).toISOString() });
        answeredAt += EIGHT_DAYS;
    }
}
