import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import type { StatisticsData } from '../../src/quizzes/statistics-types';
import {
  tieredStatistics,
  DIFFICULTIES,
  makeStats,
  unknownDifficultyBreakdown,
} from '../support/quiz-statistics';

// The nine tiered statistics panels share one template and differ only in what
// they call each difficulty tier. The spec is parameterised over the catalog so
// each quiz gets its own named tests.

const mountPanel = (
  component: (typeof tieredStatistics)[number]['component'],
  overrides: Partial<StatisticsData> = {},
) => mount(component, { props: { stats: makeStats(overrides) } });

for (const quiz of tieredStatistics) {
  describe(`${quiz.id} statistics`, () => {
    it('shows the score as correct out of attempted', () => {
      expect(mountPanel(quiz.component).text()).toContain('7/10');
    });

    it('shows the accuracy rate to one decimal place', () => {
      expect(mountPanel(quiz.component, { accuracyRate: 66.666 }).text()).toContain('66.7%');
    });

    it('signs a positive MMR change with a plus', () => {
      expect(mountPanel(quiz.component, { totalMmrGained: 150 }).text()).toContain('+150');
    });

    it('marks a positive MMR change as a gain', () => {
      const wrapper = mountPanel(quiz.component, { totalMmrGained: 150 });
      expect(wrapper.find('#mmr-value-positive').exists()).toBe(true);
    });

    it('leaves a negative MMR change to carry its own minus sign', () => {
      expect(mountPanel(quiz.component, { totalMmrGained: -80 }).text()).toContain('-80');
    });

    it('marks a negative MMR change as a loss', () => {
      const wrapper = mountPanel(quiz.component, { totalMmrGained: -80 });
      expect(wrapper.find('#mmr-value-negative').exists()).toBe(true);
    });

    it('treats a zero MMR change as a gain rather than a loss', () => {
      const wrapper = mountPanel(quiz.component, { totalMmrGained: 0 });
      expect(wrapper.find('#mmr-value-positive').exists()).toBe(true);
    });

    for (const difficulty of DIFFICULTIES) {
      it(`calls the ${difficulty} tier ${quiz.labels[difficulty]}`, () => {
        expect(mountPanel(quiz.component).text()).toContain(quiz.labels[difficulty]);
      });
    }

    it('names a tier it has no label for after the tier itself', () => {
      const wrapper = mountPanel(quiz.component, {
        difficultyBreakdown: unknownDifficultyBreakdown,
      });
      expect(wrapper.text()).toContain('legendary');
    });

    it('shows each tier as correct out of asked', () => {
      expect(mountPanel(quiz.component).text()).toContain('2/4');
    });

    it('shows a tier percentage to one decimal place', () => {
      expect(mountPanel(quiz.component).text()).toContain('50.0%');
    });

    it('lists a strongest topic', () => {
      expect(mountPanel(quiz.component).text()).toContain('algorithms');
    });

    it('lists a weakest topic', () => {
      expect(mountPanel(quiz.component).text()).toContain('databases');
    });

    it('rounds a topic percentage to a whole number', () => {
      expect(mountPanel(quiz.component).text()).toContain('33%');
    });

    it('gives every covered topic a chip', () => {
      const wrapper = mountPanel(quiz.component);
      expect(wrapper.find('#topic-chip-algorithms').exists()).toBe(true);
    });

    it('names the topic on its chip', () => {
      const wrapper = mountPanel(quiz.component);
      expect(wrapper.find('#chip-name-databases').text()).toBe('databases');
    });

    it('hides the strongest-topics section when nothing was answered well', () => {
      const wrapper = mountPanel(quiz.component, { strongestTopics: [] });
      expect(wrapper.text()).not.toContain('Your Strongest Topics');
    });

    it('hides the improvement section when nothing was answered badly', () => {
      const wrapper = mountPanel(quiz.component, { weakestTopics: [] });
      expect(wrapper.text()).not.toContain('Areas for Improvement');
    });

    it('hides the topic chips when no topic was tagged', () => {
      const wrapper = mountPanel(quiz.component, { tagPerformance: [] });
      expect(wrapper.text()).not.toContain('All Topics Covered');
    });
  });
}

describe('the tiered statistics catalog', () => {
  it('covers the nine quizzes that break a sitting down by difficulty', () => {
    expect(tieredStatistics.map(quiz => quiz.id)).toEqual([
      'agile',
      'code-quality',
      'developer',
      'devops',
      'dsa',
      'frontend-specialisation',
      'security',
      'software-testing',
      'system-design',
    ]);
  });
});
