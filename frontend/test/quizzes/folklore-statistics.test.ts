import { describe, it, expect } from 'vitest';
import FolkloreStatistics from '../../src/quizzes/folklore/QuizStatistics.vue';
import { mountStatistics } from '../support/quiz-statistics';

// QUIZ-080. The folklore hunt has no tiers, so its panel is the shared one with
// the difficulty section taken out. These are the two claims that separates.

describe('folklore statistics', () => {
  it('shows the score as correct out of attempted', () => {
    const wrapper = mountStatistics(FolkloreStatistics);
    const text = wrapper.text();
    expect(text).toContain('7/10');
  });

  it('shows no performance-by-difficulty section, because there are no tiers', () => {
    const wrapper = mountStatistics(FolkloreStatistics);
    const text = wrapper.text();
    expect(text).not.toContain('Performance by Difficulty');
  });

  it('still breaks the sitting down by topic, which is the area a claim came from', () => {
    const wrapper = mountStatistics(FolkloreStatistics, {
      tagPerformance: [{ tag: 'Security', correct: 2, total: 3, percentage: 67 }],
    });

    const chip = wrapper.find('#chip-name-Security');
    const chipName = chip.text();
    expect(chipName).toBe('Security');
  });
});
