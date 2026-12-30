import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { UNREACHABLE } from './support/database.js';
import { answerNext, historyOfApp, learnerOfApp, postJson, seedAnswer, seedWrong, CONFIDENCE_QUESTION, FABRICATION_QUESTION, NOW, SAMPLING_QUESTION } from './support/learning.js';
import { getJson } from './support/sittings.js';
import absentValues from '../src/absent.json';

const { absent } = absentValues;

/**
E87 and E88 through the routes: the list of mistakes, practice and review. The
rules have their own tests in `domain/tests`.
*/
const server = {};

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
    vi.useFakeTimers({ toFake: ['Date'], now: NOW });
});

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
});

const start = (player, payload) => postJson(server.app, `/api/practice?player_id=${player}`, payload);
const mistakesOf = (player, query = '') => getJson(server.app, `/api/mistakes?player_id=${player}${query}`);
const practiceOf = (player, id) => getJson(server.app, `/api/practice/${id}?player_id=${player}`);
const startedId = async (player, payload) => {
    const { body } = await start(player, payload);
    return body.id;
};
const seedThree = async player => {
    await seedAnswer(player, SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
    await seedAnswer(player, FABRICATION_QUESTION, { answeredAt: '2026-06-02T00:00:00.000Z' });
    await seedAnswer(player, CONFIDENCE_QUESTION, { answeredAt: '2026-06-03T00:00:00.000Z' });
};
const seedAgain = (player, key, fields) => seedAnswer(player, key, { sessionId: 'second-sitting', ...fields });

describe('GET /api/mistakes', () => {
    it('lists the mistakes newest first, with the totals', async () => {
        await seedThree('lister');

        const { mistakes, totals } = await mistakesOf('lister');
        expect(mistakes.map(mistake => mistake.questionKey)).toEqual([CONFIDENCE_QUESTION, FABRICATION_QUESTION, SAMPLING_QUESTION]);
        expect(totals).toEqual({ all: 3, unresolved: 3, corrected: 0, retained: 0 });
    });

    it('sends the review of the wrong answer', async () => {
        await seedAnswer('reviewer', SAMPLING_QUESTION);

        const { mistakes } = await mistakesOf('reviewer');
        const { review, topic, branch } = mistakes[0];
        expect([topic, branch, review.answers.length, review.citations[0].claimId]).toEqual(['Sampling & Reproducibility', 'How LLMs Work', 4, 'llm_fundamentals-08']);
        expect(review.userAnswerIndex).not.toBe(review.correctAnswerIndex);
    });

    it('shows the answer of the sitting asked for, and not a later one', async () => {
        await seedAnswer('two-answers', 'no-such-key', { sessionId: 'the-quiz', chosenAnswer: 'Quiz choice', answeredAt: '2026-06-01T00:00:00.000Z' });
        await seedAnswer('two-answers', 'no-such-key', { sessionId: 'the-practice', chosenAnswer: 'Practice choice', answeredAt: '2026-06-02T00:00:00.000Z' });

        const { mistakes } = await mistakesOf('two-answers', '&sitting=the-quiz');
        const [{ review }] = mistakes;
        expect(review.answers[review.userAnswerIndex]).toBe('Quiz choice');
    });

    it('sends the session length that the player saved', async () => {
        await learnerOfApp().changeSettings('short-sessions', { sessionLength: 5 });

        const { sessionLength } = await mistakesOf('short-sessions');
        expect(sessionLength).toBe(5);
    });

    it('shows the stored text of a question that left the bank', async () => {
        await seedAnswer('old-timer', 'no-such-key');

        const { mistakes, practicable } = await mistakesOf('old-timer');
        expect([mistakes[0].review.questionText, mistakes[0].review.answers, practicable]).toEqual(['A question that left the bank', ['The old right answer', 'The old wrong answer'], 0]);
    });

    it.each([
        ['the correct answer', { correctAnswer: 'Old right words' }, ['Old right words', 'The model learned from your earlier calls'], 1, 0],
        ['the chosen answer', { chosenAnswer: 'Old wrong words' }, ['Old wrong words', 'The same prompt can still give different words'], 0, 1],
        ['both answers', { chosenAnswer: 'Old wrong words', correctAnswer: 'Old right words' }, ['Old right words', 'Old wrong words'], 1, 0],
    ])('marks the stored words after a rewording of %s', async (name, texts, answers, userAnswerIndex, correctAnswerIndex) => {
        const player = `reworded-${name.replaceAll(' ', '-')}`;
        await seedAnswer(player, SAMPLING_QUESTION, texts);

        const { mistakes } = await mistakesOf(player);
        expect(mistakes[0].review).toMatchObject({ answers, userAnswerIndex, correctAnswerIndex });
    });

    it('fills the text of an answer from before the history, and says that the choice is unknown', async () => {
        await seedAnswer('early-player', SAMPLING_QUESTION, { source: 'earlier', chosenAnswer: absent, questionText: '', correctAnswer: '', claimId: absent, topic: absent });

        const { mistakes } = await mistakesOf('early-player');
        expect([mistakes[0].review.questionText, mistakes[0].isAnswerKnown, mistakes[0].review.userAnswerIndex]).toEqual(['Why can that happen?', false, -1]);
    });

    it.each([
        ['the topic', '&type=llm-fundamentals&topic=Hallucination%20%26%20Fabrication', [FABRICATION_QUESTION]],
        ['a search', '&q=HOW%20MANY%20of', [CONFIDENCE_QUESTION]],
        ['a role with no such branch', '&track=backend-developer', []],
        ['the status', '&status=corrected', []],
        ['open mistakes', '&status=open&q=fastcsvmerge', [FABRICATION_QUESTION]],
    ])('filters by %s', async (_name, query, expected) => {
        await seedThree(`filterer-${query.length}`);

        const { mistakes } = await mistakesOf(`filterer-${query.length}`, query);
        expect(mistakes.map(mistake => mistake.questionKey)).toEqual(expected);
    });

    it('sorts by the number of wrong answers', async () => {
        await seedThree('sorter');
        await seedAgain('sorter', SAMPLING_QUESTION, { answeredAt: '2026-06-01T01:00:00.000Z' });

        const { mistakes } = await mistakesOf('sorter', '&sort=frequent');
        expect(mistakes.map(mistake => [mistake.questionKey, mistake.wrongCount])[0]).toEqual([SAMPLING_QUESTION, 2]);
    });

    it('sends 20 at a time', async () => {
        const keys = Array.from({ length: 21 }, (_, index) => `gone-${index}`);
        await seedWrong('collector', keys);

        const [first, second] = await Promise.all([mistakesOf('collector'), mistakesOf('collector', '&offset=20')]);
        expect([first.found, first.mistakes.length, second.mistakes.length]).toEqual([21, 20, 1]);
    });

    it('answers 503 when the history cannot be read', async () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);
        const { fastify } = await readyApp();

        const response = await fastify.inject({ method: 'GET', url: '/api/mistakes?player_id=anyone' });
        expect(response.statusCode).toBe(503);
    });

    it('refuses an account id that no token proves', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/mistakes?player_id=auth0%7Csomeone' });
        expect(response.statusCode).toBe(401);
    });

    it('asks for a player id', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/mistakes' });
        expect(response.statusCode).toBe(400);
    });
});

describe('POST /api/practice for mistakes', () => {
    it('starts a session of the size asked for', async () => {
        await seedThree('two-please');

        const { body } = await start('two-please', { mode: 'practice', size: 2 });
        expect(body.total).toBe(2);
    });

    it('uses every open mistake when there are fewer than asked for', async () => {
        await seedThree('ten-please');

        const { body } = await start('ten-please', { mode: 'practice', size: 10 });
        expect(body.total).toBe(3);
    });

    it('asks a different question on the same claim', async () => {
        await seedAnswer('variety', SAMPLING_QUESTION);
        const id = await startedId('variety', { mode: 'practice' });

        const { question } = await practiceOf('variety', id);
        expect(question.key).not.toBe(SAMPLING_QUESTION);
    });

    it('asks a question of another quiz when its own quiz has no other on the claim', async () => {
        await seedAnswer('shared-claim', 'aU3SJeiePQvE', { claimId: 'system_design-02', questionerType: 'software-testing', topic: 'Test Design' });
        const id = await startedId('shared-claim', { mode: 'practice' });
        const session = await learnerOfApp().sessionById(id);
        expect(session.items.map(item => item.questionerType)).toEqual(['system-design']);
    });

    it('stays in the quiz asked for, and repeats the question', async () => {
        // The only software testing question on its claim.
        await seedAnswer('one-quiz', 'QWigLT5nhgCF', { claimId: 'software_testing-58', questionerType: 'software-testing', topic: 'Test Design & Structure' });
        const id = await startedId('one-quiz', { mode: 'practice', scope: { type: 'software-testing' } });

        const { question } = await practiceOf('one-quiz', id);
        expect(question.key).toBe('QWigLT5nhgCF');
    });

    it('sends the question with no answer key', async () => {
        await seedAnswer('no-peeking', SAMPLING_QUESTION);
        const id = await startedId('no-peeking', { mode: 'practice' });

        const { question } = await practiceOf('no-peeking', id);
        expect(Object.keys(question)).toEqual(['key', 'text', 'setup', 'answers']);
    });

    it('practices the wrong answers of one sitting only', async () => {
        await seedAnswer('one-sitting', SAMPLING_QUESTION);
        await seedAnswer('one-sitting', CONFIDENCE_QUESTION, { sessionId: 'other-sitting' });

        const { body } = await start('one-sitting', { mode: 'practice', size: 'all', scope: { sitting: 'other-sitting' } });
        expect(body.total).toBe(1);
    });

    it('practices one topic only', async () => {
        await seedThree('one-topic');

        const { body } = await start('one-topic', { mode: 'practice', scope: { type: 'llm-fundamentals', topic: 'Confidence & Calibration' } });
        expect(body.total).toBe(1);
    });

    it('answers 404 when there is nothing to practice', async () => {
        const { status } = await start('perfect', { mode: 'practice' });
        expect(status).toBe(404);
    });

    it('refuses a mode that does not exist', async () => {
        const { status } = await start('confused', { mode: 'cram' });
        expect(status).toBe(400);
    });

    it('does not replace an unfinished session until the player confirms it', async () => {
        await seedThree('interrupted');
        const id = await startedId('interrupted', { mode: 'practice' });
        await answerNext(server.app, 'interrupted', id, true);

        const refused = await start('interrupted', { mode: 'practice' });
        const replaced = await start('interrupted', { mode: 'practice', replace: true });
        expect([refused.status, refused.body.unfinished, replaced.status]).toEqual([409, { id, mode: 'practice', left: 2, total: 3 }, 200]);
    });
});

describe('a practice session', () => {
    it('counts a question as abandoned until it is answered', async () => {
        await seedAnswer('leaver', SAMPLING_QUESTION);
        const id = await startedId('leaver', { mode: 'practice' });
        const { question } = await practiceOf('leaver', id);
        const before = await historyOfApp().abandonedFor('leaver');
        await answerNext(server.app, 'leaver', id, true);

        const after = await historyOfApp().abandonedFor('leaver');
        expect(before).toEqual([{ sessionId: id, questionerType: 'llm-fundamentals', questionKey: question.key }]);
        expect(after).toEqual([]);
    });

    it('keeps the answers in the order they were shown, and the time on the screen', async () => {
        await seedAnswer('timed-practice', SAMPLING_QUESTION);
        const id = await startedId('timed-practice', { mode: 'practice' });
        const { question } = await practiceOf('timed-practice', id);
        await postJson(server.app, `/api/practice/${id}/answers?player_id=timed-practice`, { questionKey: question.key, answerIndex: 0, activeMs: 1500 });

        const events = await historyOfApp().eventsFor('timed-practice');
        const { answerOrder, activeMs, source } = events.find(event => event.sessionId === id);
        expect([answerOrder, activeMs, source]).toEqual([question.answers, 1500, 'practice']);
    });

    it('corrects a mistake, and says so at the end', async () => {
        await seedAnswer('corrector', SAMPLING_QUESTION);
        const id = await startedId('corrector', { mode: 'practice' });
        const { reply } = await answerNext(server.app, 'corrector', id, true);

        const { results, question } = await practiceOf('corrector', id);
        const { mistakes } = await mistakesOf('corrector');
        expect([reply.body.isCorrect, reply.body.finished, question]).toEqual([true, true, absent]);
        expect([results.corrected, results.open, mistakes[0].status]).toEqual([1, 0, 'corrected']);
    });

    it('sends the explanation with the answer in the order that the player saw', async () => {
        await seedAnswer('order-keeper', SAMPLING_QUESTION);
        const id = await startedId('order-keeper', { mode: 'practice' });
        const { question, payload, reply } = await answerNext(server.app, 'order-keeper', id, false);

        const { review } = reply.body;
        expect([review.answers, review.userAnswerIndex]).toEqual([question.answers, payload.answerIndex]);
        expect(review.explanation).not.toBe('');
    });

    it('marks the stored words in the results and in a repeated answer after a rewording', async () => {
        await seedAnswer('reworded-later', SAMPLING_QUESTION);
        const id = await startedId('reworded-later', { mode: 'practice' });
        const { question } = await practiceOf('reworded-later', id);
        await seedAnswer('reworded-later', question.key, { sessionId: id, source: 'practice', chosenAnswer: 'Old wrong words', correctAnswer: 'Old right words' });

        const { results } = await practiceOf('reworded-later', id);
        const repeated = await postJson(server.app, `/api/practice/${id}/answers?player_id=reworded-later`, { questionKey: question.key, answerIndex: 0 });
        const stored = { answers: ['Old right words', 'Old wrong words'], userAnswerIndex: 1, correctAnswerIndex: 0 };
        expect(results.wrong).toMatchObject([stored]);
        expect(repeated.body.review).toMatchObject(stored);
    });

    it('continues at the first question with no answer', async () => {
        await seedThree('returner');
        const id = await startedId('returner', { mode: 'practice' });
        const first = await answerNext(server.app, 'returner', id, true);

        const state = await practiceOf('returner', id);
        expect([state.answered, state.total]).toEqual([1, 3]);
        expect(state.question.key).not.toBe(first.question.key);
    });

    it('gives a repeated answer the first result, and counts it once', async () => {
        await seedThree('double-clicker');
        const id = await startedId('double-clicker', { mode: 'practice' });
        const { payload } = await answerNext(server.app, 'double-clicker', id, false);
        const repeated = await postJson(server.app, `/api/practice/${id}/answers?player_id=double-clicker`, { ...payload, answerIndex: (payload.answerIndex + 1) % 4 });

        const state = await practiceOf('double-clicker', id);
        expect([repeated.body.isCorrect, repeated.body.answered, state.answered]).toEqual([false, 1, 1]);
    });

    it.each([
        ['a question that is not in the session', { questionKey: 'no-such-key', answerIndex: 0 }],
        ['no body', undefined],
    ])('refuses %s', async (_name, payload) => {
        await seedAnswer('meddler', SAMPLING_QUESTION);
        const id = await startedId('meddler', { mode: 'practice', replace: true });

        const { status } = await postJson(server.app, `/api/practice/${id}/answers?player_id=meddler`, payload);
        expect(status).toBe(400);
    });

    it.each(['length', 'map', 4, 1.5])('refuses the answer index %s', async answerIndex => {
        const player = `odd-index-${answerIndex}`;
        await seedAnswer(player, SAMPLING_QUESTION);
        const id = await startedId(player, { mode: 'practice' });
        const { question } = await practiceOf(player, id);

        const { status } = await postJson(server.app, `/api/practice/${id}/answers?player_id=${player}`, { questionKey: question.key, answerIndex });
        expect(status).toBe(400);
    });

    it('is not found by another player', async () => {
        await seedAnswer('owner', SAMPLING_QUESTION);
        const id = await startedId('owner', { mode: 'practice' });

        const response = await server.app.inject({ method: 'GET', url: `/api/practice/${id}?player_id=stranger` });
        expect(response.statusCode).toBe(404);
    });

    it('changes no score, tier, topic pass or quiz attempt', async () => {
        await seedThree('score-keeper');
        const trackUrl = '/api/track?track=ai-assisted-developer&player_id=score-keeper';
        const before = await getJson(server.app, trackUrl);
        const id = await startedId('score-keeper', { mode: 'practice', size: 1 });
        await answerNext(server.app, 'score-keeper', id, true);

        const after = await getJson(server.app, trackUrl);
        expect(after).toEqual(before);
    });
});

const seedLearned = player => seedAnswer(player, SAMPLING_QUESTION, { isCorrect: true, answeredAt: '2026-06-01T00:00:00.000Z' });

describe('a review session', () => {
    it('holds only the claims that are due', async () => {
        await seedLearned('due-one');
        await seedAnswer('due-one', CONFIDENCE_QUESTION, { isCorrect: true, answeredAt: '2026-06-10T00:00:00.000Z' });

        const { body } = await start('due-one', { mode: 'review', size: 'all' });
        expect(body.total).toBe(1);
    });

    it('asks one question for a claim that was answered twice', async () => {
        await seedLearned('one-claim');
        await seedAgain('one-claim', SAMPLING_QUESTION, { answeredAt: '2026-06-02T00:00:00.000Z' });

        const { body } = await start('one-claim', { mode: 'review', size: 'all' });
        expect(body.total).toBe(1);
    });

    it('keeps 10 minutes for a wrong answer, and does not grow', async () => {
        await seedLearned('forgetter');
        const id = await startedId('forgetter', { mode: 'review' });
        await answerNext(server.app, 'forgetter', id, false);

        const { total, results } = await practiceOf('forgetter', id);
        expect([total, results.claimsKept, results.claimsMissed, results.due, results.nextReviewAt]).toEqual([1, 0, 1, 0, '2026-06-10T12:10:00.000Z']);
    });

    it('moves a claim to its next interval after a right answer', async () => {
        await seedLearned('keeper');
        const id = await startedId('keeper', { mode: 'review' });
        await answerNext(server.app, 'keeper', id, true);

        const { results } = await practiceOf('keeper', id);
        expect([results.correct, results.claimsKept, results.wrong, results.nextReviewAt]).toEqual([1, 1, [], '2026-06-13T12:00:00.000Z']);
    });

    it('marks a corrected mistake retained', async () => {
        await seedAnswer('retainer', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await seedAgain('retainer', SAMPLING_QUESTION, { isCorrect: true, source: 'practice', answeredAt: '2026-06-02T00:00:00.000Z' });
        const id = await startedId('retainer', { mode: 'review' });
        await answerNext(server.app, 'retainer', id, true);

        const { totals } = await mistakesOf('retainer');
        expect(totals).toEqual({ all: 1, unresolved: 0, corrected: 0, retained: 1 });
    });

    it('keeps a claim of two quizzes in the review of both', async () => {
        const shared = { claimId: 'software_testing-02', questionerType: 'software-testing', topic: 'Test Design', answeredAt: '2026-06-01T00:00:00.000Z' };
        await seedAnswer('two-quizzes', 'first-key', shared);
        await seedAnswer('two-quizzes', 'second-key', { ...shared, questionerType: 'system-design', answeredAt: '2026-06-02T00:00:00.000Z' });

        const { body } = await start('two-quizzes', { mode: 'review', scope: { type: 'software-testing' } });
        expect(body.total).toBe(1);
    });

    it('asks nothing about a claim that has no question left, and keeps its history', async () => {
        await seedAnswer('retired', 'no-such-key', { claimId: 'llm_fundamentals-none', isCorrect: true, answeredAt: '2026-06-01T00:00:00.000Z' });

        const { status } = await start('retired', { mode: 'review' });
        const events = await historyOfApp().eventsFor('retired');
        expect([status, events.length]).toEqual([404, 1]);
    });

    it('keeps the date of a claim whose question was reworded', async () => {
        await seedAnswer('reworded', 'an-old-wording', { claimId: 'llm_fundamentals-08', isCorrect: true, answeredAt: '2026-06-01T00:00:00.000Z' });

        const { body } = await start('reworded', { mode: 'review' });
        expect(body.total).toBe(1);
    });

    it('uses the length that the player chose', async () => {
        await seedWrong('short-on-time', [SAMPLING_QUESTION, FABRICATION_QUESTION, CONFIDENCE_QUESTION]);
        await learnerOfApp().changeSettings('short-on-time', { sessionLength: 2 });

        const { body } = await start('short-on-time', { mode: 'review' });
        expect(body.total).toBe(2);
    });
});

describe('a mixed review', () => {
    it('moves no review date', async () => {
        await seedAnswer('mixer', SAMPLING_QUESTION, { isCorrect: true, answeredAt: '2026-06-10T00:00:00.000Z' });
        const id = await startedId('mixer', { mode: 'mixed' });
        await answerNext(server.app, 'mixer', id, true);

        const { results } = await practiceOf('mixer', id);
        expect(results.nextReviewAt).toBe('2026-06-11T00:00:00.000Z');
    });
});

const seedPaid = player => seedAnswer(player, 'an-old-wording', { questionerType: 'prompting', claimId: 'prompting-07' });
const listAndPractice = async (app, player) => {
    const { mistakes, practicable } = await getJson(app, `/api/mistakes?player_id=${player}`);
    const { status } = await postJson(app, `/api/practice?player_id=${player}`, { mode: 'practice' });
    return [mistakes.length, practicable, status];
};

describe('a mistake in a paid branch', () => {
    it('can be practiced while billing is off', async () => {
        await seedPaid('free-player');

        const outcome = await listAndPractice(server.app, 'free-player');
        expect(outcome).toEqual([1, 1, 200]);
    });

    it('stays in the list and out of the practice while the branch is locked', async () => {
        vi.stubEnv('STRIPE_SECRET_KEY', 'sk_test_local');
        vi.stubEnv('STRIPE_PRICE_ID', 'price_local');
        vi.stubEnv('STRIPE_WEBHOOK_SECRET', 'whsec_local');
        const { fastify } = await readyApp();
        await seedPaid('not-paid');

        const outcome = await listAndPractice(fastify, 'not-paid');
        expect(outcome).toEqual([1, 0, 404]);
    });
});
