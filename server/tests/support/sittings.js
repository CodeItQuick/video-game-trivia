/**
Drives a quiz from a fresh session to the point where the server declares a
winner, so a test can assert about a finished sitting without a loop of its
own. Answer 1 is a guess: whether it scores does not change when the quiz ends.
*/
const MAX_QUESTIONS = 200;

/**
Starts a sitting, sat by `playerId` when one is given.
*/
export async function startSitting(app, questionerType, playerId) {
    const player = playerId === undefined ? '' : `&player_id=${playerId}`;
    const startResponse = await app.inject({ method: 'GET', url: `/api/?questioner_type=${questionerType}${player}` });
    const sessionId = JSON.parse(startResponse.body).sessionId;
    // Game.askQuestion returns early without a player, so nothing gets scored.
    await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` });
    return sessionId;
}

export async function playToGameOver(app, questionerType, playerId) {
    const sessionId = await startSitting(app, questionerType, playerId);

    for (let asked = 0; asked < MAX_QUESTIONS; asked++) {
        await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        const response = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
        if (JSON.parse(response.body).gameOver) return sessionId;
    }

    throw new Error(`${questionerType} did not finish within ${MAX_QUESTIONS} questions`);
}

/**
Starts a sitting from the query of a start request, with no player name, and
answers `count` questions with `answerIndex`. Answers the start body, every
ask-question payload and every answer payload in order, and the last answer.
*/
export async function sitQuestions(app, query, count, answerIndex = 1) {
    const startResponse = await app.inject({ method: 'GET', url: `/api/?${query}` });
    const start = JSON.parse(startResponse.body);

    const asked = [];
    const answers = [];
    for (let answered = 0; answered < count; answered++) {
        const question = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${start.sessionId}` });
        asked.push(JSON.parse(question.body));
        const result = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${start.sessionId}&answer_idx=${answerIndex}` });
        answers.push(JSON.parse(result.body));
    }
    return { start, asked, answers, lastAnswer: answers.at(-1) };
}

/**
The stem of each question asked. A payload's question is the stem, then its answers.
*/
export const stemsOf = asked => asked.map(payload => payload.question[0]);

/**
The answer index that is right when `Math.random()` returns 0. That draw picks
the ordering [0,1,2,4] at domain/src/questioners/tiered-questioner.ts:67, so
the correct answer, original index 2, shows third.
*/
export const RIGHT_ON_A_ZERO_DRAW = 3;

const MAX_SITTINGS = 20;

/**
Sits ten-question sittings for `playerId` until the bank comes round again.
How many that takes depends on the draw, so it is counted, not assumed.
Answers the start body of the recycled sitting and the sittings before it.
*/
export async function sitUntilRecycled(app, questionerType, playerId) {
    const query = `questioner_type=${questionerType}&player_id=${playerId}`;
    for (let sittings = 0; sittings < MAX_SITTINGS; sittings++) {
        const { start } = await sitQuestions(app, query, 10);
        if (start.recycled) return { recycled: start, sittings };
    }
    throw new Error(`${questionerType} had not recycled after ${MAX_SITTINGS} sittings`);
}

/**
The JSON body of a GET to `url`.
*/
export async function getJson(app, url) {
    const response = await app.inject({ method: 'GET', url });
    return JSON.parse(response.body);
}
