import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import WorkStyleStatistics from '../../../src/quizzes/work-style/Statistics.vue';
import { makeStats } from '../../support/quiz-statistics';

// Nine distinct scores in a deliberately unsorted payload, so the panel's
// ranking cannot pass by echoing the order it was given.
const PROFILE: Record<string, number> = {
  'ownership': 50,
  'patience': 82,
  'locus-of-control': 21,
  'communication': 71,
  'attention-to-detail': 38,
  'cooperation': 65,
  'openness-to-change': 30,
  'do-it-now': 58,
  'perseverance': 44,
};

const mountWorkStyle = (personalityScores?: Record<string, number>) => {
  const stats = makeStats({ personalityScores });
  return mount(WorkStyleStatistics, { props: { stats } });
};

const listAt = (index: number) => {
  const list = mountWorkStyle(PROFILE).findAll('ul')[index];
  const rows = list.findAll('li');
  return rows.map(row => row.text());
};

describe('work style statistics – the nine-factor profile', () => {
  it('lists every factor in the instrument order, not the payload order', () => {
    const labels = mountWorkStyle(PROFILE).findAll('section')[0].findAll('span.text-sm.text-text-primary');
    const labelTexts = labels.map(label => label.text());
    expect(labelTexts).toEqual([
      'Patience',
      'Good Communication Skills',
      'Cooperation with Peers',
      'Do It Now Approach',
      'Responsibility and Ownership',
      'Commitment and Perseverance',
      'Attention to Detail',
      'Openness to Change',
      'Locus of Control',
    ]);
  });

  it('describes the band a score falls in beside the score', () => {
    const text = mountWorkStyle(PROFILE).text();
    expect(text).toContain('82 — a defining strength');
  });

  it('describes a low score as a development area', () => {
    const text = mountWorkStyle(PROFILE).text();
    expect(text).toContain('21 — a development area');
  });

  it('shows nothing in the profile when no factors were scored', () => {
    const profile = mountWorkStyle(undefined).findAll('section')[0];
    const labels = profile.findAll('span.text-sm.text-text-primary');
    expect(labels).toHaveLength(0);
  });
});

describe('work style statistics – strongest and weakest', () => {
  it('names the three highest-scoring factors, highest first', () => {
    expect(listAt(0)).toEqual([
      'Patience82',
      'Good Communication Skills71',
      'Cooperation with Peers65',
    ]);
  });

  it('names the three lowest-scoring factors, lowest first', () => {
    expect(listAt(1)).toEqual([
      'Locus of Control21',
      'Openness to Change30',
      'Attention to Detail38',
    ]);
  });

  it('says the scores are indicative rather than precise', () => {
    const text = mountWorkStyle(PROFILE).text();
    expect(text).toContain('Scores are indicative rather than precise');
  });
});
