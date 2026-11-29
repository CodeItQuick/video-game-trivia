import { describe, it, expect, afterEach, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import RoleTrack from '../../../src/features/role-track/RoleTrack.vue';
import { HOST } from '../../support/api';
import { mockFetchByPath, mockFetchJson, mockFetchRejected } from '../../support/fetch-stubs';
import { quizRegistry } from '../../../src/quiz-registry/quiz-registry';
import { unbuiltBranchStanding } from '../../fixtures/api.json';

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
) => ({
  id,
  label,
  questionerType,
  dependsOn,
  built: true,
  lessonCount: 0,
  lessonsCompleted: 0,
  rating: reached,
  progress: { progress: reached.progress, complete: reached.progress >= reached.threshold && reached.threshold > 0 },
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

const TRACK = {
  id: 'backend-developer',
  label: 'Backend Developer',
  rating: { score: 25, complete: 1, rateable: 3 },
  branches: [
    branch('fundamentals', 'Fundamentals', 'developer'),
    branch('concurrency', 'Concurrency', 'concurrency', ['fundamentals'], rating(3, 'Senior', 1500)),
    unbuiltDatabases(['fundamentals']),
    branch('system-design', 'System Design', 'system-design', ['concurrency', 'databases'], UNPLAYED),
  ],
};

const mountTrack = async () => {
  const wrapper = mount(RoleTrack, { props: { hostAddress: HOST } });
  await flushPromises();
  return wrapper;
};

afterEach(() => vi.unstubAllGlobals());

/**
QUIZ-888. The track is a table of contents: each card is one link to the
branch's lessons, with a bar of its topics and one line of progress.
*/
const topic = (title: string, lessonCount: number, lessonsCompleted: number, isPassed = false) => ({ title, lessonCount, lessonsCompleted, passed: isPassed });

const mountWith = (...branches: object[]) => {
  mockFetchJson({ ...TRACK, branches });
  return mountTrack();
};

describe('RoleTrack branch card', () => {
  const PROMPTING = {
    ...branch('prompting', 'Prompting', 'prompting'),
    lessonCount: 9,
    lessonsCompleted: 6,
    topics: [topic('Chain of Thought', 3, 3, true), topic('Personas & Tone', 3, 0), topic('Few-Shot Examples', 3, 3, true)],
  };

  it('links the whole card to the lessons of its branch', async () => {
    const wrapper = await mountWith(PROMPTING);

    expect(wrapper.find('#branch-prompting a.branch__link').attributes('href')).toBe('?lessons=prompting');
  });

  it('writes the area of a branch with underscores in the link', async () => {
    const wrapper = await mountWith(branch('agentic-coding', 'Agents & Tool Use', 'agentic-coding'));

    expect(wrapper.find('#branch-agentic-coding a.branch__link').attributes('href')).toBe('?lessons=agentic_coding');
  });

  it('holds no button or link inside the card link', async () => {
    const wrapper = await mountWith(PROMPTING);

    expect(wrapper.findAll('#branch-prompting a.branch__link a, #branch-prompting a.branch__link button')).toHaveLength(0);
  });

  it('draws one segment a topic, and fills the done ones where they sit', async () => {
    const wrapper = await mountWith(PROMPTING);

    expect(wrapper.findAll('#branch-prompting .branch__segment').map(segment => segment.classes().includes('branch__segment--done')))
      .toEqual([true, false, true]);
  });

  it('counts the topics done', async () => {
    const wrapper = await mountWith(PROMPTING);

    expect(wrapper.find('#branch-prompting .branch__topics-done').text()).toBe('2 of 3 topics done');
  });

  it('counts the lessons completed', async () => {
    const wrapper = await mountWith(PROMPTING);

    expect(wrapper.find('#branch-prompting .branch__progress').text()).toBe('Lessons 6 of 9');
  });

  it('says lessons are coming soon on a branch with none', async () => {
    const wrapper = await mountWith({ ...PROMPTING, lessonCount: 0, lessonsCompleted: 0, topics: [topic('Chain of Thought', 0, 0)] });

    expect(wrapper.find('#branch-prompting .branch__progress').text()).toBe('Lessons coming soon');
  });

  // QUIZ-890. Lessons alone do not finish a topic: its quiz must be passed too.
  it('marks no topic done whose lessons are complete and whose quiz is not passed', async () => {
    const wrapper = await mountWith({ ...PROMPTING, topics: [topic('Chain of Thought', 3, 3)] });

    expect(wrapper.find('#branch-prompting .branch__topics-done').text()).toBe('0 of 1 topics done');
  });

  it('marks a topic with no lessons done once its quiz is passed', async () => {
    const wrapper = await mountWith({ ...PROMPTING, lessonCount: 0, lessonsCompleted: 0, topics: [topic('Chain of Thought', 0, 0, true)] });

    expect(wrapper.find('#branch-prompting .branch__topics-done').text()).toBe('1 of 1 topics done');
  });

  it('marks no topic done that has no lessons yet', async () => {
    const wrapper = await mountWith({ ...PROMPTING, lessonCount: 0, lessonsCompleted: 0, topics: [topic('Chain of Thought', 0, 0)] });

    expect(wrapper.find('#branch-prompting .branch__topics-done').text()).toBe('0 of 1 topics done');
  });

  it('draws no bar on a branch that sends no topics', async () => {
    const wrapper = await mountWith(branch('fundamentals', 'Fundamentals', 'developer'));

    expect(wrapper.find('#branch-fundamentals .branch__bar').exists()).toBe(false);
  });
});

describe('RoleTrack', () => {
  it('asks the server for the backend developer track by default', async () => {
    mockFetchJson(TRACK);
    await mountTrack();

    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining(`${HOST}/api/track?track=backend-developer&player_id=`),
    );
  });

  it('names the role in its heading', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.text()).toContain('Backend Developer');
  });

  it('draws one node per branch', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.findAll('.branch')).toHaveLength(TRACK.branches.length);
  });

  it('marks a branch with no bank as unbuilt', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-databases').classes()).toContain('branch--unbuilt');
    expect(wrapper.find('#branch-databases').text()).toContain('No bank yet');
  });

  it('leaves a branch with a bank undimmed', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-fundamentals').classes()).not.toContain('branch--unbuilt');
  });

  it('names what a branch comes after, by label rather than by id', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-concurrency').text()).toContain('After Fundamentals');
    expect(wrapper.find('#branch-system-design').text())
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

    expect(wrapper.find(`${selector}`).text()).not.toContain(absent);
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
    expect(wrapper.find(`${selector}`).exists()).toBe(false);
  });

  it('states both parents of a branch that has two', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-system-design').text())
      .toContain('After Concurrency and Databases & SQL');
  });

  // QUIZ-655. The server sends the branches in the recommended order, and the
  // page keeps it. Depth rows put five cards first with nothing to choose by.
  it('lists the branches in one ordered list, in the order the server sends', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.findAll('ol.track-list > .branch').map(node => node.attributes('id'))).toEqual([
      'branch-fundamentals',
      'branch-concurrency',
      'branch-databases',
      'branch-system-design',
    ]);
  });

  it('says the order is a recommendation', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('.track-subtitle').text()).toBe('Every branch of the role, in a recommended order. Each one tests what you know of one subject.');
  });

  // QUIZ-668. Twelve "Not started" chips repeated one fact on a new player's page.
  it('shows no rating chip on a branch the player has never sat', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-fundamentals .branch__quiz').exists()).toBe(false);
    expect(wrapper.find('#branch-fundamentals').text()).not.toContain('Not started');
  });

  it('puts no rating on a branch with no bank', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const text = wrapper.find('#branch-databases').text();
    expect(text).toContain('No bank yet');
    expect(text).not.toContain('Not started');
  });


  it('keeps the track on screen when a sitting will not start', async () => {
    mockFetchByPath({ '/api/track': TRACK }, { bankExhausted: true });
    const wrapper = await mountTrack();

    await wrapper.find('#start-role-test').trigger('click');
    await flushPromises();

    expect(wrapper.text()).toContain('You have answered every question in this quiz.');
    expect(wrapper.emitted('gameCreated')).toBeUndefined();
    expect(wrapper.findAll('.branch')).toHaveLength(TRACK.branches.length);
  });

  it('says what a built branch measures, from the registry', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const concurrency = quizRegistry.find(quiz => quiz.questionerType === 'concurrency')!;
    expect(wrapper.find('#branch-concurrency').text()).toContain(concurrency.description);
  });


  it('shows one score for the role, with the coverage beside it', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('.track-score').text()).toContain('25');
    expect(wrapper.find('.track-score').text()).toContain('1 of 3 branches complete');
  });

  // QUIZ-666. A bare "/ 100" did not say what the number counts.
  it('labels the score as progress on the role, in one paragraph', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('.track-score').element.tagName).toBe('P');
    expect(wrapper.find('.track-score__of').text()).toBe('/ 100 progress on the role');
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
    mockFetchJson({
      ...TRACK,
      branches: [branch('concurrency', 'Concurrency', 'concurrency', [], rating(4, 'Staff', 2400))],
    });
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-concurrency').text()).toContain('Complete');
    expect(wrapper.find('#branch-concurrency').classes()).toContain('branch--complete');
  });

  // QUIZ-151. The rung says how far along the branch the player is, against the
  // threshold that completes it.
  // QUIZ-887. 1500 of 2400 is 62.5%, and the figure rounds down.
  it('shows how far into the branch quiz the player is, as a percentage', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-concurrency .branch__quiz').text()).toBe('· Quiz 62%');
  });

  it('caps the quiz percentage at 100', async () => {
    mockFetchJson({
      ...TRACK,
      branches: [branch('concurrency', 'Concurrency', 'concurrency', [], rating(4, 'Staff', 2600))],
    });
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-concurrency .branch__quiz').text()).toBe('· Quiz 100%');
  });

  // The rate a player answers correctly at is deliberately absent here. It
  // describes a sitting on the results screen; on a roadmap card it becomes a
  // label attached to a person.
  it('shows no correctness rate anywhere on the track', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.text()).not.toContain('% correct');
  });

  it('reports a track it could not load, and offers the reader a retry', async () => {
    mockFetchRejected();
    const wrapper = await mountTrack();

    expect(wrapper.text()).toContain('Failed to load the track.');
    expect(wrapper.find('.error-dismiss').exists()).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// The next step — QUIZ-656
// ---------------------------------------------------------------------------

const nextSteps = (wrapper: Awaited<ReturnType<typeof mountTrack>>) =>
  wrapper.findAll('.branch--next').map(node => node.attributes('id'));

describe('RoleTrack – the next step', () => {
  const STAFF = rating(4, 'Staff', 2400);

  it('marks no next step before the player has a rung, so the role test keeps the accent', async () => {
    mockFetchJson({ ...TRACK, branches: [branch('fundamentals', 'Fundamentals', 'developer')] });
    const wrapper = await mountTrack();

    expect(nextSteps(wrapper)).toEqual([]);
    expect(wrapper.find('#start-role-test').classes()).not.toContain('track-test__start--secondary');
  });

  it('marks the first built branch not complete, in words, once the player has a rung', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(nextSteps(wrapper)).toEqual(['branch-fundamentals']);
    expect(wrapper.find('#branch-fundamentals .branch__next').text()).toBe('Next step');
    expect(wrapper.find('#start-role-test').classes()).toContain('track-test__start--secondary');
  });

  it('passes over a complete branch and a branch with no bank', async () => {
    mockFetchJson({
      ...TRACK,
      branches: [
        branch('concurrency', 'Concurrency', 'concurrency', [], STAFF),
        unbuiltDatabases(),
        branch('system-design', 'System Design', 'system-design'),
      ],
    });
    const wrapper = await mountTrack();

    expect(nextSteps(wrapper)).toEqual(['branch-system-design']);
  });

  it('marks no next step when every branch is complete', async () => {
    mockFetchJson({ ...TRACK, branches: [branch('concurrency', 'Concurrency', 'concurrency', [], STAFF)] });
    const wrapper = await mountTrack();

    expect(nextSteps(wrapper)).toEqual([]);
    expect(wrapper.text()).not.toContain('Next step');
  });
});

// ---------------------------------------------------------------------------
// The whole-role test — QUIZ-132
// ---------------------------------------------------------------------------

/**
QUIZ-654. Opens the picker on a branch, which is when its topics load.
*/
const openTopics = async (wrapper: Awaited<ReturnType<typeof mountTrack>>, id: string) => {
  await wrapper.find(`#topics-toggle-branch-${id}`).trigger('click');
  await flushPromises();
};

describe('RoleTrack – the 10-question role test', () => {
  it('offers the test above the branch graph', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#start-role-test').text()).toBe('Take the 10-question test');
  });

  it('says an account is not needed to sit it', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.text()).toContain('No account needed');
  });

  it('starts the backend-developer sitting when it is clicked', async () => {
    mockFetchByPath({ '/api/track': TRACK }, { gameInstanceMade: true, sessionId: 'sitting-9' });
    const wrapper = await mountTrack();

    await wrapper.find('#start-role-test').trigger('click');
    await flushPromises();

    expect(wrapper.emitted('gameCreated')).toEqual([['sitting-9', 'backend-developer', undefined]]);
  });

  it('does not offer the test while the track is still loading', () => {
    mockFetchJson(TRACK);
    const wrapper = mount(RoleTrack, { props: { hostAddress: HOST } });

    expect(wrapper.find('#start-role-test').exists()).toBe(false);
  });

  it('does not offer the test when the track failed to load', async () => {
    mockFetchRejected();
    const wrapper = await mountTrack();

    expect(wrapper.find('#start-role-test').exists()).toBe(false);
  });
  // QUIZ-162. One bank's tag would narrow the role test to that branch.
  it('sends the whole-role test no tags', async () => {
    mockFetchByPath({ '/api/track': TRACK }, { gameInstanceMade: true, sessionId: 'sitting-3' });
    const wrapper = await mountTrack();

    await wrapper.find('#start-role-test').trigger('click');
    await flushPromises();

    expect(vi.mocked(fetch)).not.toHaveBeenCalledWith(expect.stringContaining('tags='));
  });
});
