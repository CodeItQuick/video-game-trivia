import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { UNREACHABLE } from './support/database.js';
import { answerNext, historyOfApp, learnerOfApp, lessonProgressOfApp, postJson, seedAnswer, seedReviews, seedWrong, CONFIDENCE_QUESTION, FABRICATION_QUESTION, NOW, SAMPLING_QUESTION } from './support/learning.js';
import { signedTokenFor, trustLocalTenant } from './support/signed-token.js';
import { completeLessons, getJson, sitDrafted } from './support/sittings.js';
import absentValues from '../src/absent.json';

const { absent } = absentValues;

/**
E86, the retention page, the reports and the reset, through the routes. The
order of the recommendations is tested in `domain/tests/recommendation.test.ts`.
*/
const server = {};

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
    vi.useFakeTimers({ toFake: ['Date'], now: NOW });
});

afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
});

const learningOf = (player, query = '') => getJson(server.app, `/api/learning?track=ai-assisted-developer&player_id=${player}${query}`);
const retentionOf = (player, query = '') => getJson(server.app, `/api/retention?player_id=${player}${query}`);
const choose = (player, payload) => postJson(server.app, `/api/learning-settings?player_id=${player}`, payload);
const kindsOf = learning => learning.activities.map(activity => activity.kind);

const openStep = (player, lessonId, step) =>
    postJson(server.app, `/api/lessons/${lessonId}/progress?player_id=${player}`, { completed: false, step });

const firstLessonsOf = async player => {
    const { lessons } = await getJson(server.app, `/api/lessons?area=llm_fundamentals&player_id=${player}`);
    return lessons;
};

describe('GET /api/learning', () => {
    it('gives a new player a first lesson, and says that they are new', async () => {
        const learning = await learningOf('newcomer');

        expect([learning.isNew, learning.role, learning.continueWith.kind, learning.continueWith.branch]).toEqual([true, 'AI-Assisted Developer', 'lesson', 'How LLMs Work']);
    });

    it('does not call a player new whose quiz is older than the history', async () => {
        await sitDrafted(server.app, 'old-hand', [], 5);
        await historyOfApp().forget('old-hand');

        const { isNew } = await learningOf('old-hand');
        expect(isNew).toBe(false);
    });

    it('counts the open mistakes and the due reviews', async () => {
        await seedAnswer('counter', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await seedAnswer('counter', CONFIDENCE_QUESTION, { answeredAt: '2026-06-10T11:55:00.000Z' });

        const { openMistakes, reviews } = await learningOf('counter');
        expect([openMistakes, reviews]).toEqual([2, { due: 1, overdue: 1, nextReviewAt: '2026-06-10T12:05:00.000Z', reviewedToday: 0, minutes: 1 }]);
    });

    it('puts the review before the practice and the lesson', async () => {
        await seedAnswer('orderly', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });

        const learning = await learningOf('orderly');
        expect(kindsOf(learning)).toEqual(['review', 'practice', 'lesson', 'mixed']);
    });

    it('offers an unfinished practice session first', async () => {
        await seedAnswer('half-done', SAMPLING_QUESTION);
        await seedAnswer('half-done', CONFIDENCE_QUESTION);
        const { body } = await postJson(server.app, '/api/practice?player_id=half-done', { mode: 'practice' });
        await answerNext(server.app, 'half-done', body.id, true);

        const { activities } = await learningOf('half-done');
        expect([activities[0].sessionId, activities[0].reason]).toEqual([body.id, '1 question left of 2.']);
    });

    it('offers an unfinished mixed review', async () => {
        await seedAnswer('mixer', SAMPLING_QUESTION, { isCorrect: true });
        const { body } = await postJson(server.app, '/api/practice?player_id=mixer', { mode: 'mixed' });

        const { activities } = await learningOf('mixer');
        expect([activities[0].sessionId, activities[0].title]).toEqual([body.id, 'Finish your mixed review']);
    });

    it('sends the accuracy of the quizzes only', async () => {
        await seedAnswer('accurate', SAMPLING_QUESTION, { isCorrect: true });
        await seedAnswer('accurate', CONFIDENCE_QUESTION, { source: 'practice' });

        const { accuracy } = await learningOf('accurate');
        expect(accuracy['llm-fundamentals']).toEqual({ answered: 1, correct: 1, topics: { 'Sampling & Reproducibility': { answered: 1, correct: 1 } } });
    });

    it('answers 404 for a track that does not exist', async () => {
        const response = await server.app.inject({ method: 'GET', url: '/api/learning?track=no-such-track&player_id=lost' });
        expect(response.statusCode).toBe(404);
    });

    it('answers 503 when the history cannot be read', async () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);
        const { fastify } = await readyApp();

        const response = await fastify.inject({ method: 'GET', url: '/api/learning?track=ai-assisted-developer&player_id=anyone' });
        expect(response.statusCode).toBe(503);
    });
});

describe('the lesson to continue', () => {
    it('is the lesson visited last, at its step', async () => {
        const [first, second] = await firstLessonsOf('reader');
        await openStep('reader', first.id, 2);
        vi.setSystemTime(Date.parse('2026-06-10T12:01:00.000Z'));
        await openStep('reader', second.id, 3);

        const { continueWith } = await learningOf('reader');
        expect([continueWith.lessonId, continueWith.step, continueWith.reason]).toEqual([second.id, 3, 'You stopped at step 3.']);
    });

    it('is not a lesson that is complete, also when it is read again', async () => {
        const [first, second] = await firstLessonsOf('rereader');
        await completeLessons(server.app, 'rereader', [first.id]);
        await openStep('rereader', first.id, 2);

        const { continueWith } = await learningOf('rereader');
        expect([continueWith.lessonId, continueWith.step]).toEqual([second.id, 1]);
    });

    it('belongs to its role', async () => {
        const [first] = await firstLessonsOf('two-roles');
        await openStep('two-roles', first.id, 2);

        const other = await getJson(server.app, '/api/learning?track=forward-deployment-engineer&player_id=two-roles');
        expect(other.continueWith.lessonId).not.toBe(first.id);
    });

    it('is on the lesson list with its step', async () => {
        const [first] = await firstLessonsOf('lister');
        await openStep('lister', first.id, 4);

        const [listed, unopened] = await firstLessonsOf('lister');
        expect([listed.step, unopened.step]).toEqual([4, absent]);
    });

    it('is sent with its step by the lesson itself, until it is complete', async () => {
        const [first] = await firstLessonsOf('returner');
        const stepOf = async () => {
            const lesson = await getJson(server.app, `/api/lessons/${first.id}?player_id=returner`);
            return lesson.step;
        };
        await openStep('returner', first.id, 4);
        const started = await stepOf();
        await completeLessons(server.app, 'returner', [first.id]);
        const completed = await stepOf();

        expect([started, completed]).toEqual([4, absent]);
    });

    // QUIZ-1419. The lesson had ten pages before it was one to play. Now it has five.
    describe('when it is now a lesson to play', () => {
        const PLAYED = 'what-temperature-changes';
        const stepsOf = async player => {
            const lesson = await getJson(server.app, `/api/lessons/${PLAYED}?player_id=${player}`);
            const lessons = await firstLessonsOf(player);
            const listed = lessons.find(({ id }) => id === PLAYED);
            const { continueWith } = await learningOf(player);
            return [lesson.step, listed.step, continueWith.lessonId, continueWith.step];
        };

        it.each([3, 5, 9])('opens at the bet for a player who left the old one at page %i', async page => {
            const player = `old-page-${page}`;
            await lessonProgressOfApp().markStarted(player, PLAYED, page);

            const steps = await stepsOf(player);

            expect(steps).toEqual([1, 1, 'what-temperature-changes', 1]);
        });

        it('opens at the screen where the player left it', async () => {
            await openStep('new-page', PLAYED, 3);

            const steps = await stepsOf('new-page');

            expect(steps).toEqual([3, 3, 'what-temperature-changes', 3]);
        });
    });

    it.each([0, 1.5, '3', 101])('ignores the step %s', async step => {
        const player = `odd-step-${step}`;
        const [first] = await firstLessonsOf(player);
        await openStep(player, first.id, step);

        const [listed] = await firstLessonsOf(player);
        expect(listed.step).toBe(1);
    });
});

describe('POST /api/learning-settings', () => {
    it('keeps the choices of a player', async () => {
        await choose('chooser', { dailyTarget: 5, sessionLength: 20, reviewsOff: true, path: 'personal' });

        const { settings } = await learningOf('chooser');
        expect(settings).toEqual({ dailyTarget: 5, sessionLength: 20, reviewsOff: true, path: 'personal' });
    });

    it.each([
        ['a target of zero', { dailyTarget: 0 }],
        ['a length that is not offered', { sessionLength: 7 }],
        ['a setting that does not exist', { theme: 'dark' }],
        ['a name from the object prototype', { constructor: true }],
        ['an activity that is not text', { dismiss: 7 }],
    ])('refuses %s', async (_name, payload) => {
        const { status } = await choose('mistaken', payload);
        expect(status).toBe(400);
    });

    it('offers no review once the target of the day is met, and keeps the due count', async () => {
        await seedAnswer('done-today', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await seedAnswer('done-today', CONFIDENCE_QUESTION, { isCorrect: true, source: 'review', answeredAt: '2026-06-10T09:00:00.000Z' });
        await choose('done-today', { dailyTarget: 1 });

        const learning = await learningOf('done-today');
        expect([kindsOf(learning).includes('review'), learning.reviews.due, learning.reviews.reviewedToday]).toEqual([false, 1, 1]);
    });

    it('offers no review when the player turned them off, and keeps the due count', async () => {
        await seedAnswer('no-reviews', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await choose('no-reviews', { reviewsOff: true });

        const learning = await learningOf('no-reviews');
        expect([kindsOf(learning).includes('review'), learning.reviews.due]).toEqual([false, 1]);
    });

    it('offers no unfinished review either when the player turned them off', async () => {
        await seedAnswer('left-it', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await postJson(server.app, '/api/practice?player_id=left-it', { mode: 'review' });
        await choose('left-it', { reviewsOff: true });

        const learning = await learningOf('left-it');
        expect(kindsOf(learning)).toEqual(['practice', 'lesson', 'mixed']);
    });

    it('does not name a dismissed lesson as the one to continue', async () => {
        const [lesson] = await firstLessonsOf('no-lesson');
        await openStep('no-lesson', lesson.id, 2);
        await choose('no-lesson', { dismiss: `lesson:${lesson.id}` });

        const { continueWith } = await learningOf('no-lesson');
        expect(continueWith).toBeNull();
    });

    it('counts today where the player is', async () => {
        // 9 June, 23:00 in New York, which is 10 June in UTC.
        await seedAnswer('new-yorker', SAMPLING_QUESTION, { source: 'review', answeredAt: '2026-06-10T03:00:00.000Z' });

        const [utc, local] = await Promise.all([learningOf('new-yorker'), learningOf('new-yorker', '&tz=America/New_York')]);
        expect([utc.reviews.reviewedToday, local.reviews.reviewedToday]).toEqual([1, 0]);
    });

    it('hides a dismissed activity until the next local day', async () => {
        await seedAnswer('not-now', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await choose('not-now', { dismiss: 'review', tz: 'America/New_York' });
        const today = await learningOf('not-now', '&tz=America/New_York');
        vi.setSystemTime(Date.parse('2026-06-11T04:00:00.000Z'));
        const tomorrow = await learningOf('not-now', '&tz=America/New_York');

        expect([kindsOf(today).includes('review'), today.dismissed, today.reviews.due, kindsOf(tomorrow).includes('review')]).toEqual([false, 1, 1, true]);
    });

    it('shows the dismissed activities again when asked', async () => {
        await seedAnswer('second-thought', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await choose('second-thought', { dismiss: 'review' });
        await choose('second-thought', { showDismissed: true });

        const learning = await learningOf('second-thought');
        expect([kindsOf(learning)[0], learning.dismissed]).toEqual(['review', 0]);
    });

    it('sends the topics of the personal path, the weak one first', async () => {
        await seedWrong('own-path', [CONFIDENCE_QUESTION], 10);
        await choose('own-path', { path: 'personal' });

        const { path } = await learningOf('own-path');
        expect([path[0].topic, path[0].state, path[1].state]).toEqual(['Confidence & Calibration', 'weak', 'next']);
    });
});

describe('GET /api/retention', () => {
    it('counts a first answer as no review', async () => {
        await seedAnswer('first-timer', SAMPLING_QUESTION, { source: 'review', answeredAt: '2026-06-09T00:00:00.000Z' });

        const { windows, inReview } = await retentionOf('first-timer');
        expect([windows[0], inReview]).toEqual([{ days: 7, answered: 0, correct: 0 }, 1]);
    });

    it('counts the delayed reviews in each window', async () => {
        await seedAnswer('steady', SAMPLING_QUESTION, { isCorrect: true, answeredAt: '2026-05-01T00:00:00.000Z' });
        await seedAnswer('steady', SAMPLING_QUESTION, { sessionId: 'review-1', source: 'review', isCorrect: true, answeredAt: '2026-05-20T00:00:00.000Z' });
        await seedAnswer('steady', SAMPLING_QUESTION, { sessionId: 'review-2', source: 'review', answeredAt: '2026-06-08T00:00:00.000Z' });

        const { windows } = await retentionOf('steady');
        expect(windows).toEqual([{ days: 7, answered: 1, correct: 0 }, { days: 30, answered: 2, correct: 1 }, { days: 90, answered: 2, correct: 1 }]);
    });

    it('names the claims that were missed three times', async () => {
        await seedReviews('struggler', [false, false, false]);

        const { difficult, recalled } = await retentionOf('struggler');
        expect([difficult.length, difficult[0].misses, difficult[0].topic, recalled]).toEqual([1, 3, 'Sampling & Reproducibility', 0]);
        expect(difficult[0].claim).not.toBe('');
    });

    it('counts the due reviews of the next seven local days', async () => {
        await seedAnswer('planner', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await seedAnswer('planner', FABRICATION_QUESTION, { isCorrect: true, answeredAt: '2026-06-10T00:00:00.000Z' });

        const { upcoming } = await retentionOf('planner');
        expect(upcoming.map(day => [day.day, day.count])).toEqual([
            ['2026-06-10', 1], ['2026-06-11', 1], ['2026-06-12', 0], ['2026-06-13', 0], ['2026-06-14', 0], ['2026-06-15', 0], ['2026-06-16', 0],
        ]);
    });

    it('says how many are due, when the next one is, and which review is not finished', async () => {
        await seedAnswer('returner', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await seedAnswer('returner', FABRICATION_QUESTION, { isCorrect: true, answeredAt: '2026-06-10T00:00:00.000Z' });
        const { body } = await postJson(server.app, '/api/practice?player_id=returner', { mode: 'review' });

        const { due, nextReviewAt, unfinished } = await retentionOf('returner');
        expect([due, nextReviewAt, unfinished]).toEqual([1, '2026-06-11T00:00:00.000Z', { id: body.id, mode: 'review', left: 1, total: 1 }]);
    });

    it('limits every number to one topic', async () => {
        await seedAnswer('focused', SAMPLING_QUESTION);
        await seedAnswer('focused', CONFIDENCE_QUESTION);

        const { inReview } = await retentionOf('focused', '&type=llm-fundamentals&topic=Confidence%20%26%20Calibration');
        expect(inReview).toBe(1);
    });

    it('lists the reviews, newest first', async () => {
        await seedReviews('historian', [false, true]);

        const { history } = await retentionOf('historian');
        expect(history).toEqual([
            { id: 'review-1', answered: 1, correct: 1, at: '2025-06-09T00:00:00.000Z' },
            { id: 'review-0', answered: 1, correct: 0, at: '2025-06-01T00:00:00.000Z' },
        ]);
    });

    it('leaves a review that is not finished out of the list', async () => {
        await seedAnswer('halfway', SAMPLING_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        await seedAnswer('halfway', CONFIDENCE_QUESTION, { answeredAt: '2026-06-01T00:00:00.000Z' });
        const { body } = await postJson(server.app, '/api/practice?player_id=halfway', { mode: 'review' });
        await answerNext(server.app, 'halfway', body.id, true);

        const { history, unfinished } = await retentionOf('halfway');
        expect([history, unfinished.left]).toEqual([[], 1]);
    });
});

const report = (player, payload) => postJson(server.app, `/api/question-reports?player_id=${player}`, payload);
const REPORT = { questionerType: 'llm-fundamentals', questionKey: SAMPLING_QUESTION, reason: 'question-wording', comment: ' The setup is long. ' };
const reportsOf = async player => {
    const reports = await learnerOfApp().reports();
    return reports.filter(kept => kept.playerId === player);
};

describe('POST /api/question-reports', () => {
    it('keeps the question, the topic, the reason and the comment', async () => {
        const { body } = await report('careful-reader', REPORT);

        const [kept] = await reportsOf('careful-reader');
        expect([body, kept.questionText, kept.topic, kept.reason, kept.comment]).toEqual([{ received: true }, 'Why can that happen?', 'Sampling & Reproducibility', 'question-wording', 'The setup is long.']);
    });

    it.each([
        'clear', 'question-wording', 'answer-wording', 'missing-information', 'several-correct', 'none-correct',
        'wrong-answer', 'explanation-unclear', 'outdated', 'too-easy', 'other'
    ])('takes the category %s', async reason => {
        const { status } = await report(`category-${reason}`, { ...REPORT, reason });
        expect(status).toBe(200);
    });

    it('refuses a reason that is not on the list', async () => {
        const { status } = await report('odd-reason', { ...REPORT, reason: 'boring' });
        expect(status).toBe(400);
    });

    it('refuses a question that the player never saw and no bank holds', async () => {
        const { status } = await report('inventor', { ...REPORT, questionKey: 'no-such-key' });
        expect(status).toBe(404);
    });
});

const CONFIRMED = { confirm: true };
const reset = (app, player, payload, headers) => postJson(app, `/api/progress/reset?player_id=${player}`, payload, headers);

describe('POST /api/progress/reset', () => {
    it('takes the track back to the start, and keeps the choices', async () => {
        vi.spyOn(Math, 'random').mockReturnValue(0);
        const trackUrl = '/api/track?track=ai-assisted-developer&player_id=starter-again';
        const before = await getJson(server.app, trackUrl);
        await sitDrafted(server.app, 'starter-again', [], 5);
        const [first] = await firstLessonsOf('starter-again');
        await completeLessons(server.app, 'starter-again', [first.id]);
        await choose('starter-again', { dailyTarget: 5 });

        const { body } = await reset(server.app, 'starter-again', CONFIRMED);

        const after = await getJson(server.app, trackUrl);
        const events = await historyOfApp().eventsFor('starter-again');
        const { settings } = await learningOf('starter-again');
        expect([body, after, events, settings.dailyTarget]).toEqual([{ reset: true }, before, [], 5]);
    });

    it('does nothing without the confirmation', async () => {
        await seedAnswer('hesitant', SAMPLING_QUESTION);

        const { status } = await reset(server.app, 'hesitant', {});
        const events = await historyOfApp().eventsFor('hesitant');
        expect([status, events.length]).toEqual([400, 1]);
    });

    it('leaves another player alone', async () => {
        await seedAnswer('bystander', SAMPLING_QUESTION);

        await reset(server.app, 'someone-else', CONFIRMED);
        const events = await historyOfApp().eventsFor('bystander');
        expect(events).toHaveLength(1);
    });

    it('resets the account of the token and not the browser id beside it', async () => {
        trustLocalTenant();
        const { fastify } = await readyApp();
        const token = await signedTokenFor('auth0|resetter');
        await seedAnswer('auth0|resetter', SAMPLING_QUESTION);
        await seedAnswer('shared-browser', SAMPLING_QUESTION);

        await reset(fastify, 'shared-browser', CONFIRMED, { authorization: `Bearer ${token}` });

        const [account, browser] = await Promise.all([historyOfApp().eventsFor('auth0|resetter'), historyOfApp().eventsFor('shared-browser')]);
        expect([account.length, browser.length]).toEqual([0, 1]);
    });

    it('says that it failed when a part cannot be deleted', async () => {
        vi.stubEnv('DATABASE_URL', UNREACHABLE);
        const { fastify } = await readyApp();

        const { status } = await reset(fastify, 'unlucky', CONFIRMED);
        expect(status).toBe(503);
    });
});
