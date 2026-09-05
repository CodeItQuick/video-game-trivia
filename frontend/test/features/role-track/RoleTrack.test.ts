import { describe, it, expect, afterEach, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import RoleTrack from '../../../src/features/role-track/RoleTrack.vue';
import { HOST } from '../../support/api';
import { mockFetchJson, mockFetchRejected } from '../../support/fetch-stubs';
import { quizRegistry } from '../../../src/quiz-registry/quiz-registry';

/**
 * QUIZ-118. The page draws the role graph the server sends. It computes only
 * where each branch sits, from the edges, so a track with a new branch needs no
 * change here.
 */
const rating = (level: number, label: string, tier: string | null, accuracy: number | null = null) =>
  ({ level, label, tier, accuracy });
const UNPLAYED = rating(0, 'Not started', null);

const branch = (
  id: string,
  label: string,
  questionerType: string | null,
  dependsOn: string[] = [],
  reached = UNPLAYED,
  cohort: { plays: number; percentile: number | null; threshold: number } | null = null,
) => ({
  id,
  label,
  questionerType,
  dependsOn,
  built: questionerType !== null,
  rating: questionerType === null ? null : reached,
  cohort: questionerType === null ? null : cohort,
});

const TRACK = {
  id: 'backend-developer',
  label: 'Backend Developer',
  rating: { score: 25, attempted: 1, rateable: 3 },
  branches: [
    branch('fundamentals', 'Fundamentals', 'developer'),
    branch('dsa', 'Data Structures', 'dsa', ['fundamentals'], rating(3, 'Senior', 'hard', 82),
      { plays: 40, percentile: 82, threshold: 20 }),
    branch('databases', 'Databases & SQL', null, ['fundamentals']),
    branch('system-design', 'System Design', 'system-design', ['dsa', 'databases'], UNPLAYED,
      { plays: 4, percentile: null, threshold: 20 }),
  ],
};

const mountTrack = async () => {
  const wrapper = mount(RoleTrack, { props: { hostAddress: HOST } });
  await flushPromises();
  return wrapper;
};

afterEach(() => vi.unstubAllGlobals());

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

    expect(wrapper.find('#branch-dsa').text()).toContain('After Fundamentals');
    expect(wrapper.find('#branch-system-design').text())
      .toContain('After Data Structures and Databases & SQL');
  });

  it('says nothing about what a starting branch comes after', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-fundamentals').text()).not.toContain('After');
  });

  it('puts a branch one row below the deepest thing it depends on', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const rows = wrapper.findAll('.track-row').map(row => row.findAll('.branch').map(node => node.attributes('id')));

    expect(rows).toEqual([
      ['branch-fundamentals'],
      ['branch-dsa', 'branch-databases'],
      ['branch-system-design'],
    ]);
  });

  it('shows the rung a player reached on a branch they have sat', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-dsa').text()).toContain('Senior');
    expect(wrapper.find('#branch-dsa .chip').classes()).toContain('chip--rated');
  });

  it('says a branch is not started rather than scoring it zero', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-fundamentals').text()).toContain('Not started');
    expect(wrapper.find('#branch-fundamentals .chip').classes()).toContain('chip--unplayed');
  });

  it('puts no rating on a branch with no bank', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const text = wrapper.find('#branch-databases').text();
    expect(text).toContain('No bank yet');
    expect(text).not.toContain('Not started');
  });

  it('starts the branch quiz and hands the sitting up', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(TRACK) })
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ gameInstanceMade: true, sessionId: 'sitting-7' }),
      }));
    const wrapper = await mountTrack();

    await wrapper.find('#start-branch-dsa').trigger('click');
    await flushPromises();

    expect(wrapper.emitted('gameCreated')).toEqual([['sitting-7', 'dsa']]);
  });

  it('offers no way to start a branch with no bank', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#start-branch-databases').exists()).toBe(false);
  });

  it('invites a player back to climb a branch they have already sat', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#start-branch-dsa').text()).toBe('Climb this branch');
    expect(wrapper.find('#start-branch-fundamentals').text()).toBe('Start this branch');
  });

  it('keeps the track on screen when a sitting will not start', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(TRACK) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ bankExhausted: true }) }));
    const wrapper = await mountTrack();

    await wrapper.find('#start-branch-dsa').trigger('click');
    await flushPromises();

    expect(wrapper.text()).toContain('You have answered every question in this quiz.');
    expect(wrapper.emitted('gameCreated')).toBeUndefined();
    expect(wrapper.findAll('.branch')).toHaveLength(TRACK.branches.length);
  });

  it('says what a built branch measures, from the registry', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    const dsa = quizRegistry.find(quiz => quiz.questionerType === 'dsa')!;
    expect(wrapper.find('#branch-dsa').text()).toContain(dsa.description);
  });

  it('says nothing about what an unbuilt branch measures', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-databases .branch__measures').exists()).toBe(false);
  });

  it('shows one score for the role, with the coverage beside it', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('.track-score').text()).toContain('25');
    expect(wrapper.find('.track-score').text()).toContain('1 of 3 branches attempted');
  });

  it('ranks a branch against the players who sat it', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-dsa').text()).toContain('Ahead of 82% of players');
  });

  it('says nothing about a cohort too small to rank against', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-system-design').text()).not.toContain('Ahead of');
  });

  it('says nothing about a cohort this play beat none of', async () => {
    mockFetchJson({
      ...TRACK,
      branches: [
        branch('dsa', 'Data Structures', 'dsa', [], rating(1, 'Junior', 'easy', 30),
          { plays: 40, percentile: 0, threshold: 20 }),
      ],
    });
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-dsa').text()).not.toContain('Ahead of');
  });

  it('shows the accuracy beside the rung, so two players at one tier differ', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-dsa').text()).toContain('Senior · 82% correct');
  });

  it('shows no accuracy on a branch the player has answered nothing on', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    expect(wrapper.find('#branch-fundamentals').text()).not.toContain('% correct');
  });

  it('reports a track it could not load, and offers the reader a retry', async () => {
    mockFetchRejected();
    const wrapper = await mountTrack();

    expect(wrapper.text()).toContain('Failed to load the track.');
    expect(wrapper.find('.error-dismiss').exists()).toBe(true);
  });

  it('asks to go back to the quizzes', async () => {
    mockFetchJson(TRACK);
    const wrapper = await mountTrack();

    await wrapper.find('.track-back').trigger('click');

    expect(wrapper.emitted('back')).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// The whole-role test — QUIZ-132
// ---------------------------------------------------------------------------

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
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(TRACK) })
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ gameInstanceMade: true, sessionId: 'sitting-9' }),
      }));
    const wrapper = await mountTrack();

    await wrapper.find('#start-role-test').trigger('click');
    await flushPromises();

    expect(wrapper.emitted('gameCreated')).toEqual([['sitting-9', 'backend-developer']]);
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
});
