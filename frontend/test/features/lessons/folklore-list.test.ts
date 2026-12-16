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

const mountFolkloreList = () => mountAndFlush(FolkloreList, { hostAddress: HOST, area: 'agent_specs' });

describe('FolkloreList', () => {
  it('shows each claim with its boundary', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountFolkloreList();

    const claims = wrapper.findAll('.folklore-claim');
    const boundaries = wrapper.findAll('.folklore-boundary');
    const claimTexts = claims.map(claim => {
      const claimText = claim.text();
      return claimText;
    });
    const boundaryTexts = boundaries.map(boundary => {
      const boundaryText = boundary.text();
      return boundaryText;
    });

    expect(claimTexts).toEqual(['Longer is better', 'Rules files always help']);
    expect(boundaryTexts).toEqual(['Contradicted in 2026', 'Not measured']);
  });

  it('links back to the track', async () => {
    mockFetchJson(LISTING);

    const wrapper = await mountFolkloreList();

    const backAnchor = wrapper.find('.folklore-back');
    const backLink = backAnchor.attributes('href');

    expect(backLink).toBe('?track=ai-assisted-developer');
  });

  it('offers Try again when the request fails', async () => {
    mockFetchRejected();

    const wrapper = await mountFolkloreList();

    const dismissButton = wrapper.find('.error-dismiss');
    const dismiss = dismissButton.text();

    expect(dismiss).toBe('Try again');
  });
});
