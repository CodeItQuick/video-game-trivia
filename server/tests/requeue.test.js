import { createRequire } from 'module';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';

/**
 * QUIZ-079. A question answered wrongly comes back, ahead of the unseen ones
 * in its tier, and leaves the queue once it is answered correctly.
 *
 * The app reaches its stores through require, so this file does too: an import
 * would build a second in-memory store and read an empty one.
 */
const require = createRequire(import.meta.url);
const answeredStore = require('../src/answered-questions.js').createAnsweredQuestions();
const { questionKey } = require('../src/question-key.js');
const { REQUEUE_LIMIT, bankQuestions } = require('../src/player-questioner.js');
const { QuestionerFactory } = require('../src/domain/dist/questioners/questioner-factory.js');

const QUIZ = 'concurrency';

/**
 * Questions from the tier a new player starts in. A requeued question stays in
 * its own tier, so one from `hard` would not be met until the player climbed.
 *
 * Only stems that appear once in the whole bank are used, because these tests
 * recognise a question by its stem and two questions may share one. That is
 * why `question-key.js` hashes the answers as well.
 */
function easyQuestions(count) {
    const questioner = QuestionerFactory.create(QUIZ);
    const stems = bankQuestions(QUIZ).map(question => question.message());
    const appearsOnce = stem => stems.filter(other => other === stem).length === 1;

    return questioner.easy.filter(question => appearsOnce(question.message())).slice(0, count);
}

let app;
let player;
let nextPlayer = 0;

beforeEach(async () => {
    app = (await readyApp()).fastify;
    nextPlayer++;
    player = `requeue-player-${nextPlayer}`;
});

/** Marks these questions as asked and answered wrongly, without playing. */
async function alreadyGotWrong(questions) {
    for (const question of questions) {
        await answeredStore.record(player, QUIZ, questionKey(question));
        await answeredStore.markAnswer(player, QUIZ, questionKey(question), false);
    }
}

/** Starts a sitting for this player and asks `count` questions, each answered with `answerIndex`. */
async function sit(count, answerIndex = 1) {
    const start = await app.inject({ method: 'GET', url: `/api/?questioner_type=${QUIZ}&player_id=${player}` });
    const { sessionId } = JSON.parse(start.body);

    const asked = [];
    let lastAnswer = null;
    for (let answered = 0; answered < count; answered++) {
        const question = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        // The payload's question is the stem followed by its answers.
        asked.push(JSON.parse(question.body).question[0]);
        const result = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=${answerIndex}` });
        lastAnswer = JSON.parse(result.body);
    }
    return { sessionId, asked, lastAnswer };
}

describe('a question answered wrongly', () => {
    describe('with the draw fixed', () => {
        // Math.random() at 0 picks the ordering [0,1,2,4] at
        // tiered-questioner.ts:67, so the correct answer, original index 2,
        // shows third: answer 3 is right and answer 1 is wrong.
        const RIGHT = 3;
        const WRONG = 1;
        beforeEach(() => vi.spyOn(Math, 'random').mockReturnValue(0));
        afterEach(() => vi.restoreAllMocks());

        it('is recorded as wrong', async () => {
            const { lastAnswer } = await sit(1, WRONG);

            expect(lastAnswer.correctAnswer).toBe(false);
            expect((await answeredStore.wrongKeysFor(player, QUIZ)).size).toBe(1);
        });

        it('is not recorded when the answer is right', async () => {
            const { lastAnswer } = await sit(1, RIGHT);

            expect(lastAnswer.correctAnswer).toBe(true);
            expect((await answeredStore.wrongKeysFor(player, QUIZ)).size).toBe(0);
        });
    });

    it('is asked again in the next sitting, ahead of the unseen ones', async () => {
        const [missed] = easyQuestions(1);
        await alreadyGotWrong([missed]);

        const { asked } = await sit(1);

        expect(asked[0]).toBe(missed.message());
    });

    it('leaves the queue once it is answered correctly', async () => {
        const [missed] = easyQuestions(1);
        await alreadyGotWrong([missed]);

        await answeredStore.markAnswer(player, QUIZ, questionKey(missed), true);

        expect(await answeredStore.wrongKeysFor(player, QUIZ)).not.toContain(questionKey(missed));
    });

    it('is not filtered out as a question the player has already seen', async () => {
        const [missed] = easyQuestions(1);
        await alreadyGotWrong([missed]);

        const { asked } = await sit(2);

        // QUIZ-074 removes an answered question from the bank. This is the one
        // case where that exclusion must not apply.
        expect(asked).toContain(missed.message());
    });

    it('never crowds the unseen questions out of a sitting', async () => {
        const missed = easyQuestions(REQUEUE_LIMIT + 2);
        await alreadyGotWrong(missed);

        const { asked } = await sit(10);

        const seenBefore = asked.filter(stem => missed.some(question => question.message() === stem));
        expect(seenBefore.length).toBeLessThanOrEqual(REQUEUE_LIMIT);
        expect(asked).toHaveLength(10);
    });
});
