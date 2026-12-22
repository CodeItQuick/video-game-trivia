import { afterEach, describe, expect, it, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import ReviewsPage from '../../../src/features/learning/ReviewsPage.vue';
import { HOST } from '../../support/api';
import { bodiesTo, queriesTo, stubApi, stubLocation } from '../../support/learning-api';
import { FILTERS, UNFINISHED } from '../../support/learning-data';
import { hrefAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { mountAndFlush } from '../../support/mounting';
import absentValues from '../../../src/absent.json';

const { absent } = absentValues;

/**
QUIZ-1181 and QUIZ-1184.
*/
afterEach(() => vi.unstubAllGlobals());

const RETENTION = {
  enough: 10,
  due: 0,
  nextReviewAt: absent,
  unfinished: absent,
  windows: [{ days: 7, answered: 9, correct: 9 }, { days: 30, answered: 10, correct: 7 }, { days: 90, answered: 40, correct: 30 }],
  topics: [{ questionerType: 'prompting', branch: 'Prompting', topic: 'Chain of Thought', answered: 12, correct: 6 }],
  inReview: 21,
  recalled: 4,
  difficult: [{ claim: 'A sample differs.', misses: 3, branch: 'Prompting', topic: 'Chain of Thought' }],
  upcoming: [{ day: '2026-06-10', count: 2 }, { day: '2026-06-11', count: 1 }],
  history: [{ id: 'review-1', answered: 4, correct: 3, at: '2026-06-09T12:00:00.000Z' }],
  filters: FILTERS,
};
const mountWith = (fields: object, routes: Parameters<typeof stubApi>[0]) => {
  stubApi({ 'GET /api/retention': { body: { ...RETENTION, ...fields } }, ...routes });
  return mountAndFlush(ReviewsPage, { hostAddress: HOST, track: 'ai-assisted-developer' });
};

const mountPage = (fields = {}) => mountWith(fields, {});

describe('ReviewsPage', () => {
  it('gives a share only from ten reviews on', async () => {
    const wrapper = await mountPage();

    const windows = textsAt(wrapper, '.reviews-number').slice(0, 3);
    expect(windows).toEqual(['Last 7 daysNot enough reviews yet (9 of 10)', 'Last 30 days70% (7 of 10)', 'Last 90 days75% (30 of 40)']);
  });

  it('shows the claims in review, the ones recalled and the difficult ones', async () => {
    const wrapper = await mountPage();

    const claims = textsAt(wrapper, '.reviews-number').slice(3);
    expect(claims).toEqual(['Claims in review21', 'Right five reviews in a row4', 'Missed three times or more1']);
  });

  it('shows each topic, the days ahead and the reviews done', async () => {
    const wrapper = await mountPage();

    const topics = textsAt(wrapper, '.reviews-topics li');
    const days = textsAt(wrapper, '.reviews-upcoming li');
    const history = textAt(wrapper, '.reviews-history li');
    expect(topics).toEqual(['Chain of thought, Prompting50% (6 of 12)']);
    expect(days).toEqual(['Today2 reviews', 'Thu 11 Jun1 review']);
    expect(history).toContain('75% (3 of 4) right');
  });

  it('starts a review of the chosen length and subject', async () => {
    const assign = stubLocation('?reviews');
    const wrapper = await mountWith({ due: 12 }, { 'POST /api/practice': { body: { id: 'review-1' } } });
    await wrapper.get('.subject-filter__branch').setValue('prompting');
    await flushPromises();
    await wrapper.get('input[value="5"]').setValue();
    await wrapper.get('.practice-start__go').trigger('click');
    await flushPromises();

    const bodies = bodiesTo('/api/practice');
    const lastType = queriesTo('/api/retention').pop()?.type;
    expect(lastType).toBe('prompting');
    expect(bodies).toEqual([{ mode: 'review', size: 5, scope: { type: 'prompting' } }]);
    expect(assign).toHaveBeenCalledWith('?practice=review-1&track=ai-assisted-developer');
  });

  it('says when the next review is, when none is due', async () => {
    const wrapper = await mountPage({ nextReviewAt: '2026-06-11T12:00:00.000Z' });

    const next = textAt(wrapper, '.reviews-next');
    expect(next).toContain('The next review is on 11 Jun 2026');
  });

  it('offers to continue an unfinished review', async () => {
    const wrapper = await mountPage({ unfinished: { ...UNFINISHED, id: 'review-old', mode: 'review' } });

    const href = hrefAt(wrapper, '.reviews-unfinished a');
    expect(href).toBe('?practice=review-old&track=ai-assisted-developer');
  });

  it('says what a review is to a player who answered nothing', async () => {
    const wrapper = await mountPage({ filters: { roles: [], branches: [], topics: [] } });

    const empty = textAt(wrapper, '.reviews-empty');
    const numbers = wrapper.findAll('.reviews-number');
    expect(empty).toContain('There is nothing to review yet.');
    expect(numbers).toHaveLength(0);
  });

  it('says that the page did not load', async () => {
    const wrapper = await mountWith({}, { 'GET /api/retention': { status: 0 } });

    const error = textAt(wrapper, '[role="alert"] span');
    expect(error).toBe('Your reviews did not load. Check your connection, then try again.');
  });
});
