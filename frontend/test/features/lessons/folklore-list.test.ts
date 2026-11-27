import { describe, it, expect, afterEach, vi } from 'vitest';
import FolkloreList from '../../../src/features/lessons/FolkloreList.vue';
import { HOST } from '../../support/api';
import { mockFetchJson, mockFetchRejected } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';

afterEach(() => {
  vi.unstubAllGlobals();
});

const LISTING = {
  claims: [
    { claimId: 'agent_specs-08', claim: 'Longer is better', boundary: 'Contradicted in 2026' },
    { claimId: 'agent_specs-09', claim: 'Rules files always help', boundary: 'Not measured' },
  ],
  trackId: 'ai-assisted-developer',
};

const mountList = () => mountAndFlush(FolkloreList, { hostAddress: HOST, area: 'agent_specs' });

describe('FolkloreList', () => {
  it('shows each claim with its boundary', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.findAll('.folklore-claim').map(c => c.text())).toEqual(['Longer is better', 'Rules files always help']);
    expect(wrapper.findAll('.folklore-boundary').map(c => c.text())).toEqual(['Contradicted in 2026', 'Not measured']);
  });

  it('links back to the track', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    expect(wrapper.find('.folklore-back').attributes('href')).toBe('?track=ai-assisted-developer');
  });

  it('offers Try again when the request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountList();

    expect(wrapper.find('.error-dismiss').text()).toBe('Try again');
  });
});
