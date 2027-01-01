import { describe, it, expect, afterEach, vi } from 'vitest';
import { enableAutoUnmount, flushPromises } from '@vue/test-utils';
import LessonPage from '../../../src/features/lessons/LessonPage.vue';
import { HOST } from '../../support/api';
import { mockFetchByPath, mockFetchHolding, mockFetchJson, mockFetchRejected, mockFetchStatus } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';
import { classesAt, hrefAt, press, textAt, textsAt } from '../../support/lesson-wrapper';
import absentValues from '../../../src/absent.json';
import { lastLesson } from '../../fixtures/api.json';
import { noHistoryState } from '../../fixtures/browser.json';
import { setAuth0Hook } from '../../../src/auth';
import { expiredAuth, fakeAuth } from '../../support/auth';
import { noAuth0Hook } from '../../fixtures/auth.json';

const { absent } = absentValues;

// A page listens on the window, so one that stays mounted hears the next test.
enableAutoUnmount(afterEach);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  localStorage.clear();
});

const toolSelectionClaim = (grade: string) => ({
  claimId: 'agentic_coding-26',
  claim: 'Tool selection degrades as the set of visible tools grows',
  grade,
  boundary: '',
  sources: [{ n: 1, title: 'A Study', url: 'https://example.com/study', authors: 'A. Author', year: 2026 }],
});

const finding = (heading: string, text: string) => ({
  heading, text, claimId: 'agentic_coding-26', check: { statement: `${heading}?`, verdict: 'True' }, badge: `${heading} badge`,
});

// Seven steps: two findings in place of the why and evidence pages of the old format. QUIZ-744.
const LESSON = {
  id: 'tool-selection',
  area: 'agentic_coding',
  title: 'How an agent chooses a tool',
  claimIds: ['agentic_coding-26'],
  headings: {
    idea: 'The Problem',
    show: 'What the Agent Sees',
    apply: 'What We Can Do',
    close: 'The Short Version',
  },
  idea: 'An agent reads every tool that it can see.',
  show: {
    illustrative: true,
    alt: 'With 80 tools visible, 7 tools search code.',
    graphic: { kind: 'table', columns: ['a'], rows: [['b']] },
  },
  findings: [finding('Why It Happens', 'Many tools do almost the same job.'), finding('What the Studies Measured', 'Two studies measured it.')],
  applyIntro: 'Two steps follow.',
  apply: [
    { text: 'Merge tools that do the same job.', claimId: 'agentic_coding-26' },
    { text: 'Rewrite each description.' },
  ],
  close: 'An agent picks from what it sees.',
  order: ['idea', 'show', 'findings', 'apply', 'close', 'sources'],
  claims: [toolSelectionClaim('strong')],
  questionCount: 1,
  branchId: 'agentic-coding',
  branchLabel: 'Agents & Tool Use',
  trackId: 'ai-assisted-developer',
  ...lastLesson,
};

const GAME = {
  heading: 'Paraphrase Roulette', question: 'Q', unit: '%', finding: 'F', claimId: 'agentic_coding-26', illustrative: true,
  rounds: [{ task: 't', options: [{ text: 'A', value: 1 }, { text: 'B', value: 2 }] }],
};

// Eight steps: the game after the idea.
const GAME_LESSON = { ...LESSON, game: GAME, order: ['idea', 'game', 'show', 'findings', 'apply', 'close', 'sources'] };

const mountLesson = (step = 1) => mountAndFlush(LessonPage, { hostAddress: HOST, lessonId: 'tool-selection', step });

const isProgress = (url: unknown) => {
  const address = String(url);
  const isProgressUrl = address.includes('/progress');
  return isProgressUrl;
};

const progressPosts = () => {
  const calls = vi.mocked(fetch).mock.calls;
  const posts = calls.filter(([url]) => {
    const isProgressCall = isProgress(url);
    return isProgressCall;
  });
  return posts;
};

const progressBodies = () => {
  const posts = progressPosts();
  const bodies = posts.map(([, init]) => init?.body);
  return bodies;
};

// Each request that is not a read, to any address, with its path and its body.
const sentRequests = () => {
  const calls = vi.mocked(fetch).mock.calls;
  const writes = calls.filter(([, init]) => init?.method !== undefined && init.method !== 'GET');
  const requests = writes.map(([url, init]) => {
    const { pathname } = new URL(String(url));
    return [pathname, init?.body];
  });
  return requests;
};

const guessOnStepTwo = async (wrapper: Awaited<ReturnType<typeof mountLesson>>, guess: number) => {
  const slider = wrapper.find('.gap-slider');
  await slider.setValue(guess);
  const lockButton = wrapper.find('.gap-lock');
  await lockButton.trigger('click');
};

describe('LessonPage', () => {
  // QUIZ-994. The track in the page URL reaches the API, so a shared branch links back to it.
  it('asks for the lesson as this player, with the track the player came from', async () => {
    localStorage.setItem('quiz.playerId', 'reader-guid');
    mockFetchJson(LESSON);

    await mountAndFlush(LessonPage, { hostAddress: HOST, lessonId: 'tool-selection', track: 'forward-deployment-engineer' });

    const lessonUrl = vi.mocked(fetch).mock.calls[0]?.[0];
    expect(lessonUrl).toBe(`${HOST}/api/lessons/tool-selection?player_id=reader-guid&track=forward-deployment-engineer`);
  });

  // QUIZ-1133.
  it('says when a completed lesson was completed, and that a second read changes nothing', async () => {
    vi.stubEnv('TZ', 'UTC');
    mockFetchJson({ ...LESSON, completedAt: '2026-12-19T09:12:00.000Z' });

    const wrapper = await mountAndFlush(LessonPage, { hostAddress: HOST, lessonId: 'tool-selection' });

    const note = wrapper.find('.lesson-completed-note').text();
    expect(note).toBe('You completed this lesson on 19 Dec 2026. Reading it again does not change your progress.');
  });

  it('says nothing of completion on a lesson not completed', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountAndFlush(LessonPage, { hostAddress: HOST, lessonId: 'tool-selection' });

    const noteShown = wrapper.find('.lesson-completed-note').exists();
    expect(noteShown).toBe(false);
  });

  it('lists the graded steps, then shows the step without a claim as the takeaway', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(5);

    const applySteps = textsAt(wrapper, '.lesson-apply li');
    const takeaway = textsAt(wrapper, '.lesson-takeaway h3, .lesson-takeaway p');
    const checkboxes = wrapper.findAll('.lesson-apply input');
    expect(applySteps).toEqual(['Merge tools that do the same job.']);
    expect(takeaway).toEqual([
      'So what do you do?',
      'Rewrite each description.',
      'Our conclusion from the findings above. No study tested it directly.',
    ]);
    expect(checkboxes).toHaveLength(0);
  });

  it('shows no takeaway for a lesson whose steps all have a claim', async () => {
    mockFetchJson({ ...LESSON, apply: [LESSON.apply[0]] });

    const wrapper = await mountLesson(5);

    const takeaways = wrapper.findAll('.lesson-takeaway');
    expect(takeaways).toHaveLength(0);
  });

  it('shows a graded step with a headline as the headline, with the step text behind it', async () => {
    mockFetchJson({ ...LESSON, apply: [{ ...LESSON.apply[0], headline: 'Merge duplicate tools' }, LESSON.apply[1]] });

    const wrapper = await mountLesson(5);

    const headline = textAt(wrapper, '.lesson-apply li summary');
    const stepText = textAt(wrapper, '.lesson-apply li .step-text');
    expect(headline).toBe('Merge duplicate tools');
    expect(stepText).toBe('Merge tools that do the same job.');
  });

  it('shows a boss fight and the not-covered note in place of the close', async () => {
    const question = { claimId: 'agentic_coding-26', setup: '', question: 'Which tool?', options: ['A', 'B'], answer: 0, explanation: '' };
    const bossFight = { notCovered: 'This lesson does not cover memory.', seeLessonId: 'agent-memory' };
    mockFetchJson({ ...LESSON, close: undefined, bossFight, questions: [question] });

    const wrapper = await mountLesson(6);

    const bossQuestion = textAt(wrapper, '.lesson-close .boss-question');
    const notCovered = textAt(wrapper, '.lesson-not-covered');
    const notCoveredHref = hrefAt(wrapper, '.lesson-not-covered a');
    expect(bossQuestion).toBe('Which tool?');
    expect(notCovered).toBe('This lesson does not cover memory. Read that lesson');
    expect(notCoveredHref).toBe('?lesson=agent-memory&track=ai-assisted-developer');
  });

  // QUIZ-706.
  it('names the step navigation and says that a source opens a new tab', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(7);

    const navigation = wrapper.find('nav');
    const navigationLabel = navigation.attributes('aria-label');
    const sourceLink = textAt(wrapper, '.lesson-sources li a');
    expect(navigationLabel).toBe('Lesson steps');
    expect(sourceLink).toBe('A Study (opens in a new tab)');
  });

  it('labels a contested claim as disagreement', async () => {
    const claims = [toolSelectionClaim('contested')];
    mockFetchJson({ ...LESSON, claims });

    const wrapper = await mountLesson(7);

    const pageText = wrapper.text();
    expect(pageText).toContain('The evidence disagrees');
  });

  it('shows the question count and the link to the track', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(7);

    const questionCount = textAt(wrapper, '.lesson-questions');
    const trackHref = hrefAt(wrapper, 'a.lesson-back');
    expect(questionCount).toBe('Backs 1 quiz question');
    expect(trackHref).toBe('?track=ai-assisted-developer');
  });

  it('shows the stored myth heading on the step after the findings', async () => {
    const myth = { claimId: 'agentic_coding-31', heading: 'The Myth of the Everything Agent', text: 'A myth.' };
    mockFetchJson({ ...LESSON, myth, order: ['idea', 'show', 'findings', 'myth', 'apply', 'close', 'sources'] });

    const wrapper = await mountLesson(5);

    const headings = textsAt(wrapper, 'h1');
    const stepCount = textAt(wrapper, '.lesson-step-count');
    expect(headings).toEqual(['The Myth of the Everything Agent']);
    expect(stepCount).toBe('Step 5 of 8');
  });

  // QUIZ-682. One main heading: the step's. The lesson title sits above it as a line.
  it('makes the step heading the one h1 and shows the lesson title above it', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(1);

    const headings = textsAt(wrapper, 'h1');
    const lessonTitle = textAt(wrapper, '.lesson-title');
    expect(headings).toEqual(['The Problem']);
    expect(lessonTitle).toBe('How an agent chooses a tool');
  });

  it('shows the game as its own step after the idea', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(2);

    const headings = textsAt(wrapper, 'h2');
    const stepCount = textAt(wrapper, '.lesson-step-count');
    expect(headings).toEqual(['Paraphrase Roulette']);
    expect(stepCount).toBe('Step 2 of 8');
  });

  it('shows the gap guesser as its own step after the show step', async () => {
    const gapGuesser = { heading: 'Gap Guesser', rounds: [{ question: 'Q', min: 0, max: 10, low: 5, high: 5, unit: '%', claimId: 'agentic_coding-26', reveal: 'R' }] };
    mockFetchJson({ ...LESSON, gapGuesser, order: ['idea', 'show', 'gapGuesser', 'findings', 'apply', 'close', 'sources'] });

    const wrapper = await mountLesson(3);

    const headings = textsAt(wrapper, 'h2');
    expect(headings).toEqual(['Gap Guesser']);
  });

  it('shows the detective case as its own step after the findings', async () => {
    const detective = { heading: 'Detective Case', case: 'C', clues: [], suspects: ['A'], culprit: 0, solution: 'S', illustrative: true };
    mockFetchJson({ ...LESSON, detective, order: ['idea', 'show', 'findings', 'detective', 'apply', 'close', 'sources'] });

    const wrapper = await mountLesson(5);

    const headings = textsAt(wrapper, 'h2');
    expect(headings).toEqual(['Detective Case']);
  });

  it('shows the ship-it game as its own step after the apply step', async () => {
    const shipIt = { heading: 'Ship It', scenario: 'S', options: [{ text: 'Run it.', feedback: 'F' }] };
    mockFetchJson({ ...LESSON, shipIt, order: ['idea', 'show', 'findings', 'apply', 'shipIt', 'close', 'sources'] });

    const wrapper = await mountLesson(6);

    const headings = textsAt(wrapper, 'h2');
    expect(headings).toEqual(['Ship It']);
  });

  it('links the step before and the step after', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(2);

    const backHref = hrefAt(wrapper, '.lesson-step-back');
    const nextHref = hrefAt(wrapper, '.lesson-step-next');
    expect(backHref).toBe('?lesson=tool-selection&step=1&track=ai-assisted-developer');
    expect(nextHref).toBe('?lesson=tool-selection&step=3&track=ai-assisted-developer');
  });

  // QUIZ-672. One filled button: the game's own until it shows its finding, then the page's.
  it('keeps the page Next secondary until the game on the step finishes', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(2);
    const nextClassesBefore = classesAt(wrapper, '.lesson-step-next');
    expect(nextClassesBefore).toContain('app-button--secondary');

    const gameOption = wrapper.find('.game-option');
    await gameOption.trigger('click');
    const gameNext = wrapper.find('.game-next');
    await gameNext.trigger('click');

    const nextClassesAfter = classesAt(wrapper, '.lesson-step-next');
    expect(nextClassesAfter).toContain('app-button--primary');
  });

  // QUIZ-673. A step change is a history entry, not a page load, so the game keeps its state.
  it('keeps a game answered when the learner goes Next and then Back', async () => {
    mockFetchJson(GAME_LESSON);
    const wrapper = await mountLesson(2);
    const gameOption = wrapper.find('.game-option');
    await gameOption.trigger('click');

    const stepNext = wrapper.find('.lesson-step-next');
    await stepNext.trigger('click', { button: 0 });
    const stepBack = wrapper.find('.lesson-step-back');
    await stepBack.trigger('click', { button: 0 });

    expect(globalThis.location.search).toBe('?lesson=tool-selection&step=2&track=ai-assisted-developer');
    const stepCount = textAt(wrapper, '.lesson-step-count');
    const gameValues = textsAt(wrapper, '.game-value');
    expect(stepCount).toBe('Step 2 of 8');
    expect(gameValues).toEqual(['(1%)', '(2%)']);
    const fetchCalls = vi.mocked(fetch).mock.calls;
    const pageLoads = fetchCalls.filter(([url]) => {
      const isProgressCall = isProgress(url);
      return !isProgressCall;
    });
    expect(pageLoads).toHaveLength(1);
  });

  // QUIZ-1186.
  it.each([
    ['opens a started lesson at the saved step', '/?lesson=tool-selection', 'Step 4 of 7', '?lesson=tool-selection&step=4&track=ai-assisted-developer'],
    ['keeps the step that the address names', '/?lesson=tool-selection&step=1', 'Step 1 of 7', '?lesson=tool-selection&step=1'],
  ])('%s', async (_name, address, count, search) => {
    globalThis.history.replaceState(noHistoryState, '', address);
    mockFetchJson({ ...LESSON, step: 4 });

    const wrapper = await mountLesson();

    const stepCount = textAt(wrapper, '.lesson-step-count');
    const shownSearch = globalThis.location.search;
    globalThis.history.replaceState(noHistoryState, '', '/');
    expect([stepCount, shownSearch]).toEqual([count, search]);
  });

  it('shows the step that the browser Back button returns to', async () => {
    mockFetchJson(GAME_LESSON);
    const wrapper = await mountLesson(2);

    globalThis.history.pushState(noHistoryState,'', '?lesson=tool-selection&step=1');
    const popState = new PopStateEvent('popstate');
    globalThis.dispatchEvent(popState);
    await flushPromises();

    const stepCount = textAt(wrapper, '.lesson-step-count');
    expect(stepCount).toBe('Step 1 of 8');
  });

  it('fills the page Next on a step with no game', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(1);

    const nextClasses = classesAt(wrapper, '.lesson-step-next');
    expect(nextClasses).toContain('app-button--primary');
  });

  it('shows no back link on the first step and no next link on the last', async () => {
    mockFetchJson(GAME_LESSON);

    const first = await mountLesson(1);
    const last = await mountLesson(8);

    const backLinks = first.findAll('.lesson-step-back');
    const nextLinks = last.findAll('.lesson-step-next');
    const lastHeadings = textsAt(last, 'h1');
    expect(backLinks).toHaveLength(0);
    expect(nextLinks).toHaveLength(0);
    expect(lastHeadings).toEqual(['Sources']);
  });

  // QUIZ-657. Eight steps with a game: the last is Sources.
  it('leads the last step to the next lesson in the reading order', async () => {
    mockFetchJson({ ...GAME_LESSON, nextLesson: { id: 'tool-returns-and-server-claims', title: 'What a tool returns' } });

    const wrapper = await mountLesson(8);

    const link = wrapper.find('.lesson-next-lesson');
    const linkHref = link.attributes('href');
    const linkText = link.text();
    expect(linkHref).toBe('?lesson=tool-returns-and-server-claims&track=ai-assisted-developer');
    expect(linkText).toBe('Next lesson: What a tool returns →');
  });

  // QUIZ-681. The way on before the sources, and only one link that starts with "Back".
  it('puts the next-lesson button before the sources and says Back once', async () => {
    mockFetchJson({ ...GAME_LESSON, nextLesson: { id: 'tool-returns-and-server-claims', title: 'What a tool returns' } });

    const wrapper = await mountLesson(8);

    const nextThenSources = textsAt(wrapper, '.lesson-next-lesson, .lesson-sources p');
    expect(nextThenSources)
      .toEqual(['Next lesson: What a tool returns →', 'Tool selection degrades as the set of visible tools grows']);
    const startsWithBack = /^(← )?Back/;
    const linkTexts = textsAt(wrapper, 'a');
    const backLinks = linkTexts.filter(text => startsWithBack.test(text));
    expect(backLinks).toEqual(['← Back']);
  });

  it('shows no next-lesson link before the last step', async () => {
    mockFetchJson({ ...GAME_LESSON, nextLesson: { id: 'tool-returns-and-server-claims', title: 'What a tool returns' } });

    const wrapper = await mountLesson(7);

    const nextLessonLinks = wrapper.findAll('.lesson-next-lesson');
    expect(nextLessonLinks).toHaveLength(0);
  });

  // QUIZ-676. The last lesson ends the branch, and the filled button goes back to the track.
  it('says the branch is finished on the last lesson of an area', async () => {
    mockFetchJson({ ...GAME_LESSON, ...lastLesson });

    const wrapper = await mountLesson(8);

    const nextLessonLinks = wrapper.findAll('.lesson-next-lesson');
    const branchFinished = textAt(wrapper, '.lesson-branch-finished');
    const backClasses = classesAt(wrapper, '.lesson-back');
    const backText = textAt(wrapper, '.lesson-back');
    expect(nextLessonLinks).toHaveLength(0);
    expect(branchFinished).toBe('You finished the last lesson in this subject.');
    expect(backClasses).toContain('app-button--primary');
    expect(backText).toBe('Go to the track');
  });

  it('keeps the way back a text link while a next lesson follows', async () => {
    mockFetchJson({ ...GAME_LESSON, nextLesson: { id: 'tool-returns-and-server-claims', title: 'What a tool returns' } });

    const wrapper = await mountLesson(8);

    const branchFinishedNotes = wrapper.findAll('.lesson-branch-finished');
    const backClasses = classesAt(wrapper, '.lesson-back');
    expect(branchFinishedNotes).toHaveLength(0);
    expect(backClasses).toEqual(['lesson-back', 'text-accent', 'underline']);
  });

  // QUIZ-658. Eight steps with a game: the last is Sources.

  it('records the lesson as completed when the last step page loads', async () => {
    mockFetchJson(GAME_LESSON);

    await mountLesson(8);

    const progressCalls = progressPosts();
    const posts = progressCalls.map(([url, init]) => {
      const address = String(url);
      const path = address.split('?', 1)[0];
      return [path, init?.method, init?.body];
    });
    expect(posts)
      .toEqual([['http://localhost:3000/api/lessons/tool-selection/progress', 'POST', '{"completed":true,"step":8}']]);
  });

  // QUIZ-660.
  it('records the lesson as started on a step page before the last', async () => {
    mockFetchJson(GAME_LESSON);

    await mountLesson(7);

    const bodies = progressBodies();
    expect(bodies).toEqual(['{"completed":false,"step":7}']);
  });

  // QUIZ-674. Seven steps with no game: the close step is the sixth.
  const BOSS_LESSON = {
    ...LESSON,
    close: undefined,
    bossFight: { notCovered: 'This lesson does not cover memory.', seeLessonId: 'agent-memory' },
    questions: [{ claimId: 'agentic_coding-26', setup: '', question: 'Which tool?', options: ['A', 'B'], answer: 0, explanation: '' }],
  };

  it('records the lesson as completed when the learner finishes the boss fight', async () => {
    mockFetchJson(BOSS_LESSON);
    const wrapper = await mountLesson(6);

    const bossOption = wrapper.find('.boss-option');
    await bossOption.trigger('click');
    const bossNext = wrapper.find('.boss-next');
    await bossNext.trigger('click');

    const bodies = progressBodies();
    expect(bodies).toEqual(['{"completed":false,"step":6}', '{"completed":true,"step":6}']);
  });

  // QUIZ-691. The list of the area holds the title.
  it('names the lesson that the not-covered link opens', async () => {
    mockFetchByPath({ '/api/lessons?area=': { lessons: [{ id: 'agent-memory', title: 'What agent memory keeps' }] } }, BOSS_LESSON);

    const wrapper = await mountLesson(6);

    const notCoveredLink = textAt(wrapper, '.lesson-not-covered a');
    expect(notCoveredLink).toBe('Read “What agent memory keeps”');
  });

  it('shows no not-covered link when it opens the next lesson', async () => {
    mockFetchJson({ ...BOSS_LESSON, nextLesson: { id: 'agent-memory', title: 'What agent memory keeps' } });

    const wrapper = await mountLesson(6);

    const notCoveredLinks = wrapper.findAll('.lesson-not-covered a');
    expect(notCoveredLinks).toHaveLength(0);
  });

  it('records the lesson as completed when the learner leaves through "Read that lesson"', async () => {
    mockFetchJson(BOSS_LESSON);
    const wrapper = await mountLesson(6);

    const notCoveredLink = wrapper.find('.lesson-not-covered a');
    await notCoveredLink.trigger('click');

    const bodies = progressBodies();
    expect(bodies).toEqual(['{"completed":false,"step":6}', '{"completed":true,"step":6}']);
  });

  // QUIZ-1186.
  it('sends the step again after the Back button of the browser', async () => {
    mockFetchJson(GAME_LESSON);
    await mountLesson(3);

    globalThis.history.replaceState(noHistoryState, '', '/?lesson=tool-selection&step=2');
    globalThis.dispatchEvent(new PopStateEvent('popstate'));
    await flushPromises();

    const bodies = progressBodies();
    expect(bodies).toEqual(['{"completed":false,"step":3}', '{"completed":false,"step":2}']);
  });

  // QUIZ-675. LessonList reads the step back from this key.
  it('stores the step that the learner is on', async () => {
    mockFetchJson(GAME_LESSON);
    const wrapper = await mountLesson(2);

    const stepNext = wrapper.find('.lesson-step-next');
    await stepNext.trigger('click', { button: 0 });

    const storedStep = localStorage.getItem('quiz.lessonStep.tool-selection');
    expect(storedStep).toBe('3');
  });

  it('shows the first step for a step past the end', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(40);

    const stepCount = textAt(wrapper, '.lesson-step-count');
    const headings = textsAt(wrapper, 'h1');
    expect(stepCount).toBe('Step 1 of 8');
    expect(headings).toEqual(['The Problem']);
  });

  it('shows a lesson with no game as step pages too', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(3);

    const headings = textsAt(wrapper, 'h1');
    const stepCount = textAt(wrapper, '.lesson-step-count');
    expect(headings).toEqual(['Why It Happens']);
    expect(stepCount).toBe('Step 3 of 7');
  });

  it('shows the paragraph above the apply steps on the apply step', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(5);

    const applyIntro = textAt(wrapper, '.lesson-apply p');
    expect(applyIntro).toBe('Two steps follow.');
  });

  it('shows the closing paragraph on the close step', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(6);

    const closingParagraph = textAt(wrapper, '.lesson-close p');
    expect(closingParagraph).toBe('An agent picks from what it sees.');
  });

  // QUIZ-677.
  it('links every step to the lessons of its area', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(3);

    const listHref = hrefAt(wrapper, '.lesson-list-link');
    expect(listHref).toBe('?lessons=agentic_coding&track=ai-assisted-developer');
  });

  // QUIZ-892. The track the app opens on is AI-Assisted Developer.
  it('links a lesson that is not found to the track the app opens on', async () => {
    mockFetchStatus(404);

    const wrapper = await mountLesson();

    const trackHref = hrefAt(wrapper, '.lesson-not-found-track');
    expect(trackHref).toBe('?track=ai-assisted-developer');
  });

  it('says what to do when the lesson does not load', async () => {
    mockFetchRejected();

    const wrapper = await mountLesson();

    const errorMessage = textAt(wrapper, '.error-banner span');
    const dismissLabel = textAt(wrapper, '.error-dismiss');
    expect(errorMessage).toBe('The lesson did not load. Check your connection, then try again.');
    expect(dismissLabel).toBe('Try again');
  });

  // QUIZ-705.
  it('names the step and the lesson in the tab, and follows a step change', async () => {
    mockFetchJson(GAME_LESSON);
    const wrapper = await mountLesson(2);

    const stepNext = wrapper.find('.lesson-step-next');
    await stepNext.trigger('click', { button: 0 });

    expect(document.title).toBe('Step 3 of 8 · How an agent chooses a tool · Developer Quizzes');
  });

  // QUIZ-709.
  it('shows placeholder bars, with a status for a screen reader, while the lesson loads', async () => {
    mockFetchHolding([LESSON], 0);

    const wrapper = await mountLesson();

    const loading = wrapper.find('.lesson-loading');
    const loadingRole = loading.attributes('role');
    const loadingText = textAt(wrapper, '.lesson-loading');
    expect(loadingRole).toBe('status');
    expect(loadingText).toBe('Loading the lesson…');
  });

  it('shows a not-found notice and no lesson content on a 404', async () => {
    mockFetchStatus(404);

    const wrapper = await mountLesson();

    const pageText = wrapper.text();
    expect(pageText).toContain('Lesson not found');
    expect(pageText).not.toContain('An agent reads every tool');
  });
});

// QUIZ-726. One page for each finding, in the order the lesson sets.
describe('LessonPage findings', () => {
  const MYTH_FINDING = { ...finding('Second', 'The second finding.'), withMyth: true };
  const FINDINGS_LESSON = {
    ...LESSON,
    myth: { claimId: 'agentic_coding-31', heading: 'The Myth of the Everything Agent', text: 'A myth.' },
    findings: [finding('First', 'The first finding.'), MYTH_FINDING],
    order: ['idea', 'findings', 'show', 'apply', 'close', 'sources'],
  };

  it('shows a finding page with its paragraph, one check and one badge', async () => {
    mockFetchJson(FINDINGS_LESSON);

    const wrapper = await mountLesson(2);

    const headings = textsAt(wrapper, 'h1');
    const stepCount = textAt(wrapper, '.lesson-step-count');
    const findingText = textAt(wrapper, '.finding-text');
    const statements = textsAt(wrapper, '.truth-statement');
    const badgeLabels = textsAt(wrapper, '.badge-label');
    const myths = wrapper.findAll('.finding-myth');
    expect(headings).toEqual(['First']);
    expect(stepCount).toBe('Step 2 of 7');
    expect(findingText).toBe('The first finding.');
    expect(statements).toEqual(['“First?”']);
    expect(badgeLabels).toEqual(['First badge']);
    expect(myths).toHaveLength(0);
  });

  // QUIZ-730.
  it('shows an aside after the paragraph and before the check', async () => {
    const findings = [{ ...FINDINGS_LESSON.findings[0], aside: { heading: 'A Tangent', text: 'Off the main line.' } }, FINDINGS_LESSON.findings[1]];
    mockFetchJson({ ...FINDINGS_LESSON, findings });

    const wrapper = await mountLesson(2);

    const findingParts = wrapper.findAll('.lesson-finding > *');
    const firstClasses = findingParts.map(part => {
      const classes = part.classes();
      return classes[0];
    });
    const aside = textsAt(wrapper, '.finding-aside h2, .finding-aside p');
    expect(firstClasses).toEqual(['finding-text', 'finding-aside', 'truth-check', 'evidence-badges']);
    expect(aside).toEqual(['A Tangent', 'Off the main line.']);
  });

  it('shows the myth on the finding that carries it, and no myth page', async () => {
    mockFetchJson(FINDINGS_LESSON);

    const wrapper = await mountLesson(3);

    const myth = textsAt(wrapper, '.finding-myth h2, .finding-myth p');
    const mythPages = wrapper.findAll('.lesson-myth');
    expect(myth).toEqual(['The Myth of the Everything Agent', 'A myth.']);
    expect(mythPages).toHaveLength(0);
  });

  it('keeps the page Next secondary until the reader judges the statement', async () => {
    mockFetchJson(FINDINGS_LESSON);
    const wrapper = await mountLesson(2);
    const nextClassesBefore = classesAt(wrapper, '.lesson-step-next');
    expect(nextClassesBefore).toContain('app-button--secondary');

    const truthChoice = wrapper.find('.truth-choice');
    await truthChoice.trigger('click');

    const truthResult = textAt(wrapper, '.truth-result');
    const nextClassesAfter = classesAt(wrapper, '.lesson-step-next');
    expect(truthResult).toBe('Right. The statement is true.');
    expect(nextClassesAfter).toContain('app-button--primary');
  });

  // QUIZ-728. The gap guesser comes before the findings, and its round names the claim of the first finding.
  const GUESS_LESSON = {
    ...FINDINGS_LESSON,
    gapGuesser: { heading: 'Gap Guesser', rounds: [{ question: 'Q', min: 0, max: 100, low: 76, high: 76, unit: ' points', claimId: 'agentic_coding-26', reveal: 'Up to 76 points.' }] },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'apply', 'close', 'sources'],
  };

  it('shows the guess of the reader beside the figure on the finding page of its claim', async () => {
    mockFetchJson(GUESS_LESSON);
    const wrapper = await mountLesson(2);
    await guessOnStepTwo(wrapper, 20);

    const stepNext = wrapper.find('.lesson-step-next');
    await stepNext.trigger('click', { button: 0 });

    const guess = textAt(wrapper, '.finding-guess');
    expect(guess).toBe('You guessed 20 points. Up to 76 points.');
  });

  // QUIZ-1331. A prediction in a lesson is safe: the server hears of the step only, and Next still opens the next page.
  it('sends no result of a wrong verdict, and still opens the next step', async () => {
    mockFetchJson(FINDINGS_LESSON);
    const wrapper = await mountLesson(2);
    const falseChoice = wrapper.findAll('.truth-choice')[1]!;
    await falseChoice.trigger('click');
    const truthResult = textAt(wrapper, '.truth-result');

    const stepNext = wrapper.find('.lesson-step-next');
    await stepNext.trigger('click', { button: 0 });
    await flushPromises();

    const heading = textAt(wrapper, 'h1');
    const sent = sentRequests();
    expect(truthResult).toBe('Wrong. You said false. The statement is true.');
    expect(heading).toBe('Second');
    expect(sent).toEqual([
      ['/api/lessons/tool-selection/progress', '{"completed":false,"step":2}'],
      ['/api/lessons/tool-selection/progress', '{"completed":false,"step":3}'],
    ]);
  });

  it('sends no result of a wrong guess, and still opens the next step', async () => {
    mockFetchJson(GUESS_LESSON);
    const wrapper = await mountLesson(2);
    await guessOnStepTwo(wrapper, 20);

    const stepNext = wrapper.find('.lesson-step-next');
    await stepNext.trigger('click', { button: 0 });
    await flushPromises();

    const heading = textAt(wrapper, 'h1');
    const sent = sentRequests();
    expect(heading).toBe('First');
    expect(sent).toEqual([
      ['/api/lessons/tool-selection/progress', '{"completed":false,"step":2}'],
      ['/api/lessons/tool-selection/progress', '{"completed":false,"step":3}'],
    ]);
  });

  it('shows the new guess after the reader goes back and guesses again', async () => {
    mockFetchJson(GUESS_LESSON);
    const wrapper = await mountLesson(2);
    await guessOnStepTwo(wrapper, 20);
    const gapNext = wrapper.find('.gap-next');
    await gapNext.trigger('click');
    await flushPromises();

    const gapAgain = wrapper.find('.gap-again');
    await gapAgain.trigger('click');
    await flushPromises();
    await guessOnStepTwo(wrapper, 70);
    const stepNext = wrapper.find('.lesson-step-next');
    await stepNext.trigger('click', { button: 0 });

    const guess = textAt(wrapper, '.finding-guess');
    expect(guess).toBe('You guessed 70 points. Up to 76 points.');
  });

  // QUIZ-729. The second row names a claim that no finding states, so it has no badge.
  it('puts the badge of each finding on the table row of its claim', async () => {
    const show = { ...LESSON.show, graphic: { kind: 'table', columns: ['a'], rows: [['b'], ['c']], claimIds: ['agentic_coding-26', 'agentic_coding-31'] } };
    mockFetchJson({ ...FINDINGS_LESSON, show });

    const wrapper = await mountLesson(4);

    const tableBadges = textsAt(wrapper, '.lesson-show .table-badge span');
    expect(tableBadges).toEqual(['strong', 'First badge']);
  });

  it('shows the figure alone on a finding page opened with no guess', async () => {
    mockFetchJson(GUESS_LESSON);

    const wrapper = await mountLesson(3);

    const guess = textAt(wrapper, '.finding-guess');
    expect(guess).toBe('Up to 76 points.');
  });
});

// QUIZ-727. A lesson with a ship-it hook and no apply page.
describe('LessonPage ship-it hook', () => {
  const HOOK_LESSON = {
    ...LESSON,
    apply: undefined,
    applyIntro: undefined,
    order: ['idea', 'show', 'findings', 'shipIt', 'close', 'sources'],
    shipIt: { heading: 'Ship It', scenario: 'The prompt changed.', options: [{ text: 'Run it.', feedback: 'F' }], hook: true },
  };

  it('poses the ship-it scenario on the idea page, with no options', async () => {
    mockFetchJson(HOOK_LESSON);

    const wrapper = await mountLesson(1);

    const scenario = textAt(wrapper, '.lesson-idea .ship-it-scenario');
    const options = wrapper.findAll('.lesson-idea .ship-it-option');
    expect(scenario).toBe('The prompt changed.');
    expect(options).toHaveLength(0);
  });

  it('shows no apply page', async () => {
    mockFetchJson(HOOK_LESSON);

    const wrapper = await mountLesson(5);

    const headings = textsAt(wrapper, 'h2');
    const stepCount = textAt(wrapper, '.lesson-step-count');
    expect(headings).toEqual(['Ship It']);
    expect(stepCount).toBe('Step 5 of 7');
  });
});

// QUIZ-953. A lesson of a paid branch, for a player with no subscription.
describe('LessonPage on a locked branch', () => {
  it('says that the lesson needs a subscription', async () => {
    mockFetchStatus(402);

    const wrapper = await mountLesson();

    const lockedText = wrapper.get('#lesson-locked p').text();
    expect(lockedText).toBe('This subject needs a subscription. The first subject of each track is free.');
  });
});

// QUIZ-961. A subscriber whose login expired gets a 402 for a paid lesson.
describe('LessonPage with an expired login', () => {
  afterEach(() => setAuth0Hook(noAuth0Hook));

  it('says that the login expired', async () => {
    setAuth0Hook(expiredAuth);
    mockFetchStatus(402);

    const wrapper = await mountLesson();

    const lockedText = wrapper.get('#lesson-locked p').text();
    expect(lockedText).toBe('Your login expired. Log in again to continue.');
  });

  it('says that the login page did not open', async () => {
    const auth = expiredAuth();
    vi.mocked(auth.loginWithRedirect).mockRejectedValue(new Error('bad configuration'));
    setAuth0Hook(() => auth);
    mockFetchStatus(402);
    const wrapper = await mountLesson();

    await wrapper.get('#lesson-log-in').trigger('click');
    await flushPromises();

    const alertText = wrapper.get('#lesson-locked [role="alert"]').text();
    expect(alertText).toBe('The login page did not open. Try again.');
  });

  // QUIZ-977. The button leaves "Opening…" when the login does not start.
  it('turns its button back on when the login does not start', async () => {
    const auth = expiredAuth();
    vi.mocked(auth.loginWithRedirect).mockRejectedValue(new Error('bad configuration'));
    setAuth0Hook(() => auth);
    mockFetchStatus(402);
    const wrapper = await mountLesson();

    await wrapper.get('#lesson-log-in').trigger('click');
    await flushPromises();

    const button = wrapper.get('#lesson-log-in');
    expect([button.text(), button.attributes('disabled')]).toEqual(['Log in again', undefined]);
  });

  it('shows "Opening…" on its button while the login starts', async () => {
    const auth = expiredAuth();
    setAuth0Hook(() => auth);
    mockFetchStatus(402);
    const wrapper = await mountLesson();

    await wrapper.get('#lesson-log-in').trigger('click');

    const button = wrapper.get('#lesson-log-in');
    expect([button.text(), button.attributes('disabled')]).toEqual(['Opening…', '']);
  });

  it('starts a new login from its button', async () => {
    const auth = expiredAuth();
    setAuth0Hook(() => auth);
    mockFetchStatus(402);
    const wrapper = await mountLesson();

    await wrapper.get('#lesson-log-in').trigger('click');

    expect(auth.loginWithRedirect).toHaveBeenCalledTimes(1);
  });
});

// QUIZ-962. A subscriber opens a paid lesson only with the token.
describe('LessonPage for a logged-in player', () => {
  afterEach(() => setAuth0Hook(noAuth0Hook));

  it('sends the token with the lesson request', async () => {
    setAuth0Hook(() => fakeAuth());
    mockFetchStatus(402);

    await mountLesson();

    const lessonRequest = vi.mocked(fetch).mock.calls[0]?.[1];
    expect(lessonRequest).toEqual({ headers: { Authorization: 'Bearer a-token' } });
  });
});

// QUIZ-1407. A lesson that opens on a belief.
const BET_LESSON = {
  ...LESSON,
  bet: { saidIn: 'Said at lunch', belief: 'More tools make it better.' },
  order: ['bet', 'idea', 'show', 'findings', 'apply', 'close', 'sources'],
};

describe('a lesson with a bet', () => {
  it('opens on the belief, in a panel with no step buttons', async () => {
    mockFetchJson(BET_LESSON);

    const wrapper = await mountLesson();

    expect(textAt(wrapper, 'h1')).toBe('“More tools make it better.”');
    expect(textAt(wrapper, '.lesson-list-link')).toBe('Agents & Tool Use');
    expect(wrapper.find('nav[aria-label="Lesson steps"]').exists()).toBe(false);
  });

  it('locks in a bet only after an answer is picked', async () => {
    mockFetchJson(BET_LESSON);
    const wrapper = await mountLesson();
    const lock = wrapper.get<HTMLButtonElement>('.bet__lock');
    expect(lock.element.disabled).toBe(true);

    await wrapper.findAll('.bet__radio')[0]!.setValue();

    expect(lock.element.disabled).toBe(false);
  });

  it('shows the bet on the next page', async () => {
    mockFetchJson(BET_LESSON);
    const wrapper = await mountLesson();
    await wrapper.findAll('.bet__radio')[4]!.setValue();

    await wrapper.get('.bet__lock').trigger('click');
    await flushPromises();

    expect(textAt(wrapper, '.belief-strip__bet')).toBe('You bet: Certain');
    expect(textAt(wrapper, '.lesson-step-count')).toBe('Step 2 of 8');
  });

  it('has the kept bet picked when the player comes back', async () => {
    localStorage.setItem('quiz.lessonBet.tool-selection', '3');
    mockFetchJson(BET_LESSON);

    const wrapper = await mountLesson();

    const radios = wrapper.findAll<HTMLInputElement>('.bet__radio');
    expect(radios.map(radio => radio.element.checked)).toEqual([false, false, false, true, false]);
  });

  it('goes on when the browser cannot keep the bet', async () => {
    vi.stubGlobal('localStorage', {
      getItem: () => absent,
      setItem: () => {throw new Error('Storage is off');},
      removeItem: () => {},
      clear: () => {},
    });
    mockFetchJson(BET_LESSON);
    const wrapper = await mountLesson();
    await wrapper.findAll('.bet__radio')[4]!.setValue();

    await wrapper.get('.bet__lock').trigger('click');
    await flushPromises();

    expect(textAt(wrapper, '.lesson-step-count')).toBe('Step 2 of 8');
    expect(textAt(wrapper, '.belief-strip')).toBe('“More tools make it better.”');
  });

  it('shows only the belief when this browser kept no bet', async () => {
    mockFetchJson(BET_LESSON);

    const wrapper = await mountLesson(2);

    expect(textAt(wrapper, '.belief-strip')).toBe('“More tools make it better.”');
  });

  it('leaves the belief off the sources', async () => {
    mockFetchJson(BET_LESSON);

    const wrapper = await mountLesson(8);

    expect(wrapper.find('.belief-strip').exists()).toBe(false);
  });
});

// QUIZ-1408, QUIZ-1409. The same lesson with a toy and a call to make.
const PLAYED_LESSON = {
  ...BET_LESSON,
  play: { toy: 'temperature', study: 'One study.', claimId: 'agentic_coding-26', note: 'A toy.' },
  decide: {
    who: 'Sam',
    ask: 'Do I add ten more?',
    job: { title: 'The nightly job', unit: 'jobs ran', before: { label: 'Before', good: 4 }, after: { label: 'After', good: 9 } },
    options: [{ text: 'Add them.', reply: 'It broke.' }, { text: 'Merge some.', reply: 'It ran.', right: true }, { text: 'Leave it.', reply: 'Six broke.' }],
    walkedIn: 'More is better.',
    leaving: 'Fewer is clearer.',
  },
  prove: ['agentic_coding-26'],
  order: ['bet', 'play', 'decide', 'close', 'sources'],
};

describe('a lesson that the player plays', () => {
  it('marks the current screen, and leads back to an earlier one', async () => {
    mockFetchJson(PLAYED_LESSON);

    const wrapper = await mountLesson(2);

    expect(textsAt(wrapper, '.lesson-head__mark')).toEqual(['Bet', 'Play', 'Decide']);
    expect(textAt(wrapper, '[aria-current="step"]')).toBe('Play');
    expect(hrefAt(wrapper, '.lesson-head__mark a')).toBe('?lesson=tool-selection&step=1&track=ai-assisted-developer');
  });

  // QUIZ-1410.
  it('asks to prove it in three questions, against the belief the player walked in with', async () => {
    const question = { claimId: 'agentic_coding-26', setup: '', question: 'Which tool?', options: ['A', 'B'], answer: 0, explanation: '' };
    mockFetchJson({ ...PLAYED_LESSON, close: undefined, bossFight: { notCovered: 'It does not cover memory.' }, questions: [question] });

    const wrapper = await mountLesson(4);

    const heading = textAt(wrapper, 'h1');
    const beliefLine = textAt(wrapper, '.boss-belief');
    expect(heading).toBe('Prove it in 3 questions');
    expect(beliefLine).toBe('The belief to beat: “More is better.”');
  });

  it('opens an earlier screen from its mark with no page load', async () => {
    mockFetchJson(PLAYED_LESSON);
    const wrapper = await mountLesson(2);

    await wrapper.get('.lesson-head__mark a').trigger('click');
    await flushPromises();

    expect(textAt(wrapper, '.lesson-step-count')).toBe('Step 1 of 5');
  });
});

// QUIZ-1428. The same lesson with the belief as its boss.
describe('a lesson with a boss', () => {
  const question = { claimId: 'agentic_coding-26', setup: '', question: 'Which tool?', options: ['A', 'B'], answer: 0, explanation: '' };
  const BOSS_LESSON = { ...PLAYED_LESSON, close: undefined, questions: [question] };
  const boss = { belief: 'More is better.', leaving: 'Fewer is clearer.', excuses: ['It worked once.'] };

  it('shows the fight in the panel, with no step buttons', async () => {
    mockFetchJson({ ...BOSS_LESSON, boss });

    const wrapper = await mountLesson(4);

    expect(textAt(wrapper, '.fight h1')).toBe('Which tool?');
    expect(wrapper.findAll('h1')).toHaveLength(1);
    expect(wrapper.find('nav[aria-label="Lesson steps"]').exists()).toBe(false);
    expect(wrapper.find('.boss-fight').exists()).toBe(false);
  });

  it('keeps the fight of before without a boss', async () => {
    mockFetchJson(BOSS_LESSON);

    const wrapper = await mountLesson(4);

    expect(wrapper.find('.boss-fight').exists()).toBe(true);
    expect(wrapper.find('.fight').exists()).toBe(false);
  });

  it.each([
    ['.fight-back', 'Step 3 of 5'],
    ['.fight-skip', 'Step 5 of 5'],
  ])('leads from %s to %s', async (control, step) => {
    mockFetchJson({ ...BOSS_LESSON, boss });
    const wrapper = await mountLesson(4);

    await press(wrapper, control);

    expect(textAt(wrapper, '.lesson-step-count')).toBe(step);
  });

  it('shows no fight without a question to ask', async () => {
    mockFetchJson({ ...BOSS_LESSON, boss, questions: [] });

    const wrapper = await mountLesson(4);

    expect(wrapper.find('.fight').exists()).toBe(false);
  });

  it('keeps the fight where the player left it, and standing still', async () => {
    mockFetchJson({ ...BOSS_LESSON, boss });
    const wrapper = await mountLesson(4);
    await wrapper.findAll('.fight-option__radio')[1]!.setValue();
    await press(wrapper, '.fight-force--1');
    await press(wrapper, '.fight-next');
    await press(wrapper, '.fight-leave');
    expect(textAt(wrapper, '.lesson-step-count')).toBe('Step 5 of 5');

    await press(wrapper, '.lesson-step-back');

    expect(textAt(wrapper, '.fight h1')).toBe('Still up.');
    expect(classesAt(wrapper, '.fight')).toContain('fight--settled');
  });

  // A fight of one question: the belief has 2 and the player 3, so a poke wins nothing.
  it.each([
    ['won', 0, 2, 'Gone.'],
    ['lost', 1, 3, 'It got you.'],
  ])('is completed after a fight that was %s', async (_name, pick, force, heading) => {
    mockFetchJson({ ...BOSS_LESSON, boss });
    const wrapper = await mountLesson(4);

    await wrapper.findAll('.fight-option__radio')[pick]!.setValue();
    await press(wrapper, `.fight-force--${force}`);
    await press(wrapper, '.fight-next');

    expect(textAt(wrapper, 'h1')).toBe(heading);
    expect(progressBodies()).toEqual(['{"completed":false,"step":4}', '{"completed":true,"step":4}']);
  });

  // QUIZ-1431. A lesson that is read keeps its note, at the end of the fight.
  const READ_BOSS_LESSON = {
    ...LESSON, close: undefined, boss, questions: [question],
    bossFight: { notCovered: 'This lesson does not cover memory.', seeLessonId: 'agent-memory' },
  };

  it('shows the note of a lesson that is read at the end of the fight, and not before', async () => {
    mockFetchJson(READ_BOSS_LESSON);
    const wrapper = await mountLesson(6);
    expect(wrapper.find('.lesson-not-covered').exists()).toBe(false);

    await wrapper.findAll('.fight-option__radio')[0]!.setValue();
    await press(wrapper, '.fight-force--2');
    await press(wrapper, '.fight-next');

    expect(textAt(wrapper, '.fight .lesson-not-covered')).toBe('This lesson does not cover memory. Read that lesson');
    expect(hrefAt(wrapper, '.lesson-not-covered a')).toBe('?lesson=agent-memory&track=ai-assisted-developer');
    // The accent is navy, like the ground.
    expect(classesAt(wrapper, '.lesson-not-covered a')).not.toContain('text-accent');
  });
});
