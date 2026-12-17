import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import WorkStyleStatistics from '../../../src/quizzes/work-style/QuizStatistics.vue';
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
  const wrapper = mount(WorkStyleStatistics, { props: { stats } });
  return wrapper;
};

const listAt = (index: number) => {
  const wrapper = mountWorkStyle(PROFILE);
  const lists = wrapper.findAll('ul');
  const list = lists[index]!;
  const rows = list.findAll('li');
  const rowTexts = rows.map(row => {
    const rowText = row.text();
    return rowText;
  });
  return rowTexts;
};

describe('work style statistics – the nine-factor profile', () => {
  it('lists every factor in the instrument order, not the payload order', () => {
    const wrapper = mountWorkStyle(PROFILE);
    const sections = wrapper.findAll('section');
    const profile = sections[0]!;
    const labels = profile.findAll('span.text-sm.text-text-primary');
    const labelTexts = labels.map(label => {
      const labelText = label.text();
      return labelText;
    });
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
    const wrapper = mountWorkStyle(PROFILE);
    const text = wrapper.text();
    expect(text).toContain('82 — a defining strength');
  });

  it('describes a low score as a development area', () => {
    const wrapper = mountWorkStyle(PROFILE);
    const text = wrapper.text();
    expect(text).toContain('21 — a development area');
  });

  it('shows nothing in the profile when no factors were scored', () => {
    const wrapper = mountWorkStyle(undefined);
    const sections = wrapper.findAll('section');
    const profile = sections[0]!;
    const labels = profile.findAll('span.text-sm.text-text-primary');
    expect(labels).toHaveLength(0);
  });
});

describe('work style statistics – strongest and weakest', () => {
  it('names the three highest-scoring factors, highest first', () => {
    const strongest = listAt(0);
    expect(strongest).toEqual([
      'Patience82',
      'Good Communication Skills71',
      'Cooperation with Peers65',
    ]);
  });

  it('names the three lowest-scoring factors, lowest first', () => {
    const weakest = listAt(1);
    expect(weakest).toEqual([
      'Locus of Control21',
      'Openness to Change30',
      'Attention to Detail38',
    ]);
  });

  it('says the scores are indicative rather than precise', () => {
    const wrapper = mountWorkStyle(PROFILE);
    const text = wrapper.text();
    expect(text).toContain('Scores are indicative rather than precise');
  });
});
