import { describe, it, expect } from 'vitest';
import {
  tieredStatistics,
  mountStatistics,
  unknownDifficultyBreakdown,
} from '../support/quiz-statistics';

// The tiered statistics panels share one template. The spec is parameterised
// over the catalog so each quiz gets its own named tests.

// QUIZ-627: each tier is named as a difficulty, never as a rank.
const tierNames = [
  ['easy', '🟢 Easy'],
  ['medium', '🟡 Medium'],
  ['hard', '🟠 Hard'],
  ['extreme', '🔴 Expert'],
];

const panelText = (...mountArguments: Parameters<typeof mountStatistics>) =>
  mountStatistics(...mountArguments).text();

for (const quiz of tieredStatistics) {
  describe(`${quiz.id} statistics`, () => {
    it('shows the score as correct out of attempted', () => {
      expect(panelText(quiz.component)).toContain('7/10');
    });

    it('shows the accuracy rate to one decimal place', () => {
      expect(panelText(quiz.component, { accuracyRate: 66.666 })).toContain('66.7%');
    });

    it('signs a positive MMR change with a plus', () => {
      expect(panelText(quiz.component, { totalMmrGained: 150 })).toContain('+150');
    });

    it('marks a positive MMR change as a gain', () => {
      const wrapper = mountStatistics(quiz.component, { totalMmrGained: 150 });
      const mmrValue = wrapper.find('#mmr-value-positive');
      expect(mmrValue.exists()).toBe(true);
    });

    it('leaves a negative MMR change to carry its own minus sign', () => {
      expect(panelText(quiz.component, { totalMmrGained: -80 })).toContain('-80');
    });

    it('marks a negative MMR change as a loss', () => {
      const wrapper = mountStatistics(quiz.component, { totalMmrGained: -80 });
      const mmrValue = wrapper.find('#mmr-value-negative');
      expect(mmrValue.exists()).toBe(true);
    });

    it('treats a zero MMR change as a gain rather than a loss', () => {
      const wrapper = mountStatistics(quiz.component, { totalMmrGained: 0 });
      const mmrValue = wrapper.find('#mmr-value-positive');
      expect(mmrValue.exists()).toBe(true);
    });

    for (const [difficulty, name] of tierNames) {
      it(`calls the ${difficulty} tier ${name}`, () => {
        expect(panelText(quiz.component)).toContain(name);
      });
    }

    it('names a tier it has no label for after the tier itself', () => {
      const wrapper = mountStatistics(quiz.component, {
        difficultyBreakdown: unknownDifficultyBreakdown,
      });
      expect(wrapper.text()).toContain('legendary');
    });

    it('shows each tier as correct out of asked', () => {
      expect(panelText(quiz.component)).toContain('2/4');
    });

    it('shows a tier percentage to one decimal place', () => {
      expect(panelText(quiz.component)).toContain('50.0%');
    });

    it('lists a strongest topic', () => {
      expect(panelText(quiz.component)).toContain('algorithms');
    });

    it('lists a weakest topic', () => {
      expect(panelText(quiz.component)).toContain('databases');
    });

    it('rounds a topic percentage to a whole number', () => {
      expect(panelText(quiz.component)).toContain('33%');
    });

    it('gives every covered topic a chip', () => {
      const wrapper = mountStatistics(quiz.component);
      const chip = wrapper.find('#topic-chip-algorithms');
      expect(chip.exists()).toBe(true);
    });

    it('names the topic on its chip', () => {
      const wrapper = mountStatistics(quiz.component);
      const chipName = wrapper.find('#chip-name-databases').text();
      expect(chipName).toBe('databases');
    });

    it('hides the strongest-topics section when nothing was answered well', () => {
      const wrapper = mountStatistics(quiz.component, { strongestTopics: [] });
      expect(wrapper.text()).not.toContain('Your Strongest Topics');
    });

    it('hides the improvement section when nothing was answered badly', () => {
      const wrapper = mountStatistics(quiz.component, { weakestTopics: [] });
      expect(wrapper.text()).not.toContain('Areas for Improvement');
    });

    it('hides the topic chips when no topic was tagged', () => {
      const wrapper = mountStatistics(quiz.component, { tagPerformance: [] });
      expect(wrapper.text()).not.toContain('All Topics Covered');
    });
  });
}

describe('the tiered statistics catalog', () => {
  it('covers the eight quizzes that break a sitting down by difficulty', () => {
    const ids = tieredStatistics.map(quiz => quiz.id);
    expect(ids).toEqual([
      'agile',
      'code-quality',
      'developer',
      'devops',
      'frontend-specialisation',
      'security',
      'software-testing',
      'system-design',
    ]);
  });
});
