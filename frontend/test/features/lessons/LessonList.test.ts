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
    { id: 'tool-selection', title: 'How an agent chooses a tool', questionCount: 1 },
    { id: 'other', title: 'Another lesson', questionCount: 3 },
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

  // The space inside the count span did not render, so the title ran into the count.
  it('sets the question count apart from the title with a margin', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-list-count').classes()).toContain('ml-2');
  });

  it('centers the list in the column of a lesson page', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-list').classes()).toEqual(expect.arrayContaining(['max-w-3xl', 'mx-auto']));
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
