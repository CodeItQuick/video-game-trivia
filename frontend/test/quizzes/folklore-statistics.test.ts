import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import FolkloreStatistics from '../../src/quizzes/folklore/Statistics.vue';
import { makeStats } from '../support/quiz-statistics';

// QUIZ-080. The folklore hunt has no tiers, so its panel is the shared one with
// the difficulty section taken out. These are the two claims that separates.

const mountPanel = (overrides = {}) =>
  mount(FolkloreStatistics, { props: { stats: makeStats(overrides) } });

describe('folklore statistics', () => {
  it('shows the score as correct out of attempted', () => {
    expect(mountPanel().text()).toContain('7/10');
  });

  it('shows no performance-by-difficulty section, because there are no tiers', () => {
    expect(mountPanel().text()).not.toContain('Performance by Difficulty');
  });

  it('still breaks the sitting down by topic, which is the area a claim came from', () => {
    const wrapper = mountPanel({
      tagPerformance: [{ tag: 'Security', correct: 2, total: 3, percentage: 67 }],
    });

    expect(wrapper.find('#chip-name-Security').text()).toBe('Security');
  });
});
