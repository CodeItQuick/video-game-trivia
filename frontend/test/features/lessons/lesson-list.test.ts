import { describe, it, expect, afterEach, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import LessonList from '../../../src/features/lessons/LessonList.vue';
import { HOST } from '../../support/api';
import { mockFetchByPath, mockFetchByPathRefusing, mockFetchJson, mockFetchRejected } from '../../support/fetch-stubs';
import { setAuth0Hook } from '../../../src/auth';
import { expiredAuth } from '../../support/auth';
import { noAuth0Hook } from '../../fixtures/auth.json';
import { mountAndFlush } from '../../support/mounting';
import { hrefAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { ungroupedLessons, unstartedLesson, unknownAreaListing } from '../../fixtures/api.json';
import { attemptAt, summaryOf } from '../../support/quiz-attempts';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  setAuth0Hook(noAuth0Hook);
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

const mountLessonList = () => mountAndFlush(LessonList, { hostAddress: HOST, area: 'agentic_coding' });

describe('LessonList', () => {
  // QUIZ-675. LessonPage stores the step under this key as the learner moves.
  it('opens a started lesson on the step where this browser left it', async () => {
    localStorage.setItem('quiz.lessonStep.tool-selection', '6');
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'started' }] });

    const wrapper = await mountLessonList();

    const href = hrefAt(wrapper, '.lesson-list-title');
    expect(href).toBe('?lesson=tool-selection&step=6&track=ai-assisted-developer');
  });

  // QUIZ-1186.
  it('opens a started lesson on the step that the server keeps, before the one of this browser', async () => {
    localStorage.setItem('quiz.lessonStep.tool-selection', '6');
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'started', step: 4 }] });

    const wrapper = await mountLessonList();

    const href = hrefAt(wrapper, '.lesson-list-title');
    expect(href).toBe('?lesson=tool-selection&step=4&track=ai-assisted-developer');
  });

  it('opens a completed lesson on its first step', async () => {
    localStorage.setItem('quiz.lessonStep.tool-selection', '6');
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }] });

    const wrapper = await mountLessonList();

    const href = hrefAt(wrapper, '.lesson-list-title');
    expect(href).toBe('?lesson=tool-selection&track=ai-assisted-developer');
  });

  it('links each title to its lesson', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountLessonList();

    const href = hrefAt(wrapper, '.lesson-list-title');
    expect(href).toBe('?lesson=tool-selection&track=ai-assisted-developer');
  });

  it('centers the list in the column of a lesson page', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountLessonList();

    const list = wrapper.find('.lesson-list');
    const classes = list.classes();
    const centeringClasses = expect.arrayContaining(['max-w-3xl', 'mx-auto']);
    expect(classes).toEqual(centeringClasses);
  });

  it('draws no group heading for an area with no groups', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountLessonList();

    const groupTitles = wrapper.findAll('.lesson-group-title');
    expect(groupTitles).toHaveLength(0);
  });

  it('draws each group heading above its own cards', async () => {
    mockFetchJson({ ...LISTING, lessons: [
      { ...LISTING.lessons[0], group: 'Chain of Thought' },
      { ...LISTING.lessons[1], group: 'Personas & Tone' },
    ] });

    const wrapper = await mountLessonList();

    const groupSections = wrapper.findAll('.lesson-group');
    const groups = groupSections.map(group => {
      const rowTitles = group.findAll('.lesson-row-title');
      const titles = rowTitles.map(title => {
        const titleText = title.text();
        return titleText;
      });
      const groupTitle = group.find('.lesson-group-title');
      const groupTitleText = groupTitle.text();
      return [groupTitleText, titles];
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

    await mountLessonList();

    const scrolledTo = scrollIntoView.mock.contexts.map(heading => (heading as Element).textContent);
    expect(scrolledTo).toEqual(['Personas & tone']);
  });

  // QUIZ-658. In words on the card, and on no other card.
  it('says Done on a completed lesson and Next on the first one not completed', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }, { ...LISTING.lessons[1], ...unstartedLesson }] });

    const wrapper = await mountLessonList();

    const texts = textsAt(wrapper, '.lesson-status');
    expect(texts).toEqual(['✓ Done', 'Next']);
  });

  // QUIZ-1135. An empty ring on each lesson not completed, named for a screen reader.
  it('shows an empty ring on each lesson not completed', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }, { ...LISTING.lessons[1], ...unstartedLesson }] });

    const wrapper = await mountLessonList();

    const rows = wrapper.findAll('.lesson-row');
    const ringLabels = rows.map(row => {
      const rings = row.findAll('.lesson-status-ring');
      const labels = rings.map(ring => ring.attributes('aria-label'));
      return labels;
    });
    expect(ringLabels).toEqual([[], ['Not completed']]);
  });

  // QUIZ-660.
  it('says Started on a lesson opened and not finished', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'started' }] });

    const wrapper = await mountLessonList();

    const text = textAt(wrapper, '.lesson-status');
    expect(text).toBe('Started');
  });

  it('names the player when it asks for the list', async () => {
    localStorage.setItem('quiz.playerId', 'reader-guid');
    mockFetchJson(LISTING);

    await mountLessonList();

    const requestedUrl = vi.mocked(fetch).mock.calls[0]![0];
    expect(requestedUrl).toBe('http://localhost:3000/api/lessons?area=agentic_coding&player_id=reader-guid');
  });

  // QUIZ-678.
  it('names the branch in the heading', async () => {
    mockFetchByPath({ '/api/track': { branches: [{ id: 'agentic-coding', label: 'Agents & Tool Use' }] } }, LISTING);

    const wrapper = await mountLessonList();

    const text = textAt(wrapper, 'h1');
    expect(text).toBe('Agents & Tool Use lessons');
  });

  // QUIZ-705.
  it('names the branch in the tab', async () => {
    mockFetchByPath({ '/api/track': { branches: [{ id: 'agentic-coding', label: 'Agents & Tool Use' }] } }, LISTING);

    await mountLessonList();

    expect(document.title).toBe('Agents & Tool Use lessons · Developer Quizzes');
  });

  it('leads with one Continue button to the first lesson not completed, and counts the completed', async () => {
    mockFetchJson({ ...LISTING, lessons: [{ ...LISTING.lessons[0], status: 'completed' }, { ...LISTING.lessons[1], ...unstartedLesson }] });

    const wrapper = await mountLessonList();

    const primaryButtonWrappers = wrapper.findAll('.app-button--primary');
    const primaryButtons = primaryButtonWrappers.map(button => {
      const label = button.text();
      const href = button.attributes('href');
      return [label, href];
    });
    expect(primaryButtons)
      .toEqual([['Continue: Another lesson →', '?lesson=other&track=ai-assisted-developer']]);
    const text = textAt(wrapper, '.lesson-list-completed');
    expect(text).toBe('Lessons 1 of 2');
  });

  it('says Start on the button when the learner has read no lesson', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountLessonList();

    const text = textAt(wrapper, '.lesson-list-continue');
    expect(text).toBe('Start: How an agent chooses a tool →');
  });

  it('shows no Continue button when every lesson is completed', async () => {
    const completed = LISTING.lessons.map(lesson => ({ ...lesson, status: 'completed' }));
    mockFetchJson({ ...LISTING, lessons: completed });

    const wrapper = await mountLessonList();

    const continueButtons = wrapper.findAll('.lesson-list-continue');
    expect(continueButtons).toHaveLength(0);
  });

  it('links back to the track', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountLessonList();

    const href = hrefAt(wrapper, '.lesson-back');
    expect(href).toBe('?track=ai-assisted-developer');
  });

  // QUIZ-677. Above the first group, not under the last card.
  it('puts the link back to the track first on the page', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountLessonList();

    const list = wrapper.find('.lesson-list').element;
    const firstText = list.firstElementChild?.textContent?.trim();
    expect(firstText).toBe('Back to the track');
  });

  it('says what to do when the request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountLessonList();

    const text = textAt(wrapper, '.error-banner span');
    expect(text).toBe('The lessons did not load. Check your connection, then try again.');
  });

  it('says there are no lessons and links back to the start', async () => {
    mockFetchJson(unknownAreaListing);

    const wrapper = await mountLessonList();

    const text = wrapper.text();
    expect(text).toContain('No lessons yet');
    const href = hrefAt(wrapper, '.lesson-back');
    expect(href).toBe('/');
  });

  it('offers Try again when the request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountLessonList();

    const text = textAt(wrapper, '.error-dismiss');
    expect(text).toBe('Try again');
  });

  // QUIZ-889. One short row a lesson: status, title and read time.
  it('shows each lesson as one row with its title and its read time', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountLessonList();

    const rowWrappers = wrapper.findAll('.lesson-row');
    const rows = rowWrappers.map(row => {
      const titleLine = row.find('.lesson-row-title');
      const title = titleLine.text();
      const minutesLine = row.find('.lesson-list-minutes');
      const minutes = minutesLine.text();
      return [title, minutes];
    });
    expect(rows)
      .toEqual([['How an agent chooses a tool', '4 min'], ['Another lesson', '5 min']]);
  });

  // QUIZ-1411. The other row opens with ordinary text, which the row does not show.
  it('shows the belief under the title of a lesson with a bet, and no text under another', async () => {
    const [toolLesson, otherLesson] = ungroupedLessons;
    const betLesson = { ...toolLesson, opening: '“Turn the temperature down and it gets smarter.”' };
    mockFetchJson({ ...LISTING, lessons: [betLesson, otherLesson] });

    const wrapper = await mountLessonList();

    const beliefs = textsAt(wrapper, '.lesson-row-belief');
    expect(beliefs).toEqual(['“Turn the temperature down and it gets smarter.”']);
  });
});

// The start request a click sent, if any.
const startUrl = () => {
  const fetchCalls = vi.mocked(fetch).mock.calls;
  const urls = fetchCalls.map(call => {
    const url = String(call[0]);
    return url;
  });
  const startRequestUrl = urls.find(url => {
    const isStartRequest = url.includes('/api/?');
    return isStartRequest;
  });
  return startRequestUrl;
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
    const mounting = mountLessonList();
    return mounting;
  };

  // QUIZ-1122. The lessons and the topic quizzes, counted apart. No "Quiz N%".
  it('shows the lesson count and the topic quizzes taken in the header', async () => {
    const wrapper = await mountChapter();

    const text = textAt(wrapper, '.lesson-list-completed');
    expect(text).toBe('Lessons 1 of 2 · 0 of 2 topic quizzes');
  });

  it('draws one section a topic, in the order the track gives', async () => {
    const wrapper = await mountChapter();

    const texts = textsAt(wrapper, '.lesson-group-title');
    expect(texts).toEqual(['Agent loops & tools', 'Sandboxing']);
  });

  it('says lessons are coming soon in a topic that has none', async () => {
    const wrapper = await mountChapter();

    const groupSections = wrapper.findAll('.lesson-group');
    const soonShown = groupSections.map(group => {
      const soon = group.find('.lesson-group-soon');
      const isSoonShown = soon.exists();
      return isSoonShown;
    });
    expect(soonShown).toEqual([false, true]);
    const text = textAt(wrapper, '.lesson-group-soon');
    expect(text).toBe('Lessons coming soon');
  });

  it('says in words how many lessons of a topic are completed', async () => {
    const wrapper = await mountChapter();

    const text = textAt(wrapper, '.lesson-group-dots .sr-only');
    expect(text).toBe('1 of 2 lessons completed');
  });

  it('offers a quiz on each topic', async () => {
    const wrapper = await mountChapter();

    const texts = textsAt(wrapper, '.lesson-group-quiz');
    expect(texts).toEqual(['Take quiz', 'Take quiz']);
  });

  it('names the topic in each quiz button for a screen reader', async () => {
    const wrapper = await mountChapter();

    const quizButtons = wrapper.findAll('.lesson-group-quiz');
    const quizLabels = quizButtons.map(button => {
      const ariaLabel = button.attributes('aria-label');
      return ariaLabel;
    });
    expect(quizLabels)
      .toEqual(['Take quiz: Agent loops & tools', 'Take quiz: Sandboxing']);
  });

  it('starts a sitting narrowed to the topic, and hands it up', async () => {
    const wrapper = await mountChapter();

    const secondTopicQuiz = wrapper.findAll('.lesson-group-quiz')[1]!;
    await secondTopicQuiz.trigger('click');
    await flushPromises();

    const url = startUrl();
    const gameCreated = wrapper.emitted('gameCreated');
    expect(url).toMatch(/\?questioner_type=agentic-coding&player_id=[^&]+&tags=Sandboxing$/);
    expect(gameCreated).toEqual([['sitting-9', 'agentic-coding', undefined, 'Sandboxing']]);
  });

  it('starts a sitting on the whole branch with no topic', async () => {
    const wrapper = await mountChapter();

    const branchQuiz = wrapper.find('.lesson-list-branch-quiz');
    await branchQuiz.trigger('click');
    await flushPromises();

    const url = startUrl();
    expect(url).toMatch(/\?questioner_type=agentic-coding&player_id=[^&]+$/);
  });

  // QUIZ-1003. The server answers 402 to a request with no token.
  it('tells a subscriber whose login expired to log in again, not to pay', async () => {
    setAuth0Hook(expiredAuth);
    mockFetchByPathRefusing({ '/api/track': { branches: [BRANCH] } }, GROUPED, '/api/?', 402);
    const wrapper = await mountLessonList();

    const branchQuiz = wrapper.find('.lesson-list-branch-quiz');
    await branchQuiz.trigger('click');
    await flushPromises();

    const text = textAt(wrapper, '.error-banner span');
    expect(text).toBe('Your login expired. Log in again to continue.');
  });

  it('says why a sitting did not start, and stays on the page', async () => {
    const wrapper = await mountChapter({ bankExhausted: true });

    const branchQuiz = wrapper.find('.lesson-list-branch-quiz');
    await branchQuiz.trigger('click');
    await flushPromises();

    const text = textAt(wrapper, '.error-banner span');
    const gameCreated = wrapper.emitted('gameCreated');
    expect(text).toBe('You have answered every question in this quiz. Try another one.');
    expect(gameCreated).toBeUndefined();
  });

  // QUIZ-1115. A topic quiz taken at a low score still earns its check, and offers a retake.
  // One button says whether the quiz was taken, and the score shows once, under the title.
  it('offers a retake of a topic quiz taken at 4 of 10, and shows its score once', async () => {
    const takenTopic = { ...BRANCH.topics[0], taken: true, quiz: summaryOf([attemptAt(4)]) };
    mockFetchByPath({ '/api/track': { branches: [{ ...BRANCH, topics: [takenTopic, BRANCH.topics[1]] }] } }, GROUPED);

    const wrapper = await mountLessonList();

    const groupSections = wrapper.findAll('.lesson-group');
    const topics = groupSections.map(group => {
      const quizLabel = group.find('.lesson-group-quiz').text();
      const scores = group.findAll('.quiz-status__latest').map(score => score.text());
      const marks = group.findAll('.quiz-status__mark').length;
      return [quizLabel, scores, marks];
    });
    expect(topics).toEqual([
      ['Retake quiz', ['Quiz: 4/10 (40%) latest'], 0],
      ['Take quiz', [], 0],
    ]);
  });

  // QUIZ-1116. A lower retake keeps the better score as best.
  it('shows the best score, the attempts and the last date of a topic quiz', async () => {
    const quiz = { attempts: 2, latest: attemptAt(5, '2026-12-21T14:05:00.000Z'), best: attemptAt(7), history: [attemptAt(5, '2026-12-21T14:05:00.000Z'), attemptAt(7)] };
    const takenTopic = { ...BRANCH.topics[0], taken: true, quiz };
    mockFetchByPath({ '/api/track': { branches: [{ ...BRANCH, topics: [takenTopic] }] } }, GROUPED);

    const wrapper = await mountLessonList();

    const text = textAt(wrapper, '.lesson-group .quiz-status__best');
    expect(text).toBe('Best 7/10 (70%) · 2 attempts · 21 Dec 2026');
  });

  // QUIZ-1117. Each attempt, newest first, with the latest and the best marked.
  it('lists each attempt of a topic quiz, newest first', async () => {
    vi.stubEnv('TZ', 'UTC');
    const quiz = { attempts: 2, latest: attemptAt(5, '2026-12-21T14:05:00.000Z'), best: attemptAt(7), history: [attemptAt(5, '2026-12-21T14:05:00.000Z'), attemptAt(7)] };
    const takenTopic = { ...BRANCH.topics[0], taken: true, quiz };
    mockFetchByPath({ '/api/track': { branches: [{ ...BRANCH, topics: [takenTopic] }] } }, GROUPED);

    const wrapper = await mountLessonList();

    const rows = textsAt(wrapper, '.lesson-group .quiz-history__row');
    expect(rows).toEqual(['21 Dec 2026, 14:055/10 (50%)Latest', '19 Dec 2026, 09:127/10 (70%)Best']);
  });

  // QUIZ-1118. The whole-branch quiz shows apart from the topic quizzes.
  it('offers the whole-branch quiz, then a retake with its score shown once', async () => {
    const notTaken = await mountChapter();
    const notTakenView = [textAt(notTaken, '.lesson-list-branch-quiz'), notTaken.find('.lesson-list-branch-status').exists()];
    mockFetchByPath({ '/api/track': { branches: [{ ...BRANCH, branchQuiz: summaryOf([attemptAt(6)]) }] } }, GROUPED);
    const taken = await mountLessonList();
    const takenView = [textAt(taken, '.lesson-list-branch-quiz'), textAt(taken, '.lesson-list-branch-status .quiz-status__latest')];

    expect([notTakenView, takenView]).toEqual([
      ['Take the subject quiz', false],
      ['Retake the subject quiz', 'Subject quiz: 6/10 (60%) latest'],
    ]);
  });

  // QUIZ-1126.
  it('links to the progress page of the branch', async () => {
    const wrapper = await mountChapter();

    const href = wrapper.find('.lesson-list-progress').attributes('href');
    expect(href).toBe('?progress=agentic_coding');
  });

  // QUIZ-1134. Each topic's state in an icon and a word.
  it('says the state of each topic in a word', async () => {
    const wrapper = await mountChapter();

    const states = textsAt(wrapper, '.lesson-group-state');
    expect(states).toEqual(['In progress', 'Not started']);
  });

  it('shows exactly one primary button', async () => {
    const wrapper = await mountChapter();

    const primaryButtons = wrapper.findAll('.app-button--primary');
    expect(primaryButtons).toHaveLength(1);
  });

  // QUIZ-1403. Agents & Tool Use has a teal cover, and a subject with no drawing has a navy one.
  it('opens with the cover of its subject', async () => {
    const wrapper = await mountChapter();

    const cover = wrapper.get('.lesson-list-cover svg');
    const classes = cover.classes();
    expect(classes).toContain('cover-teal');
  });

  it('draws no cover when the track names no branch', async () => {
    mockFetchByPath({ '/api/track': { branches: [] } }, GROUPED);

    const wrapper = await mountLessonList();

    const heading = textAt(wrapper, 'h1');
    const covers = wrapper.findAll('.lesson-list-cover');
    expect(heading).toBe('Lessons');
    expect(covers).toHaveLength(0);
  });

  it('keeps its topic sections and quizzes when the branch has no lessons', async () => {
    mockFetchByPath({ '/api/track': { branches: [BRANCH] } }, { ...LISTING, lessons: [] });

    const wrapper = await mountLessonList();

    const empty = wrapper.find('.lesson-list-empty');
    const emptyShown = empty.exists();
    const soonLines = wrapper.findAll('.lesson-group-soon');
    expect(emptyShown).toBe(false);
    expect(soonLines).toHaveLength(2);
    const text = textAt(wrapper, '.lesson-list-completed');
    expect(text).toBe('Lessons coming soon · 0 of 2 topic quizzes');
  });

  // A bank with no categories yet (Fundamentals) has no topics to draw.
  it('offers the whole-branch quiz on a branch with no topics and no lessons', async () => {
    mockFetchByPath({ '/api/track': { branches: [{ ...BRANCH, topics: [] }] } }, { ...LISTING, lessons: [] });

    const wrapper = await mountLessonList();

    const branchQuiz = wrapper.find('.lesson-list-branch-quiz');
    const branchQuizShown = branchQuiz.exists();
    expect(branchQuizShown).toBe(true);
    const empty = wrapper.find('.lesson-list-empty');
    const emptyShown = empty.exists();
    expect(emptyShown).toBe(false);
  });
});
