import { describe, it, expect, afterEach, vi } from 'vitest';
import { enableAutoUnmount, mount, flushPromises } from '@vue/test-utils';
import RoleTrack from '../../../src/features/role-track/RoleTrack.vue';
import { HOST } from '../../support/api';
import { mockFetchByPath, mockFetchByPathRefusing, mockFetchJson, mockFetchRejected } from '../../support/fetch-stubs';
import { quizRegistry } from '../../../src/quiz-registry/quiz-registry';
import { unbuiltBranchStanding } from '../../fixtures/api.json';
import { setAuth0Hook } from '../../../src/auth';
import { LOGGED_OUT, expiredAuth, fakeAuth } from '../../support/auth';
import { noAuth0Hook } from '../../fixtures/auth.json';
import { noHistoryState } from '../../fixtures/browser.json';
import { classesAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { attemptAt, summaryOf } from '../../support/quiz-attempts';

// The dashboard has its own spec, and its own request. QUIZ-1187.
vi.mock('../../../src/features/learning/LearningDashboard.vue', () => ({
  default: { name: 'LearningDashboard', props: ['hostAddress', 'trackId', 'starting', 'namedLessonId'], emits: ['startQuiz', 'reset'], template: '<div />' },
}));

/**
QUIZ-118. The page draws the role graph the server sends. It computes only
where each branch sits, from the edges, so a track with a new branch needs no
change here.
*/
const rating = (level: number, label: string, progress = 0, threshold = 2400) =>
  ({ level, label, progress, threshold });
const UNPLAYED = rating(0, 'Not started', 0, 0);

const branch = (
  id: string,
  label: string,
  questionerType: string,
  dependsOn: string[] = [],
  reached = UNPLAYED,
  isComplete = false,
) => ({
  id,
  label,
  questionerType,
  dependsOn,
  built: true,
  lessonCount: 0,
  lessonsCompleted: 0,
  rating: reached,
  progress: { progress: reached.progress, complete: isComplete },
});

/**
A branch whose quiz is not built yet: no questioner, so no rating and no progress.
*/
const unbuiltDatabases = (dependsOn: string[] = []) => ({
  id: 'databases',
  label: 'Databases & SQL',
  dependsOn,
  ...unbuiltBranchStanding,
});

const SENIOR = rating(3, 'Senior', 1500);
const SENIOR_CONCURRENCY = branch('concurrency', 'Concurrency', 'concurrency', ['fundamentals'], SENIOR);

const TRACK = {
  id: 'backend-developer',
  label: 'Backend Developer',
  rating: { score: 25, complete: 1, rateable: 3 },
  branches: [
    branch('fundamentals', 'Fundamentals', 'developer'),
    SENIOR_CONCURRENCY,
    unbuiltDatabases(['fundamentals']),
    branch('system-design', 'System Design', 'system-design', ['concurrency', 'databases'], UNPLAYED),
  ],
};

const mountTrack = async () => {
  const wrapper = mount(RoleTrack, { props: { hostAddress: HOST } });
  await flushPromises();
  return wrapper;
};

// A page listens on the window, so one that stays mounted hears the next test.
enableAutoUnmount(afterEach);

afterEach(() => vi.unstubAllGlobals());

/**
QUIZ-1119. The track is a table of contents: each card's heading links to the
branch's lessons, and each topic is a row with one bar a lesson.
*/
const lessonEntry = (id: string, isCompleted: boolean) => ({ id, title: `Lesson ${id}`, completed: isCompleted });
const summary = (correct: number) => summaryOf([attemptAt(correct)]);
const topic = (title: string, lessonCount: number, lessonsCompleted: number, isPassed = false) => ({ title, lessonCount, lessonsCompleted, passed: isPassed, taken: isPassed });

const mountWith = (...branches: object[]) => {
  mockFetchJson({ ...TRACK, branches });
  const mounting = mountTrack();
  return mounting;
};

describe('RoleTrack branch card', () => {
  const CHAIN = {
    ...topic('Chain of Thought', 3, 2, true),
    quiz: summary(7),
    lessons: [lessonEntry('a', true), lessonEntry('b', false), lessonEntry('c', true)],
  };
  const PERSONAS = { ...topic('Personas & Tone', 3, 0), lessons: [lessonEntry('d', false), lessonEntry('e', false), lessonEntry('f', false)] };
  const PROMPTING = {
    ...branch('prompting', 'Prompting', 'prompting'),
    lessonCount: 6,
    lessonsCompleted: 2,
    topics: [CHAIN, PERSONAS],
    nextLesson: { id: 'b', title: 'Lesson b', topic: 'Chain of Thought' },
  };

  it('links the heading of the card to the lessons of its branch', async () => {
    const wrapper = await mountWith(PROMPTING);

    const promptingLink = wrapper.find('#branch-prompting a.branch__link');
    const promptingLinkAttribute = promptingLink.attributes('href');
    expect(promptingLinkAttribute).toBe('?lessons=prompting');
  });

  it('writes the area of a branch with underscores in the link', async () => {
    const agenticCoding = branch('agentic-coding', 'Agents & Tool Use', 'agentic-coding');
    const wrapper = await mountWith(agenticCoding);

    const agenticCodingLink = wrapper.find('#branch-agentic-coding a.branch__link');
    const agenticCodingLinkAttribute = agenticCodingLink.attributes('href');
    expect(agenticCodingLinkAttribute).toBe('?lessons=agentic_coding');
  });

  // QUIZ-994. A branch two tracks share links back to the track it was opened from.
  it('names its own track in the link to the lessons', async () => {
    mockFetchJson({ ...TRACK, branches: [PROMPTING] });
    const wrapper = mount(RoleTrack, { props: { hostAddress: HOST, trackId: 'forward-deployment-engineer' } });
    await flushPromises();

    const promptingLink = wrapper.find('#branch-prompting a.branch__link');
    const promptingLinkAttribute = promptingLink.attributes('href');
    expect(promptingLinkAttribute).toBe('?lessons=prompting&track=forward-deployment-engineer');
  });

  it('holds no link inside another link', async () => {
    const wrapper = await mountWith(PROMPTING);

    const nestedControls = wrapper.findAll('#branch-prompting a a, #branch-prompting a button');
    expect(nestedControls).toHaveLength(0);
  });

  it('draws one bar a lesson, and fills each completed one where it sits', async () => {
    const wrapper = await mountWith(PROMPTING);

    const firstTopicBars = wrapper.findAll('#branch-prompting .branch__topic:first-child .branch__bar');
    const barsDone = firstTopicBars.map(bar => {
      const classes = bar.classes();
      const isDone = classes.includes('branch__bar--done');
      return isDone;
    });
    expect(barsDone).toEqual([true, false, true]);
  });

  it('names each lesson bar and its state for a screen reader', async () => {
    const wrapper = await mountWith(PROMPTING);

    const secondBar = wrapper.findAll('#branch-prompting .branch__bar')[1]!;
    const label = secondBar.attributes('aria-label');
    expect(label).toBe('Lesson b: Not completed');
  });

  it('links each lesson bar to its lesson', async () => {
    const wrapper = await mountWith(PROMPTING);

    const firstBar = wrapper.find('#branch-prompting .branch__bar');
    const href = firstBar.attributes('href');
    expect(href).toBe('?lesson=a');
  });

  it('shows the lesson count, the latest score once taken, and one quiz button a topic', async () => {
    const wrapper = await mountWith(PROMPTING);

    const rows = wrapper.findAll('#branch-prompting .branch__topic-head');
    const shown = rows.map(row => [
      row.find('.branch__topic-count').text(),
      row.findAll('.branch__topic-score').map(score => score.text()),
      row.find('.branch__topic-quiz').text(),
    ]);
    expect(shown).toEqual([['2/3', ['7/10 (70%)'], 'Retake quiz'], ['0/3', [], 'Take quiz']]);
  });

  it('starts a topic quiz from its card row, narrowed to the topic', async () => {
    mockFetchByPath({ '/api/track': { ...TRACK, branches: [PROMPTING] } }, { gameInstanceMade: true, sessionId: 'sitting-3' });
    const wrapper = await mountTrack();

    await wrapper.find('#branch-prompting .branch__topic:nth-child(2) .branch__topic-quiz').trigger('click');
    await flushPromises();

    const startUrl = vi.mocked(fetch).mock.calls.map(call => String(call[0])).find(url => url.includes('questioner_type='));
    const gameCreatedEvents = wrapper.emitted('gameCreated');
    expect([startUrl, gameCreatedEvents]).toEqual([
      expect.stringMatching(/\?questioner_type=prompting&player_id=[^&]+&tags=Personas%20%26%20Tone$/),
      [['sitting-3', 'prompting', undefined, 'Personas & Tone']],
    ]);
  });

  it('names a topic row in full for a screen reader', async () => {
    const wrapper = await mountWith(PROMPTING);

    const topicName = wrapper.find('#branch-prompting .branch__topic-name');
    const label = topicName.attributes('aria-label');
    expect(label).toBe('Chain of thought. 2 of 3 lessons completed. Topic quiz passed, latest score 7 out of 10, 70 percent.');
  });

  // QUIZ-1134.
  it('says the state of each topic in a word', async () => {
    const wrapper = await mountWith(PROMPTING);

    const states = wrapper.findAll('#branch-prompting .branch__topic-state').map(state => state.text());
    expect(states).toEqual(['In progress', 'Not started']);
  });

  it('links each topic to its own section of the chapter', async () => {
    const wrapper = await mountWith(PROMPTING);

    const topicName = wrapper.find('#branch-prompting .branch__topic-name');
    const href = topicName.attributes('href');
    expect(href).toBe('?lessons=prompting#Chain%20of%20Thought');
  });

  it('counts the lessons and the topic quizzes apart', async () => {
    const wrapper = await mountWith(PROMPTING);

    const totals = wrapper.find('#branch-prompting .branch__progress');
    const totalsText = totals.text();
    expect(totalsText).toBe('2/6 lessons · 1/2 topic quizzes');
  });

  it('says lessons are coming soon on a branch with none', async () => {
    const topics = [topic('Chain of Thought', 0, 0)];
    const wrapper = await mountWith({ ...PROMPTING, lessonCount: 0, lessonsCompleted: 0, topics });

    const totals = wrapper.find('#branch-prompting .branch__progress');
    const totalsText = totals.text();
    expect(totalsText).toBe('Lessons coming soon · 0/1 topic quizzes');
  });

  it('offers the whole-branch quiz as one button, with the latest score once taken', async () => {
    const wrapper = await mountWith(PROMPTING, { ...PROMPTING, id: 'agentic-coding', branchQuiz: summary(6) });

    const buttons = wrapper.findAll('.branch__branch-quiz-start').map(button => button.text());
    const scores = wrapper.findAll('.branch__branch-quiz-score').map(score => score.text());
    expect([buttons, scores]).toEqual([['Take the whole-branch quiz', 'Retake the whole-branch quiz'], ['Latest 6/10 (60%)']]);
  });

  it('names the branch in each whole-branch quiz button for a screen reader', async () => {
    const wrapper = await mountWith(PROMPTING, { ...PROMPTING, id: 'agentic-coding', label: 'Agentic Coding', branchQuiz: summary(6) });

    const labels = wrapper.findAll('.branch__branch-quiz-start').map(button => button.attributes('aria-label'));
    expect(labels).toEqual(['Take the whole-branch quiz: Prompting', 'Retake the whole-branch quiz: Agentic Coding']);
  });

  it('draws no topic rows on a branch that sends no topics', async () => {
    const fundamentals = branch('fundamentals', 'Fundamentals', 'developer');
    const wrapper = await mountWith(fundamentals);

    const topicRows = wrapper.findAll('#branch-fundamentals .branch__topic');
    expect(topicRows).toHaveLength(0);
  });

  // QUIZ-1122. The card no longer shows the branch MMR as a percentage.
  it('shows no quiz percentage', async () => {
    const concurrency = branch('concurrency', 'Concurrency', 'concurrency', [], SENIOR);
    const wrapper = await mountWith(concurrency);

    const cardText = wrapper.find('#branch-concurrency').text();
    expect(cardText).not.toContain('Quiz 62%');
  });

  // QUIZ-1120.
  it('names the next lesson on the next-step card', async () => {
    const startedPrompting = { ...PROMPTING, rating: SENIOR };
    const wrapper = await mountWith(startedPrompting);

    const nextLesson = wrapper.find('#branch-prompting .branch__next-lesson');
    const nextLessonText = nextLesson.text();
    const nextLessonHref = nextLesson.attributes('href');
    expect([nextLessonText, nextLessonHref]).toEqual(['Next: Lesson b →', '?lesson=b']);
  });
});

describe('RoleTrack', () => {
  it('asks the server for the backend developer track by default', async () => {
    mockFetchJson(TRACK);
    await mountTrack();

    const trackUrl = `${HOST}/api/track?track=backend-developer&player_id=`;
    const aTrackRequest = expect.stringContaining(trackUrl);
    expect(fetch).toHaveBeenCalledWith(
      aTrackRequest,
    );
  });

  it('names the role in its heading', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const pageText = wrapper.text();
    expect(pageText).toContain('Backend Developer');
  });

  it('draws one node per branch', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const branchCards = wrapper.findAll('.branch');
    expect(branchCards).toHaveLength(TRACK.branches.length);
  });

  it('marks a branch with no bank as unbuilt', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const branchDatabases = wrapper.find('#branch-databases');
    const branchDatabasesClasses = branchDatabases.classes();
    expect(branchDatabasesClasses).toContain('branch--unbuilt');
    const branchDatabasesText = branchDatabases.text();
    expect(branchDatabasesText).toContain('No bank yet');
  });

  it('leaves a branch with a bank undimmed', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const branchFundamentals = wrapper.find('#branch-fundamentals');
    const branchFundamentalsClasses = branchFundamentals.classes();
    expect(branchFundamentalsClasses).not.toContain('branch--unbuilt');
  });

  it('names what a branch comes after, by label rather than by id', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const branchConcurrency = wrapper.find('#branch-concurrency');
    const branchConcurrencyText = branchConcurrency.text();
    expect(branchConcurrencyText).toContain('After Fundamentals');
    const branchSystemDesign = wrapper.find('#branch-system-design');
    const branchSystemDesignText = branchSystemDesign.text();
    expect(branchSystemDesignText)
      .toContain('After Concurrency and Databases & SQL');
  });

  // QUIZ-146: a starting branch names no edge. QUIZ-152: an unfinished branch
  // is not marked complete. QUIZ-668: a branch never sat shows no figure.
  // QUIZ-887: the rung name leaves the track page.
  it.each([
    ['says nothing about what a starting branch comes after', '#branch-fundamentals', 'After'],
    ['leaves an unfinished branch unmarked', '#branch-concurrency', 'Complete'],
    ['shows no progress figure on a branch the player has never started', '#branch-fundamentals', '/'],
    ['names no rung on a branch the player has sat', '#branch-concurrency', 'Senior'],
  ])('%s', async (_name, selector, absent) => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    // A template literal, so the lint does not read `selector` as an array callback.
    const cssSelector = `${selector}`;
    const branchCard = wrapper.find(cssSelector);
    const branchCardText = branchCard.text();
    expect(branchCardText).not.toContain(absent);
  });

  // QUIZ-146. The track is a graph, not a ladder. A single centred line said
  // otherwise, and the "After ..." text it contradicted is the real edge.
  // QUIZ-298 removed the "← All quizzes" button. The track is the page the
  // app opens on, so there is no page behind it to go back to.
  it.each([
    ['draws no connecting line between the rows', '.track-spine'],
    ['offers no way to start a branch with no bank', '#start-branch-databases'],
    ['says nothing about what an unbuilt branch measures', '#branch-databases .branch__measures'],
    ['offers no way back, because there is nothing behind the track', '.track-back'],
  ])('%s', async (_title, selector) => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    // A template literal, so the lint does not read `selector` as an array callback.
    const cssSelector = `${selector}`;
    const absentElement = wrapper.find(cssSelector);
    const absentElementExists = absentElement.exists();
    expect(absentElementExists).toBe(false);
  });

  it('states both parents of a branch that has two', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const branchSystemDesign = wrapper.find('#branch-system-design');
    const branchSystemDesignText = branchSystemDesign.text();
    expect(branchSystemDesignText)
      .toContain('After Concurrency and Databases & SQL');
  });

  // QUIZ-655. The server sends the branches in the recommended order, and the
  // page keeps it. Depth rows put five cards first with nothing to choose by.
  it('lists the branches in one ordered list, in the order the server sends', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const listedBranches = wrapper.findAll('ol.track-list > .branch');
    const listedIds = listedBranches.map(node => {
      const id = node.attributes('id');
      return id;
    });
    expect(listedIds).toEqual([
      'branch-fundamentals',
      'branch-concurrency',
      'branch-databases',
      'branch-system-design',
    ]);
  });

  it('says how many subjects the track has to a player who started, with no lessons', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const trackSubtitle = wrapper.find('.track-subtitle');
    const trackSubtitleText = trackSubtitle.text();
    expect(trackSubtitleText).toBe('4 subjects. Take a quiz on one, then come back for the next.');
  });

  // QUIZ-668. Twelve "Not started" chips repeated one fact on a new player's page.
  it('shows no rating chip on a branch the player has never sat', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const fundamentalsQuiz = wrapper.find('#branch-fundamentals .branch__quiz');
    const fundamentalsQuizExists = fundamentalsQuiz.exists();
    expect(fundamentalsQuizExists).toBe(false);
    const branchFundamentals = wrapper.find('#branch-fundamentals');
    const branchFundamentalsText = branchFundamentals.text();
    expect(branchFundamentalsText).not.toContain('Not started');
  });

  it('puts no rating on a branch with no bank', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const branchDatabases = wrapper.find('#branch-databases');
    const text = branchDatabases.text();
    expect(text).toContain('No bank yet');
    expect(text).not.toContain('Not started');
  });


  it('keeps the track on screen when a sitting will not start', async () => {
    mockFetchByPath({ '/api/track': TRACK }, { bankExhausted: true });
    const wrapper = await mountTrack();

    const startRoleTest = wrapper.find('#start-role-test');
    await startRoleTest.trigger('click');
    await flushPromises();

    const pageText = wrapper.text();
    expect(pageText).toContain('You have answered every question in this quiz.');
    const gameCreatedEvents = wrapper.emitted('gameCreated');
    expect(gameCreatedEvents).toBeUndefined();
    const branchCards = wrapper.findAll('.branch');
    expect(branchCards).toHaveLength(TRACK.branches.length);
  });

  it('says what a built branch measures, from the registry', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const concurrency = quizRegistry.find(quiz => quiz.questionerType === 'concurrency')!;
    const branchConcurrency = wrapper.find('#branch-concurrency');
    const branchConcurrencyText = branchConcurrency.text();
    expect(branchConcurrencyText).toContain(concurrency.description);
  });


  it('shows one score for the role, with the coverage beside it', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const trackScore = wrapper.find('.track-score');
    const trackScoreText = trackScore.text();
    expect(trackScoreText).toContain('25');
    expect(trackScoreText).toContain('1 of 3 branches complete');
  });

  // QUIZ-666. A bare "/ 100" did not say what the number counts.
  it('labels the score as progress on the role, in one paragraph', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const trackScore = wrapper.find('.track-score');
    expect(trackScore.element.tagName).toBe('P');
    const trackScoreOf = wrapper.find('.track-score__of');
    const trackScoreOfText = trackScoreOf.text();
    expect(trackScoreOfText).toBe('/ 100 progress on the role');
  });

  // QUIZ-671. Two open tracks looked the same in the tab bar.
  it('names the track in the browser tab', async () => {
    mockFetchJson(TRACK);
    await mountTrack();

    expect(document.title).toBe('Backend Developer · Developer Quizzes');
  });

  it('gives the plain title back when the track closes', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    wrapper.unmount();

    expect(document.title).toBe('Developer Quizzes');
  });

  // QUIZ-152. Complete is said in words, so it does not depend on the reader
  // separating one border colour from another.
  it('says a finished branch is complete, in words', async () => {
    const staff = rating(4, 'Staff', 2400);
    const finishedConcurrency = branch('concurrency', 'Concurrency', 'concurrency', [], staff, true);
    mockFetchJson({ ...TRACK, branches: [finishedConcurrency] });
    const wrapper = await mountTrack();

    const branchConcurrency = wrapper.find('#branch-concurrency');
    const branchConcurrencyText = branchConcurrency.text();
    expect(branchConcurrencyText).toContain('Complete');
    const branchConcurrencyClasses = branchConcurrency.classes();
    expect(branchConcurrencyClasses).toContain('branch--complete');
  });

  // The rate a player answers correctly at is deliberately absent here. It
  // describes a sitting on the results screen; on a roadmap card it becomes a
  // label attached to a person.
  it('shows no correctness rate anywhere on the track', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const pageText = wrapper.text();
    expect(pageText).not.toContain('% correct');
  });

  it('reports a track it could not load, and offers the reader a retry', async () => {
    mockFetchRejected();
    const wrapper = await mountTrack();

    const pageText = wrapper.text();
    expect(pageText).toContain('Failed to load the track.');
    const errorDismiss = wrapper.find('.error-dismiss');
    const errorDismissExists = errorDismiss.exists();
    expect(errorDismissExists).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// The next step — QUIZ-656
// ---------------------------------------------------------------------------

const nextSteps = (wrapper: Awaited<ReturnType<typeof mountTrack>>) => {
  const nextBranches = wrapper.findAll('.branch--next');
  const nextIds = nextBranches.map(node => {
    const id = node.attributes('id');
    return id;
  });
  return nextIds;
};

describe('RoleTrack – the next step', () => {
  const STAFF = rating(4, 'Staff', 2400);

  it('marks no next step before the player has a rung', async () => {
    const fundamentals = branch('fundamentals', 'Fundamentals', 'developer');
    mockFetchJson({ ...TRACK, branches: [fundamentals] });
    const wrapper = await mountTrack();

    const nextStepIds = nextSteps(wrapper);
    expect(nextStepIds).toEqual([]);
  });

  // QUIZ-1141.
  it('marks a next step once the player has completed a lesson, with no rung', async () => {
    const fundamentals = { ...branch('fundamentals', 'Fundamentals', 'developer'), lessonCount: 5, lessonsCompleted: 1, nextLesson: { id: 'b', title: 'Lesson b', topic: 'Basics' } };
    mockFetchJson({ ...TRACK, branches: [fundamentals] });
    const wrapper = await mountTrack();

    const nextStepIds = nextSteps(wrapper);
    const nextLesson = wrapper.find('#branch-fundamentals .branch__next-lesson').text();
    expect([nextStepIds, nextLesson]).toEqual([['branch-fundamentals'], 'Next: Lesson b →']);
  });

  it('marks the first built branch not complete, in words, once the player has a rung', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const nextStepIds = nextSteps(wrapper);
    expect(nextStepIds).toEqual(['branch-fundamentals']);
    const fundamentalsNext = wrapper.find('#branch-fundamentals .branch__next');
    const fundamentalsNextText = fundamentalsNext.text();
    expect(fundamentalsNextText).toBe('Next step');
  });

  it('passes over a complete branch and a branch with no bank', async () => {
    const branches = [
      branch('concurrency', 'Concurrency', 'concurrency', [], STAFF, true),
      unbuiltDatabases(),
      branch('system-design', 'System Design', 'system-design'),
    ];
    mockFetchJson({ ...TRACK, branches });
    const wrapper = await mountTrack();

    const nextStepIds = nextSteps(wrapper);
    expect(nextStepIds).toEqual(['branch-system-design']);
  });

  it('marks no next step when every branch is complete', async () => {
    const completeConcurrency = branch('concurrency', 'Concurrency', 'concurrency', [], STAFF, true);
    mockFetchJson({ ...TRACK, branches: [completeConcurrency] });
    const wrapper = await mountTrack();

    const nextStepIds = nextSteps(wrapper);
    expect(nextStepIds).toEqual([]);
    const pageText = wrapper.text();
    expect(pageText).not.toContain('Next step');
  });
});

// QUIZ-1396.
describe('RoleTrack and its open subject', () => {
  const FIRST = { ...branch('fundamentals', 'Fundamentals', 'developer'), lessonCount: 5, nextLesson: { id: 'a', title: 'Lesson a', topic: 'Basics' } };
  const SECOND = branch('concurrency', 'Concurrency', 'concurrency');
  const COMPLETE = branch('concurrency', 'Concurrency', 'concurrency', [], rating(4, 'Staff', 2400), true);

  it.each([
    ['a new player the first subject with a quiz', [unbuiltDatabases(), FIRST, SECOND], ['Fundamentals', '5 lessons']],
    ['a player who read a lesson in it the same subject', [{ ...FIRST, lessonsCompleted: 1 }, SECOND], ['Fundamentals', 'Next step · 1 of 5 lessons']],
    ['a player who finished one subject the next', [COMPLETE, FIRST], ['Fundamentals', 'Next step · 5 lessons']],
    ['a player who finished every subject the first', [COMPLETE], ['Concurrency', 'Quizzes only for now']],
  ])('shows %s', async (_name, branches, expected) => {
    const wrapper = await mountWith(...branches);

    const name = textAt(wrapper, '#featured h2');
    const status = textAt(wrapper, '.featured__status');
    expect([name, status]).toEqual(expected);
  });

  it('has one filled button', async () => {
    const wrapper = await mountWith(FIRST, SECOND);

    const filled = textsAt(wrapper, '.app-button--primary');
    expect(filled).toEqual(['Start']);
  });

  it('tells the dashboard which lesson the panel names', async () => {
    const wrapper = await mountWith(FIRST, SECOND);

    const namedLessonId = wrapper.findComponent({ name: 'LearningDashboard' }).props('namedLessonId');
    expect(namedLessonId).toBe('a');
  });

  it('starts the whole-branch quiz of the open subject', async () => {
    mockFetchByPath({ '/api/track': { ...TRACK, branches: [FIRST] } }, { gameInstanceMade: true, sessionId: 'sitting-4' });
    const wrapper = await mountTrack();
    await wrapper.get('.featured__quiz').trigger('click');
    await flushPromises();

    const created = wrapper.emitted('gameCreated');
    expect(created).toEqual([['sitting-4', 'developer', undefined, undefined]]);
  });
});

// ---------------------------------------------------------------------------
// The whole-role test — QUIZ-132
// ---------------------------------------------------------------------------

// QUIZ-1123. The role measures, each apart, added up over every branch.
describe('RoleTrack role counts', () => {
  const CHAIN = { ...topic('Chain of Thought', 3, 3, true), quiz: summary(8) };
  const PERSONAS = { ...topic('Personas & Tone', 2, 1), taken: true, quiz: summary(4) };
  const PROMPTING = {
    ...branch('prompting', 'Prompting', 'prompting', [], SENIOR, true),
    lessonCount: 5,
    lessonsCompleted: 4,
    topics: [CHAIN, PERSONAS],
    branchQuiz: summary(6),
  };
  const AGENTS = { ...branch('agentic-coding', 'Agents', 'agentic-coding'), lessonCount: 3, lessonsCompleted: 1, topics: [topic('Loops', 3, 1)] };

  it('shows lessons, topics, quizzes and branches as four counts', async () => {
    const wrapper = await mountWith(PROMPTING, AGENTS, unbuiltDatabases());

    const counts = wrapper.findAll('.track-count').map(count => count.text());
    expect(counts).toEqual(['Lessons5/8', 'Topics complete1/3', 'Quizzes taken3/5', 'Branches complete1/2']);
  });

  it('says how the role score is calculated', async () => {
    const wrapper = await mountWith(PROMPTING);

    const formula = wrapper.find('.track-score__formula p').text();
    expect(formula).toBe('The progress you earned in each branch quiz, added up, as a share of the progress that completes every branch. Lessons do not change it.');
  });
});

// QUIZ-1187.
describe('RoleTrack and the dashboard', () => {
  const NEW_PLAYER = { ...TRACK, rating: { score: 0, complete: 0, rateable: 3 }, branches: [branch('fundamentals', 'Fundamentals', 'developer')] };

  it('tells a new player what the page is for', async () => {
    const lessonCounts = [36, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26];
    const branches = lessonCounts.map((lessonCount, index) => ({ ...NEW_PLAYER.branches[0], id: `subject-${index}`, lessonCount }));
    mockFetchJson({ ...NEW_PLAYER, branches });
    const wrapper = await mountTrack();

    const subtitle = textAt(wrapper, '.track-subtitle');
    expect(subtitle).toBe('12 subjects and 322 short lessons. Read one, take a quiz on it, then come back for the next.');
  });

  it('counts one subject and one lesson in the singular', async () => {
    const wrapper = await mountWith({ ...branch('fundamentals', 'Fundamentals', 'developer'), lessonCount: 1 });

    const subtitle = textAt(wrapper, '.track-subtitle');
    expect(subtitle).toBe('1 subject and 1 short lesson. Read one, take a quiz on it, then come back for the next.');
  });

  it('shows a new player no row of zeros', async () => {
    mockFetchJson(NEW_PLAYER);
    const wrapper = await mountTrack();

    const zeros = wrapper.findAll('.track-count, .track-score');
    expect(zeros).toHaveLength(0);
  });

  it.each([
    ['a new player', NEW_PLAYER],
    ['a returning player', TRACK],
  ])('keeps the role test secondary for %s', async (_name, track) => {
    mockFetchJson(track);
    const wrapper = await mountTrack();

    const classes = classesAt(wrapper, '#start-role-test');
    expect(classes).toContain('app-button--secondary');
  });

  it('puts the score of a returning player below the subjects', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const scoreAfterSubjects = wrapper.findAll('.track-list ~ .track-progress .track-score');
    const heading = textAt(wrapper, '.track-progress h2');
    expect(scoreAfterSubjects).toHaveLength(1);
    expect(heading).toBe('Your progress');
  });

  it('starts the topic quiz that the dashboard asks for', async () => {
    mockFetchByPath({ '/api/track': NEW_PLAYER }, { gameInstanceMade: true, sessionId: 'session-9' });
    const wrapper = await mountTrack();
    wrapper.findComponent({ name: 'LearningDashboard' }).vm.$emit('startQuiz', 'prompting', 'Chain of Thought');
    await flushPromises();

    const created = wrapper.emitted('gameCreated');
    const address = String(vi.mocked(fetch).mock.lastCall?.[0]);
    expect(created).toEqual([['session-9', 'prompting', undefined, 'Chain of Thought']]);
    expect(address).toContain('questioner_type=prompting');
    expect(address).toContain('tags=Chain%20of%20Thought');
  });

  it('reads the track again when the Back button restores the page', async () => {
    mockFetchJson(NEW_PLAYER);
    await mountTrack();
    const restored = Object.assign(new Event('pageshow'), { persisted: true });
    globalThis.dispatchEvent(restored);
    await flushPromises();

    expect(fetch).toHaveBeenCalledTimes(2);
  });
});

describe('RoleTrack – the 10-question role test', () => {
  // QUIZ-1125. The role test keeps its own history, apart from every branch quiz.
  it('shows the latest score of a taken role test', async () => {
    const roleAttempt = { correct: 6, total: 10, finishedAt: '2026-12-19T09:12:00.000Z' };
    mockFetchJson({ ...TRACK, roleTest: { attempts: 1, latest: roleAttempt, best: roleAttempt, history: [roleAttempt] } });
    const wrapper = await mountTrack();

    const latest = wrapper.find('.track-test__status .quiz-status__latest');
    const latestText = latest.text();
    expect(latestText).toBe('6/10 (60%) latest');
  });

  it('shows no role test status before the test is taken', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const status = wrapper.find('.track-test__status');
    const statusShown = status.exists();
    expect(statusShown).toBe(false);
  });

  it('offers the test above the branch graph', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const startRoleTest = wrapper.find('#start-role-test');
    const startRoleTestText = startRoleTest.text();
    expect(startRoleTestText).toBe('Take the 10-question test');
  });

  it('says an account is not needed to sit it', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const pageText = wrapper.text();
    expect(pageText).toContain('No account needed');
  });

  it('starts the backend-developer sitting when it is clicked', async () => {
    mockFetchByPath({ '/api/track': TRACK }, { gameInstanceMade: true, sessionId: 'sitting-9' });
    const wrapper = await mountTrack();

    const startRoleTest = wrapper.find('#start-role-test');
    await startRoleTest.trigger('click');
    await flushPromises();

    const gameCreatedEvents = wrapper.emitted('gameCreated');
    expect(gameCreatedEvents).toEqual([['sitting-9', 'backend-developer', undefined, undefined]]);
  });

  it('does not offer the test while the track is still loading', () => {
    mockFetchJson(TRACK);
    const wrapper = mount(RoleTrack, { props: { hostAddress: HOST } });

    const startRoleTest = wrapper.find('#start-role-test');
    const startRoleTestExists = startRoleTest.exists();
    expect(startRoleTestExists).toBe(false);
  });

  it('does not offer the test when the track failed to load', async () => {
    mockFetchRejected();
    const wrapper = await mountTrack();

    const startRoleTest = wrapper.find('#start-role-test');
    const startRoleTestExists = startRoleTest.exists();
    expect(startRoleTestExists).toBe(false);
  });
  // QUIZ-162. One bank's tag would narrow the role test to that branch.
  it('sends the whole-role test no tags', async () => {
    mockFetchByPath({ '/api/track': TRACK }, { gameInstanceMade: true, sessionId: 'sitting-3' });
    const wrapper = await mountTrack();

    const startRoleTest = wrapper.find('#start-role-test');
    await startRoleTest.trigger('click');
    await flushPromises();

    const fetchMock = vi.mocked(fetch);
    const aTaggedRequest = expect.stringContaining('tags=');
    expect(fetchMock).not.toHaveBeenCalledWith(aTaggedRequest);
  });
});

// QUIZ-953. Billing is on and the player has no subscription.
describe('RoleTrack with billing on', () => {
  const LOCKED_TRACK = {
    ...TRACK,
    billing: { enabled: true, subscribed: false },
    branches: [branch('fundamentals', 'Fundamentals', 'developer'), { ...SENIOR_CONCURRENCY, locked: true }],
  };

  it('marks a locked branch in words', async () => {
    mockFetchJson(LOCKED_TRACK);

    const wrapper = await mountTrack();

    const chipText = wrapper.get('#branch-concurrency .chip').text();
    expect(chipText).toBe('Subscribers only');
  });

  it('says that the login page did not open when no Auth0 tenant is set', async () => {
    mockFetchJson(LOCKED_TRACK);
    const wrapper = await mountTrack();

    await wrapper.get('#subscribe').trigger('click');
    await flushPromises();

    const errorText = wrapper.get('.error-banner span').text();
    expect(errorText).toBe('The login page did not open. Try again.');
  });

  it('asks a logged-out player to log in to subscribe', async () => {
    mockFetchJson(LOCKED_TRACK);

    const wrapper = await mountTrack();

    const buttonText = wrapper.get('#subscribe').text();
    expect(buttonText).toBe('Log in to subscribe');
  });
});

// QUIZ-953. The page shows a login, but Auth0 gives no token for it.

describe('RoleTrack with an expired login', () => {
  const BILLED_TRACK = { ...TRACK, billing: { enabled: true, subscribed: false } };

  afterEach(() => setAuth0Hook(noAuth0Hook));

  it('says on load that the login expired', async () => {
    setAuth0Hook(expiredAuth);
    mockFetchJson(BILLED_TRACK);

    const wrapper = await mountTrack();

    const errorText = wrapper.get('.error-banner span').text();
    expect(errorText).toBe('Your login expired. Log in again to continue.');
  });

  it('says nothing about the login when billing is off', async () => {
    setAuth0Hook(expiredAuth);
    mockFetchJson({ ...TRACK, billing: { enabled: false, subscribed: false } });

    const wrapper = await mountTrack();

    const banner = wrapper.find('.error-banner');
    expect(banner.exists()).toBe(false);
  });

  it('does not start a login on load', async () => {
    const auth = expiredAuth();
    setAuth0Hook(() => auth);
    mockFetchJson(BILLED_TRACK);

    await mountTrack();

    expect(auth.loginWithRedirect).not.toHaveBeenCalled();
  });

  it('turns the button back on when the login does not start', async () => {
    const auth = expiredAuth();
    vi.mocked(auth.loginWithRedirect).mockRejectedValue(new Error('bad configuration'));
    setAuth0Hook(() => auth);
    mockFetchJson(BILLED_TRACK);
    const wrapper = await mountTrack();

    await wrapper.get('#log-in-again').trigger('click');
    await flushPromises();

    // QUIZ-1008. The button only comes back on after a login that started.
    expect(auth.loginWithRedirect).toHaveBeenCalledOnce();
    const button = wrapper.get('#log-in-again');
    expect([button.text(), button.attributes('disabled')]).toEqual(['Log in again', undefined]);
  });

  it('says that the login page did not open', async () => {
    const auth = expiredAuth();
    vi.mocked(auth.loginWithRedirect).mockRejectedValue(new Error('bad configuration'));
    setAuth0Hook(() => auth);
    mockFetchJson(BILLED_TRACK);
    const wrapper = await mountTrack();

    await wrapper.get('#log-in-again').trigger('click');
    await flushPromises();

    const errorText = wrapper.get('.error-banner span').text();
    expect(errorText).toBe('The login page did not open. Try again.');
  });

  it('starts a new login', async () => {
    const auth = expiredAuth();
    setAuth0Hook(() => auth);
    mockFetchJson(BILLED_TRACK);
    const wrapper = await mountTrack();

    await wrapper.get('#log-in-again').trigger('click');
    await flushPromises();

    expect(auth.loginWithRedirect).toHaveBeenCalledTimes(1);
  });

  // QUIZ-1008. The page loaded with a token, and the token failed later.
  it('says that the login expired when the token fails at the click', async () => {
    const getAccessTokenSilently = vi.fn();
    getAccessTokenSilently.mockResolvedValueOnce('a-token').mockRejectedValue(new Error('login_required'));
    setAuth0Hook(() => fakeAuth({ getAccessTokenSilently }));
    mockFetchJson(BILLED_TRACK);
    const wrapper = await mountTrack();

    await wrapper.get('#subscribe').trigger('click');
    await flushPromises();

    const errorText = wrapper.get('.error-banner span').text();
    expect(errorText).toBe('Your login expired. Log in again to continue.');
  });

  it('shows no price to a player whose login expired', async () => {
    setAuth0Hook(expiredAuth);
    mockFetchJson(BILLED_TRACK);

    const wrapper = await mountTrack();

    const billingText = wrapper.get('.track-billing').text();
    expect(billingText).toBe('Log in again');
  });
});

// QUIZ-964. Stripe sends the payer back with ?checkout=success.
describe('RoleTrack after a Checkout', () => {
  const BILLED_TRACK = { ...TRACK, billing: { enabled: true, subscribed: true } };

  afterEach(() => globalThis.history.replaceState(noHistoryState, '', '/'));

  // QUIZ-1008.
  it('says that the payment was received', async () => {
    globalThis.history.replaceState(noHistoryState, '', '/?track=backend-developer&checkout=success');
    mockFetchJson(BILLED_TRACK);

    const wrapper = await mountTrack();

    const note = wrapper.get('.track-billing__note[role="status"]').text();
    expect(note).toBe('Payment received. If a branch still shows as locked, reload the page in a moment.');
  });

  it('removes the checkout parameter from the address', async () => {
    globalThis.history.replaceState(noHistoryState, '', '/?track=backend-developer&checkout=success');
    mockFetchJson(BILLED_TRACK);

    await mountTrack();

    expect(globalThis.location.search).toBe('?track=backend-developer');
  });

  it('does not say again that the payment was received', async () => {
    globalThis.history.replaceState(noHistoryState, '', '/?track=backend-developer&checkout=success');
    mockFetchJson(BILLED_TRACK);
    const first = await mountTrack();
    first.unmount();

    const remounted = await mountTrack();

    const notices = remounted.findAll('.track-billing__note[role="status"]');
    expect(notices).toHaveLength(0);
  });
});

// QUIZ-965. The paid path for a logged-in player.
describe('RoleTrack for a logged-in player', () => {
  const OPEN_TRACK = { ...TRACK, billing: { enabled: true, subscribed: false } };
  const PAID_TRACK = { ...TRACK, billing: { enabled: true, subscribed: true } };
  const PAYMENT_DUE_TRACK = { ...TRACK, billing: { enabled: true, subscribed: false, paymentDue: true } };

  afterEach(() => setAuth0Hook(noAuth0Hook));

  it('offers Manage subscription to a subscriber', async () => {
    setAuth0Hook(() => fakeAuth());
    mockFetchJson(PAID_TRACK);

    const wrapper = await mountTrack();

    const label = wrapper.get('#manage-subscription').text();
    expect(label).toBe('Manage subscription');
  });

  it('offers Manage subscription to a player whose payment failed', async () => {
    setAuth0Hook(() => fakeAuth());
    mockFetchJson(PAYMENT_DUE_TRACK);

    const wrapper = await mountTrack();

    const label = wrapper.get('#manage-subscription').text();
    expect(label).toBe('Manage subscription');
  });

  it('tells a player whose payment failed to update the card', async () => {
    setAuth0Hook(() => fakeAuth());
    mockFetchJson(PAYMENT_DUE_TRACK);

    const wrapper = await mountTrack();

    const note = wrapper.get('.track-billing__note[role="status"]').text();
    expect(note).toBe('Your last payment failed. Update your card to open the paid branches again.');
  });

  it('offers Subscribe to a player who is not subscribed', async () => {
    setAuth0Hook(() => fakeAuth());
    mockFetchJson(OPEN_TRACK);

    const wrapper = await mountTrack();

    const label = wrapper.get('#subscribe').text();
    expect(label).toBe('Subscribe');
  });

  it('goes to the Checkout page', async () => {
    setAuth0Hook(() => fakeAuth());
    mockFetchByPath({ '/api/checkout': { url: 'https://checkout.stripe.test/session' } }, OPEN_TRACK);
    const assign = vi.fn();
    vi.stubGlobal('location', { search: '', href: 'http://localhost:3000/', assign });
    const wrapper = await mountTrack();

    await wrapper.get('#subscribe').trigger('click');
    await flushPromises();

    expect(assign).toHaveBeenCalledWith('https://checkout.stripe.test/session');
  });

  // QUIZ-1004. The webhook landed after the page loaded.
  it('tells a player who already pays to reload the page', async () => {
    setAuth0Hook(() => fakeAuth());
    mockFetchByPathRefusing({}, OPEN_TRACK, '/api/checkout', 409);
    const wrapper = await mountTrack();

    await wrapper.get('#subscribe').trigger('click');
    await flushPromises();

    const errorText = wrapper.get('.error-banner span').text();
    expect(errorText).toBe('You already have a subscription. Reload the page to manage it.');
  });

  it('says that the billing page did not open', async () => {
    setAuth0Hook(() => fakeAuth());
    mockFetchByPath({ '/api/checkout': {} }, OPEN_TRACK);
    const wrapper = await mountTrack();

    await wrapper.get('#subscribe').trigger('click');
    await flushPromises();

    const errorText = wrapper.get('.error-banner span').text();
    expect(errorText).toBe('The billing page did not open. Try again.');
  });
});

// QUIZ-966. A logged-out player whose login does not start.
describe('RoleTrack for a logged-out player', () => {
  afterEach(() => setAuth0Hook(noAuth0Hook));

  it('says that the login page did not open', async () => {
    const auth = fakeAuth(LOGGED_OUT);
    vi.mocked(auth.loginWithRedirect).mockRejectedValue(new Error('bad configuration'));
    setAuth0Hook(() => auth);
    mockFetchJson({ ...TRACK, billing: { enabled: true, subscribed: false } });
    const wrapper = await mountTrack();

    await wrapper.get('#subscribe').trigger('click');
    await flushPromises();

    const errorText = wrapper.get('.error-banner span').text();
    expect(errorText).toBe('The login page did not open. Try again.');
  });
});
