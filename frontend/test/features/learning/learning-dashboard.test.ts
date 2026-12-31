import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import LearningDashboard from '../../../src/features/learning/LearningDashboard.vue';
import type { Activity, LearningResponse } from '../../../src/features/learning/learning-types';
import { HOST } from '../../support/api';
import { bodiesTo, stubApi, stubLocation, type StubbedReply } from '../../support/learning-api';
import { classesAt, hrefAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { mountAndFlush } from '../../support/mounting';
import absentValues from '../../../src/absent.json';

const { absent } = absentValues;

/**
QUIZ-1187 to QUIZ-1193. The server chooses the order. This page shows it.
*/
afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

const LESSON: Activity = { id: 'lesson:tokens', kind: 'lesson', title: 'How text becomes tokens', reason: 'You stopped at step 3.', minutes: 4, branch: 'How LLMs Work', topic: 'Tokens & Training', lessonId: 'tokens', step: 3 };
const REVIEW: Activity = { id: 'review', kind: 'review', title: 'Review 4 claims', reason: 'They are due.', minutes: 4, count: 4 };
const TOPIC_QUIZ: Activity = { id: 'topic-quiz:prompting:Personas', kind: 'topic-quiz', title: 'Topic quiz: Personas', reason: 'You read every lesson.', minutes: 10, branch: 'Prompting', branchId: 'prompting', questionerType: 'prompting', topic: 'Personas' };
const STUDY: Activity = { ...TOPIC_QUIZ, id: 'study:prompting:Personas', kind: 'study', title: 'Study Personas' };
const SESSION: Activity = { id: 'session:review-1', kind: 'session', title: 'Finish your review', reason: '3 questions left of 5.', minutes: 3, sessionId: 'review-1' };

const LEARNING: LearningResponse = {
  isNew: false,
  role: 'AI-Assisted Developer',
  activities: [LESSON],
  dismissed: 0,
  continueWith: LESSON,
  reviews: { due: 0, overdue: 0, nextReviewAt: absent, reviewedToday: 0, minutes: 0 },
  openMistakes: 0,
  settings: { dailyTarget: absent, sessionLength: 10, reviewsOff: false, path: 'recommended' },
  strengths: [],
  path: [],
  accuracy: {},
};

// The lesson that the panel above names. QUIZ-1396.
const NAMED_LESSON = 'tokens';

type Routes = Record<string, StubbedReply | StubbedReply[]>;

const mountWith = (fields: Partial<LearningResponse>, routes: Routes) => {
  stubApi({ 'GET /api/learning': { body: { ...LEARNING, ...fields } }, 'POST /api/learning-settings': { body: { saved: true } }, ...routes });
  return mountAndFlush(LearningDashboard, { hostAddress: HOST, trackId: 'ai-assisted-developer', starting: false, namedLessonId: NAMED_LESSON });
};

const mountDashboard = (fields: Partial<LearningResponse> = {}) => mountWith(fields, {});

describe('LearningDashboard', () => {
  it('shows one activity, with its place, its reason and its time', async () => {
    const wrapper = await mountDashboard({ activities: [LESSON, REVIEW] });

    const titles = textsAt(wrapper, '.learning-next__title');
    const place = textAt(wrapper, '.learning-next__place');
    const reason = textAt(wrapper, '.learning-next__reason');
    expect(titles).toEqual(['How text becomes tokens']);
    expect(place).toBe('Tokens & training, How LLMs Work');
    expect(reason).toBe('You stopped at step 3. About 4 minutes.');
  });

  it.each([
    ['a lesson at its step', LESSON, '?lesson=tokens&step=3&track=ai-assisted-developer'],
    ['an unfinished session', SESSION, '?practice=review-1&track=ai-assisted-developer'],
    ['the lessons of a weak topic', STUDY, '?lessons=prompting&track=ai-assisted-developer#Personas'],
  ])('links to %s', async (_name, activity, expected) => {
    const wrapper = await mountDashboard({ activities: [activity] });

    const href = hrefAt(wrapper, '.learning-next__go');
    expect(href).toBe(expected);
  });

  it('starts a review of the suggested length', async () => {
    const assign = stubLocation();
    const wrapper = await mountWith({ activities: [REVIEW] }, { 'POST /api/practice': { body: { id: 'review-2' } } });
    await wrapper.get('.learning-next__go').trigger('click');
    await flushPromises();

    const bodies = bodiesTo('/api/practice');
    expect(bodies).toEqual([{ mode: 'review', size: 4 }]);
    expect(assign).toHaveBeenCalledWith('?practice=review-2&track=ai-assisted-developer');
  });

  it('asks the track to start a quiz', async () => {
    const wrapper = await mountDashboard({ activities: [TOPIC_QUIZ] });
    await wrapper.get('.learning-next__go').trigger('click');

    const started = wrapper.emitted('startQuiz');
    expect(started).toEqual([['prompting', 'Personas']]);
  });

  it('keeps the lesson to continue beside another activity', async () => {
    const wrapper = await mountDashboard({ activities: [REVIEW, LESSON] });

    const text = textAt(wrapper, '.learning-continue');
    const href = hrefAt(wrapper, '.learning-continue a');
    expect(text).toBe('Continue: How text becomes tokens · Tokens & training, How LLMs Work · 4 minutes left');
    expect(href).toBe('?lesson=tokens&step=3&track=ai-assisted-developer');
  });

  it('does not show the same lesson twice', async () => {
    const wrapper = await mountDashboard();

    const lines = wrapper.findAll('.learning-continue');
    expect(lines).toHaveLength(0);
  });

  it('leaves out a lesson that the panel above already offers', async () => {
    const wrapper = await mountDashboard({ activities: [REVIEW], continueWith: { ...LESSON, step: 1 } });

    const lines = wrapper.findAll('.learning-continue');
    expect(lines).toHaveLength(0);
  });

  it('links each number to its activity', async () => {
    const reviews = { due: 12, overdue: 3, nextReviewAt: absent, reviewedToday: 2, minutes: 12 };
    const wrapper = await mountDashboard({ openMistakes: 5, reviews, settings: { ...LEARNING.settings, dailyTarget: 10 } });

    const numbers = textsAt(wrapper, '.learning-numbers a');
    const mistakesHref = hrefAt(wrapper, '.learning-numbers__mistakes a');
    const reviewsHref = hrefAt(wrapper, '.learning-numbers__reviews a');
    expect(numbers).toEqual(['5 open mistakes', '12 reviews due, 3 overdue by a day or more', 'Today: 2 of 10 reviews']);
    expect([mistakesHref, reviewsHref]).toEqual(['?mistakes=&status=open&from=ai-assisted-developer', '?reviews&track=ai-assisted-developer']);
  });

  it('says when the next review is, when none is due', async () => {
    const wrapper = await mountDashboard({ reviews: { ...LEARNING.reviews, nextReviewAt: '2026-06-11T12:00:00.000Z' } });

    const next = textAt(wrapper, '.learning-numbers__next');
    expect(next).toContain('Next review: 11 Jun 2026');
  });

  it('tells a new player where to start, with no numbers', async () => {
    const wrapper = await mountDashboard({ isNew: true });

    const heading = textAt(wrapper, '#learning-heading');
    const numbers = wrapper.findAll('.learning-numbers');
    expect(heading).toBe('Start here');
    expect(numbers).toHaveLength(0);
  });

  // QUIZ-1396. The panel above has the one filled button, and names one lesson.
  it('draws nothing for a new player when the panel names the same lesson', async () => {
    const wrapper = await mountDashboard({ isNew: true, activities: [{ ...LESSON, step: 1 }] });

    const sections = wrapper.findAll('.learning');
    expect(sections).toHaveLength(0);
  });

  it.each([
    ['a new player with another lesson', { isNew: true, activities: [{ ...LESSON, lessonId: 'sampling', step: 1 }] }],
    ['a player who is past its first step', { isNew: true, activities: [LESSON] }],
    ['a returning player with the same lesson', { activities: [{ ...LESSON, step: 1 }] }],
    ['a player with an open mistake', { openMistakes: 1, activities: [REVIEW] }],
  ])('shows the activity as a secondary button to %s', async (_name, fields) => {
    const wrapper = await mountDashboard(fields);

    const classes = classesAt(wrapper, '.learning-next__go');
    const filled = wrapper.findAll('.app-button--primary');
    expect(classes).toContain('app-button--secondary');
    expect(filled).toHaveLength(0);
  });

  it('says that it did not load, and that the branches still work', async () => {
    const wrapper = await mountWith({}, { 'GET /api/learning': { status: 503 } });

    const error = textAt(wrapper, '[role="alert"] span');
    expect(error).toBe('Your next step did not load. The subjects below still work.');
  });
});

// QUIZ-1190.
describe('LearningDashboard suggestions', () => {
  it('shows the next activity in the order, and then the first again', async () => {
    const wrapper = await mountDashboard({ activities: [LESSON, REVIEW] });
    await wrapper.get('.learning-next__another').trigger('click');
    const second = textAt(wrapper, '.learning-next__title');
    await wrapper.get('.learning-next__another').trigger('click');
    const third = textAt(wrapper, '.learning-next__title');

    expect([second, third]).toEqual(['Review 4 claims', 'How text becomes tokens']);
  });

  it('puts an activity aside for today, and reads the page again', async () => {
    const wrapper = await mountWith({}, { 'GET /api/learning': [{ body: { ...LEARNING, activities: [LESSON, REVIEW] } }, { body: { ...LEARNING, activities: [REVIEW], dismissed: 1 } }] });
    await wrapper.get('.learning-next__dismiss').trigger('click');
    await flushPromises();

    const dismissed = bodiesTo('/api/learning-settings').map(body => body.dismiss);
    const title = textAt(wrapper, '.learning-next__title');
    expect([dismissed, title]).toEqual([['lesson:tokens'], 'Review 4 claims']);
  });

  it('offers to show the suggestions again when none is left', async () => {
    const wrapper = await mountDashboard({ activities: [], dismissed: 2 });
    await wrapper.get('.learning-next__restore').trigger('click');
    await flushPromises();

    const restored = bodiesTo('/api/learning-settings').map(body => body.showDismissed);
    expect(restored).toEqual([true]);
  });

  it('says that a choice was not saved, and saves the same one again', async () => {
    const wrapper = await mountWith({}, { 'POST /api/learning-settings': { status: 503 } });
    await wrapper.get('.learning-next__dismiss').trigger('click');
    await flushPromises();

    const error = textAt(wrapper, '.learning-error');
    await wrapper.get('.error-dismiss').trigger('click');
    await flushPromises();

    const dismissed = bodiesTo('/api/learning-settings').map(body => body.dismiss);
    expect(error).toBe('Your choice was not saved.');
    expect(dismissed).toEqual(['lesson:tokens', 'lesson:tokens']);
  });
});

// QUIZ-1185, QUIZ-1191.
describe('LearningDashboard settings', () => {
  it.each([
    ['#daily-target', '15', { dailyTarget: 15 }],
    ['#daily-target', '', { dailyTarget: absent }],
    ['#session-length', '20', { sessionLength: 20 }],
    ['#study-path', 'personal', { path: 'personal' }],
  ])('saves %s as %s', async (selector, value, expected) => {
    const wrapper = await mountDashboard();
    await wrapper.get(selector).setValue(value);
    await flushPromises();

    const [body] = bodiesTo('/api/learning-settings');
    expect(body).toMatchObject(expected);
  });

  it('turns the review suggestions off', async () => {
    const wrapper = await mountDashboard();
    await wrapper.get('#reviews-off').setValue(true);
    await flushPromises();

    const [body] = bodiesTo('/api/learning-settings');
    expect(body).toMatchObject({ reviewsOff: true });
  });

  it('refuses a target of zero, and sends nothing', async () => {
    const wrapper = await mountDashboard();
    await wrapper.get('#daily-target').setValue('0');
    await flushPromises();

    const error = textAt(wrapper, '#daily-target-error');
    const bodies = bodiesTo('/api/learning-settings');
    expect(error).toBe('Give a whole number from 1 to 200.');
    expect(bodies).toEqual([]);
  });

  it('says why each topic is in its place on the personal path', async () => {
    const path = [
      { branch: 'Prompting', branchId: 'prompting', topic: 'Personas', state: 'weak' as const, reason: 'Needs work: 4 of your last 10 answers were right.', lessonsCompleted: 2, lessonCount: 3 },
      { branch: 'Agents', branchId: 'agentic-coding', topic: 'Loops', state: 'later' as const, reason: 'Comes after Prompting.', lessonsCompleted: 0, lessonCount: 3 },
    ];
    const wrapper = await mountDashboard({ path, settings: { ...LEARNING.settings, path: 'personal' } });

    const reasons = textsAt(wrapper, '.learning-path__reason');
    const links = textsAt(wrapper, '.learning-path a');
    expect(reasons).toEqual(['Needs work: 4 of your last 10 answers were right.', 'Comes after Prompting.']);
    expect(links).toEqual(['Personas']);
  });
});

const resetWith = async (isConfirmed: boolean, status = 200) => {
  vi.stubGlobal('confirm', vi.fn(() => isConfirmed));
  localStorage.setItem('quiz.lessonStep.tokens', '3');
  localStorage.setItem('quiz.playerId', 'player-1');
  const wrapper = await mountWith({}, { 'POST /api/progress/reset': { status, body: { reset: true } } });
  await wrapper.get('#reset-progress').trigger('click');
  await flushPromises();
  return wrapper;
};

// QUIZ-1193.
describe('LearningDashboard reset', () => {
  it('resets after a yes, and forgets the steps of this browser', async () => {
    const wrapper = await resetWith(true);

    const bodies = bodiesTo('/api/progress/reset');
    const resets = wrapper.emitted('reset');
    const kept = Object.keys(localStorage);
    expect(bodies).toEqual([{ confirm: true }]);
    expect(resets).toHaveLength(1);
    expect(kept).toEqual(['quiz.playerId']);
  });

  it('does nothing after a no', async () => {
    await resetWith(false);

    const bodies = bodiesTo('/api/progress/reset');
    expect(bodies).toEqual([]);
  });

  it('says that a part can be left, and keeps the steps', async () => {
    const wrapper = await resetWith(true, 503);

    const error = textAt(wrapper, '.study-settings p[role="alert"]');
    const step = localStorage.getItem('quiz.lessonStep.tokens');
    expect(error).toBe('The reset did not finish. Some of your progress can be left. Try again.');
    expect(step).toBe('3');
  });
});
