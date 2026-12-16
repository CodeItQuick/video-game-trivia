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
  // QUIZ-684. jsdom has no layout, so the test pins the class that stops the stretch.
  it('keeps each badge at its own height in the grid', () => {
    const noBadges = { badges: [], claims: [] };
    const wrapper = mount(EvidenceBadges, { props: noBadges });
    const badgeList = wrapper.find('.evidence-badges');
    const badgeClasses = badgeList.classes();

    expect(badgeClasses).toContain('items-start');
  });

  it('shows the grade, the label and the first source of each badge', () => {
    const wrapper = mountBadges([{ claimId: 'p-1', label: 'Paraphrase gap' }]);

    const badge = wrapper.find('.evidence-badge');
    const gradeElement = badge.find('.badge-grade');
    const labelElement = badge.find('.badge-label');
    const sourceElement = badge.find('.badge-source');
    const grade = gradeElement.text();
    const label = labelElement.text();
    const source = sourceElement.text();
    expect(grade).toBe('moderate');
    expect(label).toBe('Paraphrase gap');
    expect(source).toBe('Bowen Cao et al., 2024');
  });

  it('puts the boundary behind the badge, and says so, without the word ledger, when there is none', () => {
    const wrapper = mountBadges([{ claimId: 'p-1', label: 'One' }, { claimId: 'p-2', label: 'Two' }]);

    const boundaries = wrapper.findAll('details .badge-boundary');
    const boundaryTexts = boundaries.map(boundary => {
      const boundaryText = boundary.text();
      return boundaryText;
    });
    const secondBadge = wrapper.findAll('.evidence-badge')[1]!;
    const secondBadgeSources = secondBadge.findAll('.badge-source');

    expect(boundaryTexts).toEqual([
      'Measured on ChatGPT and six open models.',
      'No limit is recorded for this grade.',
    ]);
    expect(secondBadgeSources).toHaveLength(0);
  });

  it('skips a badge whose claim the lesson view does not carry', () => {
    const wrapper = mountBadges([{ claimId: 'missing', label: 'Ghost' }, { claimId: 'p-1', label: 'One' }]);
    const labels = wrapper.findAll('.badge-label');
    const labelTexts = labels.map(label => {
      const labelText = label.text();
      return labelText;
    });

    expect(labelTexts).toEqual(['One']);
  });
});
