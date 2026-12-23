/**
Drives a quiz from a fresh session to the point where the server declares a
winner, so a test can assert about a finished sitting without a loop of its
own. Answer 1 is a guess: whether it scores does not change when the quiz ends.
*/
const MAX_QUESTIONS = 200;

/**
The quiz that the topic and requeue tests sit.
*/
export const QUIZ = 'concurrency';

/**
Starts a sitting, sat by `playerId` when one is given.
*/
export async function startSitting(app, questionerType, playerId) {
    const player = playerId === undefined ? '' : `&player_id=${playerId}`;
    const startRequest = { method: 'GET', url: `/api/?questioner_type=${questionerType}${player}` };
    const startResponse = await app.inject(startRequest);
    const sessionId = JSON.parse(startResponse.body).sessionId;
    // Game.askQuestion returns early without a player, so nothing gets scored.
    const newGameRequest = { method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` };
    await app.inject(newGameRequest);
    return sessionId;
}

export async function playToGameOver(app, questionerType, playerId) {
    const sessionId = await startSitting(app, questionerType, playerId);

    for (let asked = 0; asked < MAX_QUESTIONS; asked++) {
        const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${sessionId}` };
        await app.inject(askRequest);
        const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` };
        const response = await app.inject(answerRequest);
        if (JSON.parse(response.body).gameOver) {return sessionId;}
    }

    const unfinishedMessage = `${questionerType} did not finish within ${MAX_QUESTIONS} questions`;
    throw new Error(unfinishedMessage);
}

/**
Starts a sitting from the query of a start request, with no player name, and
answers `count` questions with `answerIndex`. Answers the start body, every
ask-question payload and every answer payload in order, and the last answer.
*/
export async function sitQuestions(app, query, count, answerIndex = 1) {
    const startRequest = { method: 'GET', url: `/api/?${query}` };
    const startResponse = await app.inject(startRequest);
    const start = JSON.parse(startResponse.body);

    const asked = [];
    const answers = [];
    for (let answered = 0; answered < count; answered++) {
        const askRequest = { method: 'GET', url: `/api/ask-question?session_id=${start.sessionId}` };
        const question = await app.inject(askRequest);
        const questionPayload = JSON.parse(question.body);
        asked.push(questionPayload);
        const answerRequest = { method: 'GET', url: `/api/answer-question?session_id=${start.sessionId}&answer_idx=${answerIndex}` };
        const result = await app.inject(answerRequest);
        const answerPayload = JSON.parse(result.body);
        answers.push(answerPayload);
    }
    const lastAnswer = answers.at(-1);
    return { start, asked, answers, lastAnswer };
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

const MAX_SITTINGS = 100;

/**
Sits ten-question sittings for `playerId` until the bank comes round again.
How many that takes depends on the draw, so it is counted, not assumed.
Answers the start body of the recycled sitting and the sittings before it.
*/
export async function sitUntilRecycled(app, questionerType, playerId) {
    const query = `questioner_type=${questionerType}&player_id=${playerId}`;
    for (let sittings = 0; sittings < MAX_SITTINGS; sittings++) {
        const { start } = await sitQuestions(app, query, 10);
        if (start.recycled) {return { recycled: start, sittings };}
    }
    const notRecycledMessage = `${questionerType} had not recycled after ${MAX_SITTINGS} sittings`;
    throw new Error(notRecycledMessage);
}

/**
The JSON body of a GET to `url`.
*/
export async function getJson(app, url) {
    const response = await app.inject({ method: 'GET', url });
    const body = JSON.parse(response.body);
    return body;
}

const MAX_BRANCH_QUESTIONS = 40;

/**
Sits one whole-branch agentic-coding sitting for `player` with every answer
right. Needs `Math.random` held at 0, so RIGHT_ON_A_ZERO_DRAW is right.
*/
export async function sitAllRight(app, player) {
    const startUrl = `/api/?questioner_type=agentic-coding&player_id=${player}`;
    const start = await getJson(app, startUrl);
    for (let asked = 0; asked < MAX_BRANCH_QUESTIONS; asked++) {
        const askUrl = `/api/ask-question?session_id=${start.sessionId}`;
        await getJson(app, askUrl);
        const answerUrl = `/api/answer-question?session_id=${start.sessionId}&answer_idx=${RIGHT_ON_A_ZERO_DRAW}`;
        const answer = await getJson(app, answerUrl);
        if (answer.gameOver) {return;}
    }
    const unendedMessage = `the sitting did not end within ${MAX_BRANCH_QUESTIONS} questions`;
    throw new Error(unendedMessage);
}

/**
Sits `sittings` whole-branch sittings for `player`, every answer right.
*/
export async function sitAllRightRepeatedly(app, player, sittings) {
    for (let sitting = 0; sitting < sittings; sitting++) {
        await sitAllRight(app, player);
    }
}

/**
The answer index that is wrong when `Math.random()` returns 0.
*/
const WRONG_ON_A_ZERO_DRAW = 1;

/**
Sits one agentic-coding sitting for `player`, drafted to `tags`: `right`
questions answered right, then wrong ones until it ends. Needs `Math.random`
held at 0, so RIGHT_ON_A_ZERO_DRAW is right.
*/
export async function sitDrafted(app, player, tags, right) {
    const encoded = tags.map(tag => encodeURIComponent(tag));
    const startUrl = `/api/?questioner_type=agentic-coding&player_id=${player}&tags=${encoded.join(',')}`;
    const start = await getJson(app, startUrl);
    for (let asked = 0; asked < MAX_BRANCH_QUESTIONS; asked++) {
        const askUrl = `/api/ask-question?session_id=${start.sessionId}`;
        await getJson(app, askUrl);
        const answerIndex = asked < right ? RIGHT_ON_A_ZERO_DRAW : WRONG_ON_A_ZERO_DRAW;
        const answerUrl = `/api/answer-question?session_id=${start.sessionId}&answer_idx=${answerIndex}`;
        const answer = await getJson(app, answerUrl);
        if (answer.gameOver) {return;}
    }
    const unendedMessage = `the sitting did not end within ${MAX_BRANCH_QUESTIONS} questions`;
    throw new Error(unendedMessage);
}

/**
Sits `sittings` failed drafted sittings on one topic for `player`, in turn.
*/
export async function spendTopic(app, player, topic, sittings) {
    for (let sitting = 0; sitting < sittings; sitting++) {
        await sitDrafted(app, player, [topic], 0);
    }
}

/**
Marks each lesson complete for `player`.
*/
export async function completeLessons(app, player, ids) {
    for (const id of ids) {
        const progressRequest = { method: 'POST', url: `/api/lessons/${id}/progress?player_id=${player}`, payload: { completed: true } };
        await app.inject(progressRequest);
    }
}
