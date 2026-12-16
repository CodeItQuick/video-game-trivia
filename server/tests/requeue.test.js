import { createRequire } from 'node:module';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { recordWrongAnswers } from './support/answered-questions.js';
import { sitQuestions } from './support/sittings.js';

/**
QUIZ-079. A question answered wrongly comes back, ahead of the unseen ones
in its tier, and leaves the queue once it is answered correctly.

The app reaches its stores through require, so this file does too: an import
would build a second in-memory store and read an empty one.
*/
const thisModule = import.meta.url;
const require = createRequire(thisModule);
const answeredQuestions = require('../src/answered-questions.js');
const answeredStore = answeredQuestions.createAnsweredQuestions();
const { questionKey } = require('../src/domain/dist/question-key.js');
const { REQUEUE_LIMIT, bankQuestions } = require('../src/domain/dist/questioners/player-questioner.js');
const { QuestionerFactory } = require('../src/domain/dist/questioners/questioner-factory.js');

const QUIZ = 'concurrency';

/**
Questions from the tier a new player starts in. A requeued question stays in
its own tier, so one from `hard` would not be met until the player climbed.

Only stems that appear once in the whole bank are used, because these tests
recognise a question by its stem and two questions may share one. That is
why `domain/src/question-key.ts` hashes the answers as well.
*/
function easyQuestions(count) {
    const questioner = QuestionerFactory.create(QUIZ);
    const bank = bankQuestions(QUIZ);
    const stems = bank.map((question) => {
        const stem = question.message();
        return stem;
    });
    const isUnique = (question) => {
        const stem = question.message();
        const sameStems = stems.filter(other => other === stem);
        const isOnce = sameStems.length === 1;
        return isOnce;
    };

    const unique = questioner.easy.filter(question => isUnique(question));
    const firstUnique = unique.slice(0, count);
    return firstUnique;
}

// A fresh app and a new player for each test, read through this holder.
const state = { nextPlayer: 0 };

beforeEach(async () => {
    const ready = await readyApp();
    state.app = ready.fastify;
    state.nextPlayer++;
    state.player = `requeue-player-${state.nextPlayer}`;
});

/**
Marks these questions as asked and answered wrongly, without playing.
*/
const alreadyGotWrong = (questions) => {
    const keys = questions.map(question => questionKey(question));
    const recording = recordWrongAnswers(answeredStore, state.player, QUIZ, keys);
    return recording;
};

/**
Sits this quiz as this player, answering `count` questions with `answerIndex`.
Answers the stems asked, in order, and the last answer payload.
*/
async function sitThisQuiz(count, answerIndex = 1) {
    const query = `questioner_type=${QUIZ}&player_id=${state.player}`;
    const { asked, lastAnswer } = await sitQuestions(state.app, query, count, answerIndex);
    // The payload's question is the stem followed by its answers.
    const askedStems = asked.map(payload => payload.question[0]);
    return { asked: askedStems, lastAnswer };
}

describe('a question answered wrongly', () => {
    describe('with the draw fixed', () => {
        // Math.random() at 0 picks the ordering [0,1,2,4] at
        // tiered-questioner.ts:67, so the correct answer, original index 2,
        // shows third: answer 3 is right and answer 1 is wrong.
        const RIGHT = 3;
        const WRONG = 1;
        beforeEach(() => {
            const random = vi.spyOn(Math, 'random');
            random.mockReturnValue(0);
        });
        afterEach(() => vi.restoreAllMocks());

        it('is recorded as wrong', async () => {
            const { lastAnswer } = await sitThisQuiz(1, WRONG);

            expect(lastAnswer.correctAnswer).toBe(false);
            const wrongKeys = await answeredStore.wrongKeysFor(state.player, QUIZ);
            expect(wrongKeys.size).toBe(1);
        });

        it('is not recorded when the answer is right', async () => {
            const { lastAnswer } = await sitThisQuiz(1, RIGHT);

            expect(lastAnswer.correctAnswer).toBe(true);
            const wrongKeys = await answeredStore.wrongKeysFor(state.player, QUIZ);
            expect(wrongKeys.size).toBe(0);
        });
    });

    it('is asked again in the next sitting, ahead of the unseen ones', async () => {
        const [missed] = easyQuestions(1);
        await alreadyGotWrong([missed]);

        const { asked } = await sitThisQuiz(1);

        const missedStem = missed.message();
        expect(asked[0]).toBe(missedStem);
    });

    it('leaves the queue once it is answered correctly', async () => {
        const [missed] = easyQuestions(1);
        await alreadyGotWrong([missed]);

        const missedKey = questionKey(missed);
        await answeredStore.markAnswer(state.player, QUIZ, missedKey, true);

        const wrongKeys = await answeredStore.wrongKeysFor(state.player, QUIZ);
        expect(wrongKeys).not.toContain(missedKey);
    });

    it('is not filtered out as a question the player has already seen', async () => {
        const [missed] = easyQuestions(1);
        await alreadyGotWrong([missed]);

        const { asked } = await sitThisQuiz(2);

        // QUIZ-074 removes an answered question from the bank. This is the one
        // case where that exclusion must not apply.
        const missedStem = missed.message();
        expect(asked).toContain(missedStem);
    });

    it('never crowds the unseen questions out of a sitting', async () => {
        const overTheLimit = REQUEUE_LIMIT + 2;
        const missed = easyQuestions(overTheLimit);
        await alreadyGotWrong(missed);

        const { asked } = await sitThisQuiz(10);

        const missedMessages = missed.map((question) => {
            const stem = question.message();
            return stem;
        });
        const missedStems = new Set(missedMessages);
        const seenBefore = asked.filter(stem => missedStems.has(stem));
        expect(seenBefore.length).toBeLessThanOrEqual(REQUEUE_LIMIT);
        expect(asked).toHaveLength(10);
    });
});
