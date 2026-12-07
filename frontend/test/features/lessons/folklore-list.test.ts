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

    const claims = wrapper.findAll('.folklore-claim');
    const boundaries = wrapper.findAll('.folklore-boundary');
    const claimTexts = claims.map(c => c.text());
    const boundaryTexts = boundaries.map(c => c.text());

    expect(claimTexts).toEqual(['Longer is better', 'Rules files always help']);
    expect(boundaryTexts).toEqual(['Contradicted in 2026', 'Not measured']);
  });

  it('links back to the track', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountList();

    const backLink = wrapper.find('.folklore-back').attributes('href');

    expect(backLink).toBe('?track=ai-assisted-developer');
  });

  it('offers Try again when the request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountList();

    const dismiss = wrapper.find('.error-dismiss').text();

    expect(dismiss).toBe('Try again');
  });
});
