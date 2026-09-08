import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import { mountLobby } from '../../support/lobby';
import { mockFetchJson } from '../../support/fetch-stubs';

/**
 * QUIZ-078. A player picks up to two topics on the card and is asked only
 * about those. Picking nothing behaves exactly as it did before.
 *
 * The picker and the start button call different endpoints, so these specs
 * answer by URL rather than with one payload for every call.
 */
const TOPICS = [
  { tag: 'caching', questions: 8 },
  { tag: 'sharding', questions: 6 },
  { tag: 'queues', questions: 5 },
  { tag: 'indexes', questions: 4 },
];

const mockByUrl = (start: Record<string, unknown>) => {
  const fetchMock = vi.fn((url: string) =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(url.includes('/api/tags') ? { tags: TOPICS, maxTags: 2 } : start),
    }),
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};

// QUIZ-159. Only a bank grouped into categories offers a picker, and Software
// Testing is the one converted so far.
const PICKABLE = 'software-testing';

const openTopics = async (wrapper: ReturnType<typeof mountLobby>, quizId = PICKABLE) => {
  await wrapper.find(`#topics-toggle-${quizId}`).trigger('click');
  await flushPromises();
};

beforeEach(() => {
  localStorage.clear();
  mockByUrl({ gameInstanceMade: true, sessionId: 'session-1' });
});

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe('drafting the topics of a sitting', () => {
  it('lists the quiz topics once the picker is opened', async () => {
    const wrapper = mountLobby();

    await openTopics(wrapper);

    expect(wrapper.find('#topic-software-testing-caching').text()).toContain('caching');
  });

  it('asks for nothing until the picker is opened', () => {
    mountLobby();

    expect(vi.mocked(fetch)).not.toHaveBeenCalled();
  });

  it('sends the picked topics when the sitting starts', async () => {
    const wrapper = mountLobby();
    await openTopics(wrapper);

    await wrapper.find('#topic-software-testing-caching').trigger('click');
    await wrapper.find('#start-software-testing').trigger('click');
    await flushPromises();

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('tags=caching'));
  });

  it('sends no topics at all when none are picked', async () => {
    const wrapper = mountLobby();

    await wrapper.find('#start-software-testing').trigger('click');
    await flushPromises();

    expect(vi.mocked(fetch)).not.toHaveBeenCalledWith(expect.stringContaining('tags='));
  });

  // QUIZ-161 cut the limit from three to two, so the third chip is the one
  // that must refuse rather than silently dropping one of the two.
  it('refuses a third topic rather than dropping one of the two', async () => {
    const wrapper = mountLobby();
    await openTopics(wrapper);

    for (const tag of ['caching', 'sharding']) {
      await wrapper.find(`#topic-software-testing-${tag}`).trigger('click');
    }

    expect(wrapper.find('#topic-software-testing-queues').attributes('disabled')).toBeDefined();
  });

  it('lets a picked topic be unpicked', async () => {
    const wrapper = mountLobby();
    await openTopics(wrapper);

    await wrapper.find('#topic-software-testing-caching').trigger('click');
    await wrapper.find('#topic-software-testing-caching').trigger('click');
    await wrapper.find('#start-software-testing').trigger('click');
    await flushPromises();

    expect(vi.mocked(fetch)).not.toHaveBeenCalledWith(expect.stringContaining('tags='));
  });

  /**
   * QUIZ-158. The server reports what this player can still be asked, so a
   * topic that cannot fill a sitting is refused here rather than after the
   * player commits to it.
   */
  it('offers a topic that cannot fill a sitting as unpickable', async () => {
    vi.stubGlobal('fetch', vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ tags: TOPICS, maxTags: 2, questionsNeeded: 6 }),
      }),
    ));
    const wrapper = mountLobby();
    await openTopics(wrapper);

    expect(wrapper.find('#topic-software-testing-caching').attributes('disabled')).toBeUndefined();
    expect(wrapper.find('#topic-software-testing-queues').attributes('disabled')).toBeDefined();
    expect(wrapper.find('#topic-software-testing-queues').text()).toContain('a sitting asks 6');
  });

  /**
   * QUIZ-159. An unconverted bank carries about thirty descriptive tags, most of
   * them on one question, which is a list to read rather than a choice. It
   * offers no picker at all until its categories land.
   */
  it('offers no picker on a bank with no categories yet', async () => {
    const wrapper = mountLobby();

    expect(wrapper.find('#topics-toggle-dsa').exists()).toBe(false);
    expect(wrapper.find(`#topics-toggle-${PICKABLE}`).exists()).toBe(true);
  });

  it('asks the player to pick again when the topics cannot fill a sitting', async () => {
    mockByUrl({ gameInstanceMade: false, tooFewQuestions: true, bankExhausted: false });
    const wrapper = mountLobby();

    await wrapper.find('#start-software-testing').trigger('click');
    await flushPromises();

    expect(wrapper.text()).toContain('Pick another one');
  });
});
