import { describe, it, expect, afterEach, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import LessonList from '../../../src/features/lessons/LessonList.vue';
import { HOST } from '../../support/api';
import { mockFetchByPath, mockFetchJson, mockFetchRejected } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';
import { hrefAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { ungroupedLessons, unstartedLesson, unknownAreaListing } from '../../fixtures/api.json';

afterEach(() => {
  vi.unstubAllGlobals();
  // QUIZ-629. jsdom has no scrollIntoView, so the scroll test adds one.
  delete (Element.prototype as Partial<Element>).scrollIntoView;
  globalThis.location.hash = '';
  localStorage.clear();
});

const LISTING = {
  lessons: ungroupedLessons,
  branchId: 'agentic-coding',
  trackId: 'ai-assisted-developer',
};

const mountList = () => mountAndFlush(LessonList, { hostAddress: HOST, area: 'agentic_coding' });

describe('LessonList', () => {
  // QUIZ-675. LessonPage stores the step under this key as the learner moves.
  it('opens a started lesson on the step where this browser left it', async () => {
    localStorage.setItem('quiz.lessonStep.tool-selection', '6');
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'started' }] });

    const wrapper = await mountList();

    expect(hrefAt(wrapper, '.lesson-list-title')).toBe('?lesson=tool-selection&step=6');
  });

  it('opens a completed lesson on its first step', async () => {
    localStorage.setItem('quiz.lessonStep.tool-selection', '6');
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }] });

    const wrapper = await mountList();

    expect(hrefAt(wrapper, '.lesson-list-title')).toBe('?lesson=tool-selection');
  });

  it('links each title to its lesson', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(hrefAt(wrapper, '.lesson-list-title')).toBe('?lesson=tool-selection');
  });

  it('centers the list in the column of a lesson page', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    const classes = wrapper.find('.lesson-list').classes();
    expect(classes).toEqual(expect.arrayContaining(['max-w-3xl', 'mx-auto']));
  });

  it('draws no group heading for an area with no groups', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-group-title')).toHaveLength(0);
  });

  it('draws each group heading above its own cards', async () => {
    mockFetchJson({ ...LISTING, lessons: [
      { ...LISTING.lessons[0], group: 'Chain of Thought' },
      { ...LISTING.lessons[1], group: 'Personas & Tone' },
    ] });

    const wrapper = await mountList();

    const groups = wrapper.findAll('.lesson-group').map(group => {
      const titles = group.findAll('.lesson-row-title').map(title => title.text());
      return [group.find('.lesson-group-title').text(), titles];
    });
    expect(groups)
      .toEqual([['Chain of thought', ['How an agent chooses a tool']], ['Personas & tone', ['Another lesson']]]);
  });

  it('scrolls to the group the address names after the hash', async () => {
    mockFetchJson({ ...LISTING, lessons: [
      { ...LISTING.lessons[0], group: 'Chain of Thought' },
      { ...LISTING.lessons[1], group: 'Personas & Tone' },
    ] });
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    globalThis.location.hash = '#Personas%20%26%20Tone';

    await mountList();

    const scrolledTo = scrollIntoView.mock.contexts.map(heading => (heading as Element).textContent);
    expect(scrolledTo).toEqual(['Personas & tone']);
  });

  // QUIZ-658. In words on the card, and on no other card.
  it('says Done on a completed lesson and Next on the first one not completed', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }, { ...LISTING.lessons[1], ...unstartedLesson }] });

    const wrapper = await mountList();

    expect(textsAt(wrapper, '.lesson-status')).toEqual(['✓ Done', 'Next']);
  });

  // QUIZ-660.
  it('says Started on a lesson opened and not finished', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'started' }] });

    const wrapper = await mountList();

    expect(textAt(wrapper, '.lesson-status')).toBe('Started');
  });

  it('names the player when it asks for the list', async () => {
    localStorage.setItem('quiz.playerId', 'reader-guid');
    mockFetchJson(LISTING);

    await mountList();

    expect(vi.mocked(fetch).mock.calls[0][0]).toBe(`${HOST}/api/lessons?area=agentic_coding&player_id=reader-guid`);
  });

  // QUIZ-678.
  it('names the branch in the heading', async () => {
    mockFetchByPath({ '/api/track': { branches: [{ id: 'agentic-coding', label: 'Agents & Tool Use' }] } }, LISTING);

    const wrapper = await mountList();

    expect(textAt(wrapper, 'h1')).toBe('Agents & Tool Use lessons');
  });

  // QUIZ-705.
  it('names the branch in the tab', async () => {
    mockFetchByPath({ '/api/track': { branches: [{ id: 'agentic-coding', label: 'Agents & Tool Use' }] } }, LISTING);

    await mountList();

    expect(document.title).toBe('Agents & Tool Use lessons · Developer Quizzes');
  });

  it('leads with one Continue button to the first lesson not completed, and counts the completed', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }, { ...LISTING.lessons[1], ...unstartedLesson }] });

    const wrapper = await mountList();

    const primaryButtons = wrapper.findAll('.app-button--primary').map(button => {
      const label = button.text();
      return [label, button.attributes('href')];
    });
    expect(primaryButtons)
      .toEqual([['Continue: Another lesson →', '?lesson=other']]);
    expect(textAt(wrapper, '.lesson-list-completed')).toBe('Lessons 1 of 2');
  });

  it('says Start on the button when the learner has read no lesson', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(textAt(wrapper, '.lesson-list-continue')).toBe('Start: How an agent chooses a tool →');
  });

  it('shows no Continue button when every lesson is completed', async () => {
    const completed = LISTING.lessons.map(lesson => ({ ...lesson, status: 'completed' }));
    mockFetchJson({ ...LISTING, lessons: completed });

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-list-continue')).toHaveLength(0);
  });

  it('links back to the track', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(hrefAt(wrapper, '.lesson-back')).toBe('?track=ai-assisted-developer');
  });

  // QUIZ-677. Above the first group, not under the last card.
  it('puts the link back to the track first on the page', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    const list = wrapper.find('.lesson-list').element;
    expect(list.firstElementChild?.textContent?.trim()).toBe('Back to the track');
  });

  it('says what to do when the request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountList();

    expect(textAt(wrapper, '.error-banner span')).toBe('The lessons did not load. Check your connection, then try again.');
  });

  it('says there are no lessons and links back to the start', async () => {
    mockFetchJson(unknownAreaListing);

    const wrapper = await mountList();

    expect(wrapper.text()).toContain('No lessons yet');
    expect(hrefAt(wrapper, '.lesson-back')).toBe('/');
  });

  it('offers Try again when the request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountList();

    expect(textAt(wrapper, '.error-dismiss')).toBe('Try again');
  });

  // QUIZ-889. One short row a lesson: status, title and read time.
  it('shows each lesson as one row with its title and its read time', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    const rows = wrapper.findAll('.lesson-row').map(row => {
      const title = row.find('.lesson-row-title').text();
      return [title, row.find('.lesson-list-minutes').text()];
    });
    expect(rows)
      .toEqual([['How an agent chooses a tool', '4 min'], ['Another lesson', '5 min']]);
  });
});

// The start request a click sent, if any.
const startUrl = () => {
  const urls = vi.mocked(fetch).mock.calls.map(call => String(call[0]));
  return urls.find(url => url.includes('/api/?'));
};

/**
QUIZ-889. The branch page is the chapter: its topics, the quiz of each, and a
quiz on the whole branch. The track names the topics and the quiz.
*/
describe('LessonList as a chapter', () => {
  const GROUPED = {
    ...LISTING,
    lessons: [
      { ...LISTING.lessons[0], group: 'Agent Loops & Tools', status: 'completed' },
      { ...LISTING.lessons[1], group: 'Agent Loops & Tools', ...unstartedLesson },
    ],
  };
  const BRANCH = {
    id: 'agentic-coding',
    label: 'Agents & Tool Use',
    questionerType: 'agentic-coding',
    rating: { level: 3, progress: 1500, threshold: 2400 },
    topics: [
      { title: 'Agent Loops & Tools', lessonCount: 2, lessonsCompleted: 1 },
      { title: 'Sandboxing', lessonCount: 0, lessonsCompleted: 0 },
    ],
  };
  const STARTED = { gameInstanceMade: true, sessionId: 'sitting-9' };
  const mountChapter = (start: Record<string, unknown> = STARTED) => {
    mockFetchByPath({ '/api/track': { branches: [BRANCH] }, '/api/?': start }, GROUPED);
    return mountList();
  };

  it('shows the lesson count and the quiz percentage in the header', async () => {
    const wrapper = await mountChapter();

    expect(textAt(wrapper, '.lesson-list-completed')).toBe('Lessons 1 of 2 · Quiz 62%');
  });

  it('draws one section a topic, in the order the track gives', async () => {
    const wrapper = await mountChapter();

    expect(textsAt(wrapper, '.lesson-group-title')).toEqual(['Agent loops & tools', 'Sandboxing']);
  });

  it('says lessons are coming soon in a topic that has none', async () => {
    const wrapper = await mountChapter();

    const soonShown = wrapper.findAll('.lesson-group').map(group => {
      const soon = group.find('.lesson-group-soon');
      return soon.exists();
    });
    expect(soonShown).toEqual([false, true]);
    expect(textAt(wrapper, '.lesson-group-soon')).toBe('Lessons coming soon');
  });

  it('says in words how many lessons of a topic are completed', async () => {
    const wrapper = await mountChapter();

    expect(textAt(wrapper, '.lesson-group-dots .sr-only')).toBe('1 of 2 lessons completed');
  });

  it('offers a quiz on each topic', async () => {
    const wrapper = await mountChapter();

    expect(textsAt(wrapper, '.lesson-group-quiz')).toEqual(['Quiz this topic', 'Quiz this topic']);
  });

  it('names the topic in each quiz button for a screen reader', async () => {
    const wrapper = await mountChapter();

    const quizLabels = wrapper.findAll('.lesson-group-quiz').map(button => button.attributes('aria-label'));
    expect(quizLabels)
      .toEqual(['Quiz this topic: Agent loops & tools', 'Quiz this topic: Sandboxing']);
  });

  it('starts a sitting narrowed to the topic, and hands it up', async () => {
    const wrapper = await mountChapter();

    await wrapper.findAll('.lesson-group-quiz')[1]!.trigger('click');
    await flushPromises();

    expect(startUrl()).toMatch(/\?questioner_type=agentic-coding&player_id=[^&]+&tags=Sandboxing$/);
    expect(wrapper.emitted('gameCreated')).toEqual([['sitting-9', 'agentic-coding', undefined, 'Sandboxing']]);
  });

  it('starts a sitting on the whole branch with no topic', async () => {
    const wrapper = await mountChapter();

    await wrapper.find('.lesson-list-branch-quiz').trigger('click');
    await flushPromises();

    expect(startUrl()).toMatch(/\?questioner_type=agentic-coding&player_id=[^&]+$/);
  });

  it('says why a sitting did not start, and stays on the page', async () => {
    const wrapper = await mountChapter({ bankExhausted: true });

    await wrapper.find('.lesson-list-branch-quiz').trigger('click');
    await flushPromises();

    expect(textAt(wrapper, '.error-banner span')).toBe('You have answered every question in this quiz. Try another one.');
    expect(wrapper.emitted('gameCreated')).toBeUndefined();
  });

  // QUIZ-890. A passed topic says so in words, and its quiz stays open.
  it('says Quiz passed on a passed topic and offers its quiz again', async () => {
    mockFetchByPath({ '/api/track': { branches: [{ ...BRANCH, topics: [{ ...BRANCH.topics[0], passed: true }, BRANCH.topics[1]] }] } }, GROUPED);

    const wrapper = await mountList();

    const topics = wrapper.findAll('.lesson-group').map(group => {
      const passed = group.find('.lesson-group-passed').exists();
      return [passed, group.find('.lesson-group-quiz').text()];
    });
    expect(topics)
      .toEqual([[true, 'Quiz again'], [false, 'Quiz this topic']]);
  });

  it('shows exactly one primary button', async () => {
    const wrapper = await mountChapter();

    expect(wrapper.findAll('.app-button--primary')).toHaveLength(1);
  });

  it('keeps its topic sections and quizzes when the branch has no lessons', async () => {
    mockFetchByPath({ '/api/track': { branches: [BRANCH] } }, { ...LISTING, lessons: [] });

    const wrapper = await mountList();

    const empty = wrapper.find('.lesson-list-empty');
    expect(empty.exists()).toBe(false);
    expect(wrapper.findAll('.lesson-group-soon')).toHaveLength(2);
    expect(textAt(wrapper, '.lesson-list-completed')).toBe('Lessons coming soon · Quiz 62%');
  });

  // A bank with no categories yet (Fundamentals) has no topics to draw.
  it('offers the whole-branch quiz on a branch with no topics and no lessons', async () => {
    mockFetchByPath({ '/api/track': { branches: [{ ...BRANCH, topics: [] }] } }, { ...LISTING, lessons: [] });

    const wrapper = await mountList();

    const branchQuiz = wrapper.find('.lesson-list-branch-quiz');
    expect(branchQuiz.exists()).toBe(true);
    const empty = wrapper.find('.lesson-list-empty');
    expect(empty.exists()).toBe(false);
  });
});
