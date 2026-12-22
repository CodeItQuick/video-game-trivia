/**
 * Loaded before the API server by `playwright.config.ts`. Puts one wrong answer
 * of 2 January 2026 in the memory of the server for two players, because no
 * spec can wait for a review to become due.
 *
 * The question cites no claim, so practice and review ask it again and its
 * right answer is known.
 */
const isServer = process.argv[1]?.replaceAll('\\', '/').endsWith('src/app.js');

if (isServer) {
    if (process.env.DATABASE_URL) {throw new Error('The e2e server must run with an empty DATABASE_URL.');}
    const { createAnswerHistory } = require('../../server/src/answer-history');
    const { entryFor, RIGHT_SLOT } = require('../../server/src/question-catalog');
    const { SEEDED_QUESTION, PRACTICE_PLAYER, REVIEW_PLAYER } = require('./seeded-players.json');

    const { question, topic } = entryFor(SEEDED_QUESTION.questionerType, SEEDED_QUESTION.key);
    for (const playerId of [PRACTICE_PLAYER, REVIEW_PLAYER]) {
        createAnswerHistory().record(playerId, {
            sessionId: 'seeded',
            questionerType: SEEDED_QUESTION.questionerType,
            questionKey: SEEDED_QUESTION.key,
            claimId: null,
            topic,
            questionText: question.message(),
            setup: question.setup(),
            chosenAnswer: question.answer(0),
            correctAnswer: question.answer(RIGHT_SLOT),
            isCorrect: false,
            source: 'quiz',
            answeredAt: '2026-01-02T00:00:00.000Z',
        });
    }
}
