import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import EvidenceBadges from '../../../src/features/lessons/EvidenceBadges.vue';
import type { LessonClaim } from '../../../src/features/lessons/lesson-types';

const claim = (claimId: string, boundary: string, sources: LessonClaim['sources']): LessonClaim =>
  ({ claimId, claim: `Claim ${claimId}`, grade: 'moderate', boundary, sources });

const CLAIMS = [
  claim('p-1', 'Measured on ChatGPT and six open models.', [{ n: 1, title: 'T', url: 'https://example.com', authors: 'Bowen Cao et al.', year: 2024 }]),
  claim('p-2', '', []),
];

const mountBadges = (badges: { claimId: string; label: string }[]) =>
  mount(EvidenceBadges, { props: { badges, claims: CLAIMS } });

describe('EvidenceBadges', () => {
  it('shows the grade, the label and the first source of each badge', () => {
    const wrapper = mountBadges([{ claimId: 'p-1', label: 'Paraphrase gap' }]);

    const badge = wrapper.find('.evidence-badge');
    expect(badge.find('.badge-grade').text()).toBe('moderate');
    expect(badge.find('.badge-label').text()).toBe('Paraphrase gap');
    expect(badge.find('.badge-source').text()).toBe('Bowen Cao et al., 2024');
  });

  it('puts the boundary behind the badge, and says so when the ledger records none', () => {
    const wrapper = mountBadges([{ claimId: 'p-1', label: 'One' }, { claimId: 'p-2', label: 'Two' }]);

    expect(wrapper.findAll('details .badge-boundary').map(boundary => boundary.text())).toEqual([
      'Measured on ChatGPT and six open models.',
      'The ledger records no boundary for this grade.',
    ]);
    expect(wrapper.findAll('.evidence-badge')[1]!.findAll('.badge-source')).toHaveLength(0);
  });

  it('skips a badge whose claim the lesson view does not carry', () => {
    const wrapper = mountBadges([{ claimId: 'missing', label: 'Ghost' }, { claimId: 'p-1', label: 'One' }]);

    expect(wrapper.findAll('.badge-label').map(label => label.text())).toEqual(['One']);
  });
});
