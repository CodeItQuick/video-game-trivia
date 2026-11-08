import { describe, it, expect, afterEach, vi } from 'vitest';
import LessonList from '../../../src/features/lessons/LessonList.vue';
import { HOST } from '../../support/api';
import { mockFetchJson, mockFetchRejected } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';

afterEach(() => {
  vi.unstubAllGlobals();
});

const LISTING = {
  lessons: [
    { id: 'tool-selection', title: 'How an agent chooses a tool', questionCount: 1, opening: 'Have you ever opened a drawer?', minutes: 4 },
    { id: 'other', title: 'Another lesson', questionCount: 3, opening: 'It starts here.', minutes: 5 },
  ],
  branchId: 'agentic-coding',
  trackId: 'ai-assisted-developer',
};

const mountList = () => mountAndFlush(LessonList, { hostAddress: HOST, area: 'agentic_coding' });

describe('LessonList', () => {
  it('links each title to its lesson', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-list-title').attributes('href')).toBe('?lesson=tool-selection');
  });

  it('writes the question count in the singular and the plural', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-list-count').map(count => count.text())).toEqual(['1 question', '3 questions']);
  });

  it('draws each lesson as one card', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-card .rounded-lg').map(card => card.find('.lesson-list-title').text()))
      .toEqual(['How an agent chooses a tool', 'Another lesson']);
  });

  it('stacks the cards in one column and shows two from the sm width', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('ul').classes()).toEqual(expect.arrayContaining(['grid-cols-1', 'sm:grid-cols-2']));
  });

  it('centers the list in the column of a lesson page', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-list').classes()).toEqual(expect.arrayContaining(['max-w-3xl', 'mx-auto']));
  });

  it('shows the opening sentence and the read time on each card', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-card').map(card => [card.find('.lesson-list-opening').text(), card.find('.lesson-list-minutes').text()]))
      .toEqual([['Have you ever opened a drawer?', '4 min read'], ['It starts here.', '5 min read']]);
  });

  it('links back to the track', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-back').attributes('href')).toBe('?track=ai-assisted-developer');
  });

  it('says there are no lessons and links back to the start', async () => {
    mockFetchJson({ lessons: [], branchId: null, trackId: null });

    const wrapper = await mountList();

    expect(wrapper.text()).toContain('No lessons yet');
    expect(wrapper.find('.lesson-back').attributes('href')).toBe('/');
  });

  it('offers Try again when the request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountList();

    expect(wrapper.find('.error-dismiss').text()).toBe('Try again');
  });
});
