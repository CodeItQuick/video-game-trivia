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

// What the panel shows for the default sitting.
const defaultPanelContents: [string, string][] = [
  ['shows the score as correct out of attempted', '7/10'],
  ['shows each tier as correct out of asked', '2/4'],
  ['shows a tier percentage to one decimal place', '50.0%'],
  ['lists a strongest topic', 'algorithms'],
  ['lists a weakest topic', 'databases'],
  ['rounds a topic percentage to a whole number', '33%'],
];

const panelText = (...mountArguments: Parameters<typeof mountStatistics>) => {
  const wrapper = mountStatistics(...mountArguments);
  const text = wrapper.text();
  return text;
};

for (const quiz of tieredStatistics) {
  const title = `${quiz.id} statistics`;
  describe(title, () => {
    for (const [testName, shownText] of defaultPanelContents) {
      it(testName, () => {
        const text = panelText(quiz.component);
        expect(text).toContain(shownText);
      });
    }

    it('shows the accuracy rate to one decimal place', () => {
      const text = panelText(quiz.component, { accuracyRate: 66.666 });
      expect(text).toContain('66.7%');
    });

    it('signs a positive MMR change with a plus', () => {
      const text = panelText(quiz.component, { totalMmrGained: 150 });
      expect(text).toContain('+150');
    });

    it('marks a positive MMR change as a gain', () => {
      const wrapper = mountStatistics(quiz.component, { totalMmrGained: 150 });
      const mmrValue = wrapper.find('#mmr-value-positive');
      const shown = mmrValue.exists();
      expect(shown).toBe(true);
    });

    it('leaves a negative MMR change to carry its own minus sign', () => {
      const text = panelText(quiz.component, { totalMmrGained: -80 });
      expect(text).toContain('-80');
    });

    it('marks a negative MMR change as a loss', () => {
      const wrapper = mountStatistics(quiz.component, { totalMmrGained: -80 });
      const mmrValue = wrapper.find('#mmr-value-negative');
      const shown = mmrValue.exists();
      expect(shown).toBe(true);
    });

    it('treats a zero MMR change as a gain rather than a loss', () => {
      const wrapper = mountStatistics(quiz.component, { totalMmrGained: 0 });
      const mmrValue = wrapper.find('#mmr-value-positive');
      const shown = mmrValue.exists();
      expect(shown).toBe(true);
    });

    for (const [difficulty, name] of tierNames) {
      const testName = `calls the ${difficulty} tier ${name}`;
      it(testName, () => {
        const text = panelText(quiz.component);
        expect(text).toContain(name);
      });
    }

    it('names a tier it has no label for after the tier itself', () => {
      const wrapper = mountStatistics(quiz.component, {
        difficultyBreakdown: unknownDifficultyBreakdown,
      });
      const text = wrapper.text();
      expect(text).toContain('legendary');
    });

    it('gives every covered topic a chip', () => {
      const wrapper = mountStatistics(quiz.component);
      const chip = wrapper.find('#topic-chip-algorithms');
      const shown = chip.exists();
      expect(shown).toBe(true);
    });

    it('names the topic on its chip', () => {
      const wrapper = mountStatistics(quiz.component);
      const chipLabel = wrapper.find('#chip-name-databases');
      const chipName = chipLabel.text();
      expect(chipName).toBe('databases');
    });

    it('hides the strongest-topics section when nothing was answered well', () => {
      const wrapper = mountStatistics(quiz.component, { strongestTopics: [] });
      const text = wrapper.text();
      expect(text).not.toContain('Your Strongest Topics');
    });

    it('hides the improvement section when nothing was answered badly', () => {
      const wrapper = mountStatistics(quiz.component, { weakestTopics: [] });
      const text = wrapper.text();
      expect(text).not.toContain('Areas for Improvement');
    });

    it('hides the topic chips when no topic was tagged', () => {
      const wrapper = mountStatistics(quiz.component, { tagPerformance: [] });
      const text = wrapper.text();
      expect(text).not.toContain('All Topics Covered');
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
