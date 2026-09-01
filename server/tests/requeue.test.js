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
const { bankQuestions } = require('../src/player-questioner.js');
const { QuestionerFactory } = require('../src/domain/dist/questioner-factory.js');

const QUIZ = 'dsa';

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

afterEach(() => {
    vi.restoreAllMocks();
});

/** Marks these questions as asked and answered wrongly, without playing. */
async function alreadyGotWrong(questions) {
    for (const question of questions) {
        await answeredStore.record(player, QUIZ, questionKey(question));
        await answeredStore.markAnswer(player, QUIZ, questionKey(question), false);
    }
}

/** Starts a sitting for this player and asks `count` questions. */
async function sit(count) {
    const start = await app.inject({ method: 'GET', url: `/api/?questioner_type=${QUIZ}&player_id=${player}` });
    const { sessionId } = JSON.parse(start.body);

    const asked = [];
    let lastAnswer = null;
    for (let answered = 0; answered < count; answered++) {
        const question = await app.inject({ method: 'GET', url: `/api/ask-question?session_id=${sessionId}` });
        // The payload's question is the stem followed by its answers.
        asked.push(JSON.parse(question.body).question[0]);
        const result = await app.inject({ method: 'GET', url: `/api/answer-question?session_id=${sessionId}&answer_idx=1` });
        lastAnswer = JSON.parse(result.body);
    }
    return { sessionId, asked, lastAnswer };
}

describe('a question answered wrongly', () => {
    it('is recorded as wrong, and a right answer is not', async () => {
        const { lastAnswer } = await sit(1);

        const queued = await answeredStore.wrongKeysFor(player, QUIZ);

        expect(queued.size).toBe(lastAnswer.correctAnswer === true ? 0 : 1);
    });

    // QUIZ-145 changed what "ahead of" can mean here. A bank draws its tier at
    // random, so a requeued question leads its own tier and not the sitting.
    // The draw is pinned to the first stocked tier, which is easy, so the test
    // asserts the requeue rather than which tier the dice chose.
    it('is asked again in the next sitting, ahead of the unseen ones in its tier', async () => {
        const [missed] = easyQuestions(1);
        await alreadyGotWrong([missed]);

        vi.spyOn(Math, 'random').mockReturnValue(0);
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

        // QUIZ-145 draws the tier at random, so it is pinned to the first
        // stocked one to assert the requeue rather than the dice.
        vi.spyOn(Math, 'random').mockReturnValue(0);
        const { asked } = await sit(2);

        // QUIZ-074 removes an answered question from the bank. This is the one
        // case where that exclusion must not apply.
        expect(asked).toContain(missed.message());
    });

    // QUIZ-146 removed the cap of three. Every wrong answer comes back, and a
    // player who owes five meets all five before anything unseen in that tier.
    it('brings back every wrong answer, not the first three', async () => {
        const missed = easyQuestions(5);
        await alreadyGotWrong(missed);

        vi.spyOn(Math, 'random').mockReturnValue(0);
        const { asked } = await sit(5);

        expect(asked.sort()).toEqual(missed.map(question => question.message()).sort());
    });
});

/**
 * QUIZ-146. A question is retired by being answered correctly, not by being
 * answered. The three cases are one story, so they read as one sitting each.
 */
describe('a question answered correctly', () => {
    /** Records this question as met and answered whichever way. */
    async function alreadyAnswered(question, correct) {
        await answeredStore.record(player, QUIZ, questionKey(question));
        await answeredStore.markAnswer(player, QUIZ, questionKey(question), correct);
    }

    it('is never asked again', async () => {
        const [retired] = easyQuestions(1);
        await alreadyAnswered(retired, true);

        vi.spyOn(Math, 'random').mockReturnValue(0);
        const { asked } = await sit(10);

        expect(asked).not.toContain(retired.message());
    });

    it('comes back while it is still wrong, and stops once it is right', async () => {
        const [owed] = easyQuestions(1);
        await alreadyAnswered(owed, false);

        vi.spyOn(Math, 'random').mockReturnValue(0);
        const whileWrong = await sit(1);
        expect(whileWrong.asked[0]).toBe(owed.message());

        await alreadyAnswered(owed, true);
        const onceRight = await sit(10);

        expect(onceRight.asked).not.toContain(owed.message());
    });

    it('leaves a question the player has never met in the bank', async () => {
        const [retired, untouched] = easyQuestions(2);
        await alreadyAnswered(retired, true);

        const { questioner } = require('../src/player-questioner.js').questionerForPlayer(
            QUIZ,
            'adaptive',
            await answeredStore.correctKeysFor(player, QUIZ),
        );
        const stems = questioner.easy.map(question => question.message());

        expect(stems).toContain(untouched.message());
        expect(stems).not.toContain(retired.message());
    });
});
