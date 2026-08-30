import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import CohortRank from '../../src/components/CohortRank.vue';
import type { CohortRank as Rank } from '../../src/quizzes/statistics-types';

// QUIZ-077. Below the threshold the comparison is refused out loud, because a
// seeded distribution is the one credibility hit that cannot be taken back.

const mountRank = (rank: Rank) =>
  mount(CohortRank, { props: { rank, correctAnswers: 7, totalAttempts: 10 } });

describe('CohortRank', () => {
  it('shows the raw score and says the comparison is not available yet', () => {
    const wrapper = mountRank({ plays: 3, percentile: null, threshold: 20 });

    expect(wrapper.find('#cohort-not-yet').text()).toContain('7/10');
    expect(wrapper.find('#cohort-percentile').exists()).toBe(false);
  });

  it('says how many more plays the comparison needs', () => {
    const wrapper = mountRank({ plays: 3, percentile: null, threshold: 20 });

    expect(wrapper.find('#cohort-not-yet').text()).toContain('17 more');
  });

  it('counts a single play in the singular', () => {
    const wrapper = mountRank({ plays: 1, percentile: null, threshold: 20 });

    expect(wrapper.find('#cohort-not-yet').text()).toContain('1 recorded play,');
  });

  it('ranks the score against real plays once the threshold is met', () => {
    const wrapper = mountRank({ plays: 40, percentile: 65, threshold: 20 });

    expect(wrapper.find('#cohort-percentile').text()).toContain('65%');
    expect(wrapper.find('#cohort-percentile').text()).toContain('40 recorded plays');
  });

  it('reads a percentile of zero as a rank, not as a missing comparison', () => {
    const wrapper = mountRank({ plays: 40, percentile: 0, threshold: 20 });

    expect(wrapper.find('#cohort-percentile').exists()).toBe(true);
    expect(wrapper.find('#cohort-not-yet').exists()).toBe(false);
  });
});
