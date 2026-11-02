/**
 * Drives a quiz from a fresh session to the point where the server declares a
 * winner, so a test can assert about a finished sitting without a loop of its
 * own. Answer 1 is a guess: whether it scores does not change when the quiz ends.
 */
const MAX_QUESTIONS = 200;

/** Starts a sitting, sat by `playerId` when one is given. */
export async function startSitting(app, questionerType, playerId) {
    const player = playerId === undefined ? '' : `&player_id=${playerId}`;
    const startRes = await app.inject({ method: 'GET', url: `/api/?questioner_type=${questionerType}${player}` });
    const sessionId = JSON.parse(startRes.body).sessionId;
    // Game.askQuestion returns early without a player, so nothing gets scored.
    await app.inject({ method: 'GET', url: `/api/create-new-game?session_id=${sessionId}&playerOne=Evan` });
    return sessionId;
}

export async function playToGameOver(app, questionerType, playerId) {
    const sessionId = await startSitting(app, questionerType, playerId);

    for (let asked = 0; asked < MAX_QUESTIONS; asked++) {
        await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        const res = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
        if (JSON.parse(res.body).gameOver) return sessionId;
    }

    throw new Error(`${questionerType} did not finish within ${MAX_QUESTIONS} questions`);
}
