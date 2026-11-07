/**
 * Drives a session through a run of questions with the same answer each time,
 * so a test can assert about what the run left behind without a loop of its own.
 * Nothing here decides an assertion.
 */

/** Asks, answers and ends `count` turns. Returns the stems in the order asked. */
export async function playTurns(app, sessionId, count, answerIdx) {
    const stems = [];

    for (let asked = 0; asked < count; asked++) {
        const question = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        stems.push(JSON.parse(question.body).question[0]);
        await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=${answerIdx}` });
        await app.inject({ method: 'GET', url: `/api/end-turn?session_id=${sessionId}` });
    }

    return stems;
}

/** Asks and answers `count` questions, with no end-turn between them, as a survey is played. */
export async function answerQuestions(app, sessionId, count, answerIdx) {
    for (let asked = 0; asked < count; asked++) {
        await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=${answerIdx}` });
    }
}
