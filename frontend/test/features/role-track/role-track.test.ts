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

describe('RoleTrack lessons link', () => {
  it('links to the lessons of a branch that has some', async () => {
    mockFetchJson({ ...TRACK, branches: [{ ...branch('agentic-coding', 'Agentic Coding', 'agentic-coding'), lessonCount: 1 }] });
    const wrapper = await mountTrack();

    expect(wrapper.find('#lessons-branch-agentic-coding').attributes('href')).toBe('?lessons=agentic_coding');
  });

  it('puts the lessons link before the start button', async () => {
    mockFetchJson({ ...TRACK, branches: [{ ...branch('agentic-coding', 'Agentic Coding', 'agentic-coding'), lessonCount: 1 }] });
    const wrapper = await mountTrack();

    expect(wrapper.findAll('.branch__actions > *').map(action => action.attributes('id')))
      .toEqual(['lessons-branch-agentic-coding', 'start-branch-agentic-coding']);
  });

  // QUIZ-662.
  it('names how many lessons the player completed beside the link', async () => {
    mockFetchJson({ ...TRACK, branches: [{ ...branch('prompting', 'Prompting', 'prompting'), lessonCount: 35, lessonsCompleted: 4 }] });
    const wrapper = await mountTrack();

    expect(wrapper.find('#lessons-branch-prompting').text()).toBe('Lessons · 4 of 35 completed');
  });

  it('shows the plain link before the player completes a lesson', async () => {
    mockFetchJson({ ...TRACK, branches: [{ ...branch('prompting', 'Prompting', 'prompting'), lessonCount: 35 }] });
    const wrapper = await mountTrack();

    expect(wrapper.find('#lessons-branch-prompting').text()).toBe('Lessons');
  });

  it('shows no link on a branch without lessons', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#lessons-branch-fundamentals').exists()).toBe(false);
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

  it('says nothing about what a starting branch comes after', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-fundamentals').text()).not.toContain('After');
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

  // QUIZ-887. The rung name leaves the track page.
  it('names no rung on a branch the player has sat', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-concurrency').text()).not.toContain('Senior');
    expect(wrapper.find('#branch-concurrency .chip').classes()).toContain('chip--rated');
  });

  // QUIZ-668. Twelve "Not started" chips repeated one fact on a new player's page.
  it('shows no rating chip on a branch the player has never sat', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-fundamentals .chip--rated').exists()).toBe(false);
    expect(wrapper.find('#branch-fundamentals').text()).not.toContain('Not started');
  });

  it('puts no rating on a branch with no bank', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const text = wrapper.find('#branch-databases').text();
    expect(text).toContain('No bank yet');
    expect(text).not.toContain('Not started');
  });

  it('starts the branch quiz and hands the sitting up', async () => {
    mockFetchByPath({ '/api/track': TRACK }, { gameInstanceMade: true, sessionId: 'sitting-7' });
    const wrapper = await mountTrack();

    await wrapper.find('#start-branch-concurrency').trigger('click');
    await flushPromises();

    expect(wrapper.emitted('gameCreated')).toEqual([['sitting-7', 'concurrency', undefined]]);
  });

  // QUIZ-155. A spent bank comes round again. The sitting starts, and the
  // notice travels with it so the player is told why the questions look
  // familiar rather than being left to wonder.
  it('carries the recycle notice up with the sitting', async () => {
    mockFetchByPath({ '/api/track': TRACK }, { gameInstanceMade: true, sessionId: 'sitting-8', recycled: true });
    const wrapper = await mountTrack();

    await wrapper.find('#start-branch-concurrency').trigger('click');
    await flushPromises();

    const notice = (wrapper.emitted('gameCreated')![0] as [string, string, string])[2];
    expect(notice).toContain('every question');
    expect(wrapper.text()).not.toContain('every question');
  });


  it('invites a player back to climb a branch they have already sat', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#start-branch-concurrency').text()).toBe('Climb this branch');
    expect(wrapper.find('#start-branch-fundamentals').text()).toBe('Start this branch');
  });

  it('keeps the track on screen when a sitting will not start', async () => {
    mockFetchByPath({ '/api/track': TRACK }, { bankExhausted: true });
    const wrapper = await mountTrack();

    await wrapper.find('#start-branch-concurrency').trigger('click');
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

  it('leaves an unfinished branch startable and unmarked', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-concurrency').text()).not.toContain('Complete');
    expect(wrapper.find('#start-branch-concurrency').exists()).toBe(true);
  });

  it('keeps a finished branch startable', async () => {
    mockFetchJson({
      ...TRACK,
      branches: [branch('concurrency', 'Concurrency', 'concurrency', [], rating(4, 'Staff', 2400))],
    });
    const wrapper = await mountTrack();

    expect(wrapper.find('#start-branch-concurrency').exists()).toBe(true);
  });

  // QUIZ-151. The rung says how far along the branch the player is, against the
  // threshold that completes it.
  // QUIZ-887. 1500 of 2400 is 62.5%, and the figure rounds down.
  it('shows how far into the branch quiz the player is, as a percentage', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-concurrency .chip--rated').text()).toBe('Quiz 62%');
  });

  it('caps the quiz percentage at 100', async () => {
    mockFetchJson({
      ...TRACK,
      branches: [branch('concurrency', 'Concurrency', 'concurrency', [], rating(4, 'Staff', 2600))],
    });
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-concurrency .chip--rated').text()).toBe('Quiz 100%');
  });

  it('shows no progress figure on a branch the player has never started', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-fundamentals').text()).not.toContain('/');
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
    expect(wrapper.find('#branch-fundamentals .chip--next').text()).toBe('Next step');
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
  /**
  QUIZ-162. A branch is where the subjects live, so the picker the lobby card
  offers belongs on a branch card too. The whole-role test keeps offering
  none: it draws across thirteen banks, and one bank's tag would narrow it to
  that branch while still calling itself a sitting across the role.
  */
  describe('the topic picker on a branch', () => {
    // QUIZ-159. Only a bank grouped into categories offers a picker, so this
    // track carries the one converted bank beside an unconverted one.
    const CONVERTED = 'software-testing';
    const TOPIC_TRACK = {
      ...TRACK,
      branches: [
        branch('fundamentals', 'Fundamentals', 'developer'),
        branch(CONVERTED, 'Software Testing', CONVERTED, ['fundamentals']),
        branch('concurrency', 'Concurrency', 'concurrency', ['fundamentals']),
        unbuiltDatabases(['fundamentals']),
      ],
    };

    const withTopics = () => mockFetchByPath(
      {
        '/api/track': TOPIC_TRACK,
        '/api/tags': { tags: [{ tag: 'Flakiness & Reliability', questions: 20 }], maxTags: 2, questionsNeeded: 10 },
      },
      { gameInstanceMade: true, sessionId: 'sitting-10' },
    );

    it('offers one on a branch whose bank has categories', async () => {
      withTopics();
      const wrapper = await mountTrack();

      expect(wrapper.find(`#topics-toggle-branch-${CONVERTED}`).text()).toBe('Pick topics');
    });

    // QUIZ-654. About sixty open chips beside one primary action.
    it('keeps every topic list closed, and unloaded, when the page loads', async () => {
      withTopics();
      const wrapper = await mountTrack();

      expect(wrapper.find(`#topics-branch-${CONVERTED}`).exists()).toBe(false);
      expect(wrapper.find(`#topics-toggle-branch-${CONVERTED}`).attributes('aria-expanded')).toBe('false');
      expect(vi.mocked(fetch).mock.calls.map(([url]) => String(url)).filter(url => url.includes('/api/tags'))).toEqual([]);
    });

    it('opens the topic list the toggle controls', async () => {
      withTopics();
      const wrapper = await mountTrack();

      await openTopics(wrapper, CONVERTED);

      const toggle = wrapper.find(`#topics-toggle-branch-${CONVERTED}`);
      expect(toggle.attributes('aria-expanded')).toBe('true');
      expect(toggle.attributes('aria-controls')).toBe(`topics-branch-${CONVERTED}`);
      expect(toggle.text()).toBe('Hide topics');
      expect(wrapper.find(`#topics-branch-${CONVERTED}`).text()).toContain('Flakiness & Reliability');
    });

    // QUIZ-670. A bare "20" on a chip read as a score.
    it('labels the question count on a topic chip', async () => {
      withTopics();
      const wrapper = await mountTrack();

      await openTopics(wrapper, CONVERTED);

      expect(wrapper.find(`#topic-branch-${CONVERTED}-flakiness-reliability .topic-chip__count`).text()).toBe('20 questions left for you');
      expect(wrapper.find(`#topics-branch-${CONVERTED} .topics-hint`).text()).toContain('The number is the questions left for you.');
    });

    it('names the count of picks on a closed list, and keeps them', async () => {
      withTopics();
      const wrapper = await mountTrack();

      await openTopics(wrapper, CONVERTED);
      await wrapper.find(`#topic-branch-${CONVERTED}-flakiness-reliability`).trigger('click');
      await openTopics(wrapper, CONVERTED);

      expect(wrapper.find(`#topics-toggle-branch-${CONVERTED}`).text()).toBe('Topics: 1 picked');
      await openTopics(wrapper, CONVERTED);
      expect(wrapper.find(`#topic-branch-${CONVERTED}-flakiness-reliability`).classes()).toContain('topic-chip--picked');
    });

    it('offers none on a branch with no bank', async () => {
      withTopics();
      const wrapper = await mountTrack();

      expect(wrapper.find('#topics-toggle-branch-databases').exists()).toBe(false);
    });

    it('offers none on a bank with no categories yet', async () => {
      withTopics();
      const wrapper = await mountTrack();

      expect(wrapper.find('#topics-toggle-branch-concurrency').exists()).toBe(false);
      expect(wrapper.find('#start-branch-concurrency').exists()).toBe(true);
    });

    it('narrows the branch sitting to the topics picked', async () => {
      withTopics();
      const wrapper = await mountTrack();

      await openTopics(wrapper, CONVERTED);
      await wrapper.find(`#topic-branch-${CONVERTED}-flakiness-reliability`).trigger('click');
      await openTopics(wrapper, CONVERTED);
      await wrapper.find(`#start-branch-${CONVERTED}`).trigger('click');
      await flushPromises();

      expect(vi.mocked(fetch)).toHaveBeenCalledWith(
        expect.stringContaining(`tags=${encodeURIComponent('Flakiness & Reliability')}`),
      );
    });

    // QUIZ-631. The reason for a struck-out chip was a hover-only title.
    it('says in visible text why a topic is struck out', async () => {
      mockFetchByPath(
        {
          '/api/track': TOPIC_TRACK,
          '/api/tags': { tags: [{ tag: 'Mocking', questions: 3 }], maxTags: 2, questionsNeeded: 10 },
        },
        {},
      );
      const wrapper = await mountTrack();
      await openTopics(wrapper, CONVERTED);

      expect(wrapper.find(`#topics-branch-${CONVERTED} p[aria-hidden="true"]`).text())
        .toBe('Struck-out topics have fewer than 10 questions left for you.');
      expect(wrapper.find(`#topic-branch-${CONVERTED}-mocking`).attributes('title')).toBeUndefined();
    });

    it('shows no struck-out reason when every topic can fill a sitting', async () => {
      withTopics();
      const wrapper = await mountTrack();
      await openTopics(wrapper, CONVERTED);

      expect(wrapper.find(`#topics-branch-${CONVERTED}`).exists()).toBe(true);
      expect(wrapper.find(`#topics-branch-${CONVERTED} p[aria-hidden="true"]`).exists()).toBe(false);
    });

    it('sends the whole-role test no tags and offers it no picker', async () => {
      withTopics();
      const wrapper = await mountTrack();

      await wrapper.find('#start-role-test').trigger('click');
      await flushPromises();

      expect(wrapper.find('#topics-backend-developer').exists()).toBe(false);
      expect(vi.mocked(fetch)).not.toHaveBeenCalledWith(expect.stringContaining('tags='));
    });
  });
});
