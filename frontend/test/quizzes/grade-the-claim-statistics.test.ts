import { describe, it, expect } from 'vitest';
import GradeTheClaimStatistics from '../../src/quizzes/grade-the-claim/Statistics.vue';
import { mountStatistics } from '../support/quiz-statistics';

// QUIZ-081. Grading claims has no tiers, so the panel is the shared one with
// the difficulty section taken out.

describe('grade-the-claim statistics', () => {
  it('shows the score as correct out of attempted', () => {
    expect(mountStatistics(GradeTheClaimStatistics).text()).toContain('7/10');
  });

  it('shows no performance-by-difficulty section, because there are no tiers', () => {
    expect(mountStatistics(GradeTheClaimStatistics).text()).not.toContain('Performance by Difficulty');
  });

  it('breaks the sitting down by the area a claim came from', () => {
    const wrapper = mountStatistics(GradeTheClaimStatistics, {
      tagPerformance: [{ tag: 'Agile', correct: 1, total: 2, percentage: 50 }],
    });

    expect(wrapper.find('#chip-name-Agile').text()).toBe('Agile');
  });
});
