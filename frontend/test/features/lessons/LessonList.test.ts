import { describe, it, expect, afterEach, vi } from 'vitest';
import LessonList from '../../../src/features/lessons/LessonList.vue';
import { HOST } from '../../support/api';
import { mockFetchByPath, mockFetchJson, mockFetchRejected } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';

afterEach(() => {
  vi.unstubAllGlobals();
  // QUIZ-629. jsdom has no scrollIntoView, so the scroll test adds one.
  delete (Element.prototype as Partial<Element>).scrollIntoView;
  globalThis.location.hash = '';
  localStorage.clear();
});

const LISTING = {
  lessons: [
    { id: 'tool-selection', title: 'How an agent chooses a tool', questionCount: 1, opening: 'Have you ever opened a drawer?', minutes: 4, group: null },
    { id: 'other', title: 'Another lesson', questionCount: 3, opening: 'It starts here.', minutes: 5, group: null },
  ],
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

    expect(wrapper.find('.lesson-list-title').attributes('href')).toBe('?lesson=tool-selection&step=6');
  });

  it('opens a completed lesson on its first step', async () => {
    localStorage.setItem('quiz.lessonStep.tool-selection', '6');
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }] });

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-list-title').attributes('href')).toBe('?lesson=tool-selection');
  });

  it('links each title to its lesson', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-list-title').attributes('href')).toBe('?lesson=tool-selection');
  });

  it('writes the question count in the singular and the plural', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-list-count').map(count => count.text())).toEqual(['Backs 1 quiz question', 'Backs 3 quiz questions']);
  });

  it('draws each lesson as one card', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-card .rounded-lg').map(card => card.find('.lesson-list-title').text()))
      .toEqual(['How an agent chooses a tool', 'Another lesson']);
  });

  // QUIZ-679. Muted, and still said in words by the status line.
  it('mutes a completed card and leaves the others as they are', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }, { ...LISTING.lessons[1], status: null }] });

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-card > div').map(card => card.classes().includes('lesson-card--completed'))).toEqual([true, false]);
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

    expect(wrapper.findAll('.lesson-group').map(group => [group.find('.lesson-group-title').text(), group.findAll('.lesson-list-title').map(title => title.text())]))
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

    expect(scrollIntoView.mock.contexts.map(heading => (heading as Element).textContent)).toEqual(['Personas & tone']);
  });

  // QUIZ-658. In words on the card, and on no other card.
  it('says Completed on a completed lesson and nothing on the others', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }, { ...LISTING.lessons[1], status: null }] });

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-card').map(card => card.find('.lesson-status').exists())).toEqual([true, false]);
    expect(wrapper.find('.lesson-status').text()).toBe('✓ Completed');
  });

  // QUIZ-660.
  it('says Started on a lesson opened and not finished', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'started' }] });

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-status').text()).toBe('Started');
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

    expect(wrapper.find('h1').text()).toBe('Agents & Tool Use lessons');
  });

  // QUIZ-705.
  it('names the branch in the tab', async () => {
    mockFetchByPath({ '/api/track': { branches: [{ id: 'agentic-coding', label: 'Agents & Tool Use' }] } }, LISTING);

    await mountList();

    expect(document.title).toBe('Agents & Tool Use lessons · Developer Quizzes');
  });

  it('leads with one Continue button to the first lesson not completed, and counts the completed', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }, { ...LISTING.lessons[1], status: null }] });

    const wrapper = await mountList();

    expect(wrapper.findAll('.app-button--primary').map(button => [button.text(), button.attributes('href')]))
      .toEqual([['Continue: Another lesson →', '?lesson=other']]);
    expect(wrapper.find('.lesson-list-completed').text()).toBe('1 of 2 completed');
  });

  it('says Start on the button when the learner has read no lesson', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-list-continue').text()).toBe('Start: How an agent chooses a tool →');
  });

  it('shows no Continue button when every lesson is completed', async () => {
    mockFetchJson({ ...LISTING, lessons: LISTING.lessons.map(lesson => ({ ...lesson, status: 'completed' })) });

    const wrapper = await mountList();

    expect(wrapper.findAll('.lesson-list-continue')).toHaveLength(0);
  });

  it('links back to the track', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-back').attributes('href')).toBe('?track=ai-assisted-developer');
  });

  // QUIZ-677. Above the first group, not under the last card.
  it('puts the link back to the track first on the page', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.lesson-list').element.firstElementChild?.textContent?.trim()).toBe('Back to the track');
  });

  it('says what to do when the request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountList();

    expect(wrapper.find('.error-banner span').text()).toBe('The lessons did not load. Check your connection, then try again.');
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
