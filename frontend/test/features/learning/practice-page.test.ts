import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import PracticePage from '../../../src/features/learning/PracticePage.vue';
import { HOST } from '../../support/api';
import { bodiesTo, stubApi, stubLocation } from '../../support/learning-api';
import { review } from '../../support/learning-data';
import { hrefAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { mountAndFlush } from '../../support/mounting';
import absentValues from '../../../src/absent.json';

const { absent } = absentValues;

/**
QUIZ-1173, QUIZ-1180 and QUIZ-1183. One session, one question at a time.
*/
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  document.body.replaceChildren();
});

const SESSION = 'GET /api/practice/s-1';
const ANSWERS = '/api/practice/s-1/answers';
const question = (text: string) => ({ key: `key-${text}`, text, setup: '', answers: ['Answer A', 'Answer B', 'Answer C', 'Answer D'] });
const asking = (text: string, answered: number) => ({ id: 's-1', mode: 'practice', total: 2, answered, question: question(text), results: absent });
const reply = (isCorrect: boolean) => ({ isCorrect, review: review('Q1', isCorrect ? 1 : 0), answered: 1, total: 2, finished: false });
const RESULTS = { answered: 2, correct: 1, corrected: 1, open: 4, claimsKept: 1, claimsMissed: 1, due: 0, nextReviewAt: '2026-06-02T12:00:00.000Z', wrong: [review('Q2')] };
const finished = (mode: string, results = {}) => ({ id: 's-1', mode, total: 2, answered: 2, question: absent, results: { ...RESULTS, ...results } });

const mountPage = (properties = {}) => mountAndFlush(PracticePage, { hostAddress: HOST, sessionId: 's-1', ...properties });
type Page = Awaited<ReturnType<typeof mountPage>>;
const chooseAnswer = async (wrapper: Page, index: number) => {
  await wrapper.findAll('[role="group"] button')[index]!.trigger('click');
  await flushPromises();
};

describe('PracticePage', () => {
  it('shows the place in the session, the question and its answers', async () => {
    stubApi({ [SESSION]: { body: asking('Q2', 1) } });
    const wrapper = await mountPage();

    const position = textAt(wrapper, '.practice-position');
    const answers = textsAt(wrapper, '[role="group"] button');
    expect(position).toBe('Practice · Question 2 of 2');
    expect(answers).toEqual(['Answer A', 'Answer B', 'Answer C', 'Answer D']);
  });

  // QUIZ-1344. The group takes the focus, so its name says the setup and then the question.
  it('moves the focus to a group that the setup and the question name', async () => {
    const session = asking('Q1', 0);
    stubApi({ [SESSION]: { body: { ...session, question: { ...session.question, setup: 'The log says:\n```log\n02:00 stop\n```' } } } });
    const wrapper = mount(PracticePage, { props: { hostAddress: HOST, sessionId: 's-1' }, attachTo: document.body });
    await flushPromises();

    const names = document.activeElement!.getAttribute('aria-labelledby')!.split(' ').map(id => document.querySelector(`#${id}`)!.textContent);
    const inHeading = wrapper.findAll('h2 pre');
    expect(names).toEqual(['The log says:02:00 stop', 'Q1']);
    expect(inHeading).toHaveLength(0);
  });

  it('sends the place of the chosen answer, and the time on the screen', async () => {
    vi.useFakeTimers({ toFake: ['performance'], now: 0 });
    stubApi({ [SESSION]: { body: asking('Q1', 0) }, [`POST ${ANSWERS}`]: { body: reply(true) } });
    const wrapper = await mountPage();
    vi.advanceTimersByTime(1500);
    await chooseAnswer(wrapper, 1);

    const bodies = bodiesTo(ANSWERS);
    expect(bodies).toEqual([{ questionKey: 'key-Q1', answerIndex: 1, activeMs: 1500 }]);
  });

  it.each([[true, 'Right'], [false, 'Wrong']])('says the result %s in a word, with the reason', async (isCorrect, verdict) => {
    stubApi({ [SESSION]: { body: asking('Q1', 0) }, [`POST ${ANSWERS}`]: { body: reply(isCorrect) } });
    const wrapper = await mountPage();
    await chooseAnswer(wrapper, 0);

    const shown = textAt(wrapper, '.practice-verdict');
    const text = textAt(wrapper, '.practice-reply');
    expect(shown).toBe(verdict);
    expect(text).toContain('B, because a sample differs.');
  });

  it('keeps the number of the question while its result is shown', async () => {
    stubApi({ [SESSION]: { body: asking('Q1', 0) }, [`POST ${ANSWERS}`]: { body: reply(true) } });
    const wrapper = await mountPage();
    await chooseAnswer(wrapper, 0);

    const position = textAt(wrapper, '.practice-position');
    expect(position).toBe('Practice · Question 1 of 2');
  });

  it('opens the next question', async () => {
    stubApi({ [SESSION]: [{ body: asking('Q1', 0) }, { body: asking('Q2', 1) }], [`POST ${ANSWERS}`]: { body: reply(true) } });
    const wrapper = await mountPage();
    await chooseAnswer(wrapper, 0);
    await wrapper.get('.practice-next').trigger('click');
    await flushPromises();

    const shown = textAt(wrapper, '.practice-question h2');
    expect(shown).toBe('Q2');
  });

  it('moves the focus to the result, and then to the next question', async () => {
    stubApi({ [SESSION]: [{ body: asking('Q1', 0) }, { body: asking('Q2', 1) }], [`POST ${ANSWERS}`]: { body: reply(true) } });
    const wrapper = mount(PracticePage, { props: { hostAddress: HOST, sessionId: 's-1' }, attachTo: document.body });
    await flushPromises();
    await chooseAnswer(wrapper, 0);
    const afterAnswer = document.activeElement!.textContent;
    await wrapper.get('.practice-next').trigger('click');
    await flushPromises();
    const afterNext = document.activeElement!.textContent;

    expect([afterAnswer, afterNext]).toEqual(['Right', 'Q2']);
  });

  it('says that an answer was not saved, and sends the same one again', async () => {
    stubApi({ [SESSION]: { body: asking('Q1', 0) }, [`POST ${ANSWERS}`]: [{ status: 503 }, { body: reply(false) }] });
    const wrapper = await mountPage();
    await chooseAnswer(wrapper, 2);
    const error = textAt(wrapper, '[role="alert"] span');
    await wrapper.get('[role="alert"] button').trigger('click');
    await flushPromises();

    const sent = bodiesTo(ANSWERS).map(body => body.answerIndex);
    const errors = wrapper.findAll('[role="alert"]');
    expect(error).toBe('Your answer was not saved. Send it again.');
    expect(sent).toEqual([2, 2]);
    expect(errors).toHaveLength(0);
  });

  it('says that the session did not load', async () => {
    stubApi({ [SESSION]: { status: 503 } });
    const wrapper = await mountPage();

    const error = textAt(wrapper, '[role="alert"] span');
    expect(error).toBe('The session did not load. Your answers are saved. Try again.');
  });
});

describe('PracticePage results', () => {
  it('gives a way back to the results when the session did not load', async () => {
    stubApi({ [SESSION]: { status: 503 } });
    const wrapper = await mountPage({ backLabel: 'Back to your results' });
    await wrapper.get('.practice-back').trigger('click');

    const returns = wrapper.emitted('back');
    expect(returns).toHaveLength(1);
  });

  it('offers the track and no second try for a session that does not exist', async () => {
    stubApi({ [SESSION]: { status: 404 } });
    const wrapper = await mountPage({ track: 'forward-deployment-engineer' });

    const retries = wrapper.findAll('.error-dismiss');
    const href = hrefAt(wrapper, '.practice-track');
    expect(retries).toHaveLength(0);
    expect(href).toBe('/?track=forward-deployment-engineer');
  });

  it('starts the next review again after a failed start', async () => {
    const assign = stubLocation();
    stubApi({ [SESSION]: { body: finished('review', { due: 6 }) }, 'POST /api/practice': [{ status: 503 }, { body: { id: 's-2' } }] });
    const wrapper = await mountPage();
    await wrapper.get('.practice-again').trigger('click');
    await flushPromises();
    await wrapper.get('.error-dismiss').trigger('click');
    await flushPromises();

    expect(assign).toHaveBeenCalledWith('?practice=s-2');
  });

  it('says how many mistakes a practice corrected', async () => {
    stubApi({ [SESSION]: { body: finished('practice') } });
    const wrapper = await mountPage();

    const score = textAt(wrapper, '.practice-results__score');
    const facts = textsAt(wrapper, '.practice-results__facts li').slice(0, 2);
    expect(score).toBe('50% (1 of 2) right');
    expect(facts).toEqual(['1 mistake corrected', '4 mistakes still open']);
  });

  it('says what a review kept, and what is still due', async () => {
    stubApi({ [SESSION]: { body: finished('review', { claimsKept: 3, due: 6 }) } });
    const wrapper = await mountPage();

    const facts = textsAt(wrapper, '.practice-results__facts li').slice(0, 3);
    expect(facts).toEqual(['3 claims remembered', '1 claim to practice more', '6 reviews still due']);
  });

  it('lists the wrong answers', async () => {
    stubApi({ [SESSION]: { body: finished('review') } });
    const wrapper = await mountPage();

    const results = textAt(wrapper, '.practice-results');
    expect(results).toContain('Q2');
  });

  it('starts another review while claims are due', async () => {
    const assign = stubLocation();
    stubApi({ [SESSION]: { body: finished('review', { due: 6 }) }, 'POST /api/practice': { body: { id: 'review-2' } } });
    const wrapper = await mountPage({ track: 'ai-assisted-developer' });
    await wrapper.get('.practice-again').trigger('click');
    await flushPromises();

    expect(assign).toHaveBeenCalledWith('?practice=review-2&track=ai-assisted-developer');
  });

  it('returns to the track that it came from', async () => {
    stubApi({ [SESSION]: { body: finished('review') } });
    const wrapper = await mountPage({ track: 'ai-assisted-developer' });

    const href = hrefAt(wrapper, '.practice-track');
    expect(href).toBe('/?track=ai-assisted-developer');
  });

  it('goes back to the results that it covers', async () => {
    stubApi({ [SESSION]: { body: finished('practice') } });
    const wrapper = await mountPage({ backLabel: 'Back to your results' });
    await wrapper.get('.practice-back').trigger('click');

    const backs = wrapper.emitted('back');
    expect(backs).toHaveLength(1);
  });

  it('gives no share when no question can be asked now', async () => {
    stubApi({ [SESSION]: { body: finished('practice', { answered: 0, correct: 0, wrong: [] }) } });
    const wrapper = await mountPage();

    const text = textAt(wrapper, '.practice-results');
    expect(text).toContain('The questions of this session are not available now.');
    expect(text).not.toContain('NaN');
  });
});
