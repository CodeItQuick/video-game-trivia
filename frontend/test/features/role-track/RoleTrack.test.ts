import { describe, it, expect, afterEach, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import RoleTrack from '../../../src/features/role-track/RoleTrack.vue';
import { HOST } from '../../support/api';
import { mockFetchJson, mockFetchRejected } from '../../support/fetch-stubs';

/**
 * QUIZ-118. The page draws the role graph the server sends. It computes only
 * where each branch sits, from the edges, so a track with a new branch needs no
 * change here.
 */
const rating = (level: number, label: string, tier: string | null) => ({ level, label, tier });
const UNPLAYED = rating(0, 'Not started', null);

const branch = (
  id: string,
  label: string,
  questionerType: string | null,
  dependsOn: string[] = [],
  reached = UNPLAYED,
) => ({
  id,
  label,
  questionerType,
  dependsOn,
  built: questionerType !== null,
  rating: questionerType === null ? null : reached,
});

const TRACK = {
  id: 'backend-developer',
  label: 'Backend Developer',
  branches: [
    branch('fundamentals', 'Fundamentals', 'developer'),
    branch('dsa', 'Data Structures', 'dsa', ['fundamentals'], rating(3, 'Senior', 'hard')),
    branch('databases', 'Databases & SQL', null, ['fundamentals']),
    branch('system-design', 'System Design', 'system-design', ['dsa', 'databases']),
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
