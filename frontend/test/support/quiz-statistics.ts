import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import type { StatisticsData } from '../../src/quizzes/statistics-types';

import AgileStatistics from '../../src/quizzes/agile/Statistics.vue';
import CodeQualityStatistics from '../../src/quizzes/code-quality/Statistics.vue';
import DeveloperStatistics from '../../src/quizzes/developer/Statistics.vue';
import DevopsStatistics from '../../src/quizzes/devops/Statistics.vue';
import FrontendStatistics from '../../src/quizzes/frontend-specialisation/Statistics.vue';
import SecurityStatistics from '../../src/quizzes/security/Statistics.vue';
import SoftwareTestingStatistics from '../../src/quizzes/software-testing/Statistics.vue';
import SystemDesignStatistics from '../../src/quizzes/system-design/Statistics.vue';

/**
 * A statistics panel that breaks a sitting down by difficulty. The eight share
 * one template and, since QUIZ-627, one name for each tier.
 */
export interface TieredStatistics {
  id: string;
  component: Component;
}

export const tieredStatistics: TieredStatistics[] = [
  {
    id: 'agile',
    component: AgileStatistics,
  },
  {
    id: 'code-quality',
    component: CodeQualityStatistics,
  },
  {
    id: 'developer',
    component: DeveloperStatistics,
  },
  {
    id: 'devops',
    component: DevopsStatistics,
  },
  {
    id: 'frontend-specialisation',
    component: FrontendStatistics,
  },
  {
    id: 'security',
    component: SecurityStatistics,
  },
  {
    id: 'software-testing',
    component: SoftwareTestingStatistics,
  },
  {
    id: 'system-design',
    component: SystemDesignStatistics,
  },
];

/**
 * A finished sitting, with every section populated. Overrides replace a whole
 * field, so a test that wants an empty section passes an empty array for it.
 */
export const makeStats = (overrides: Partial<StatisticsData> = {}): StatisticsData => ({
  totalAttempts: 10,
  correctAnswers: 7,
  incorrectAnswers: 3,
  accuracyRate: 70,
  totalMmrGained: 150,
  tagPerformance: [
    { tag: 'algorithms', correct: 4, total: 5, percentage: 80 },
    { tag: 'databases', correct: 1, total: 3, percentage: 33.3 },
  ],
  strongestTopics: [{ tag: 'algorithms', correct: 4, total: 5, percentage: 80 }],
  weakestTopics: [{ tag: 'databases', correct: 1, total: 3, percentage: 33.3 }],
  difficultyBreakdown: {
    easy: { correct: 3, total: 3, percentage: 100 },
    medium: { correct: 2, total: 4, percentage: 50 },
    hard: { correct: 1, total: 2, percentage: 50 },
    extreme: { correct: 1, total: 1, percentage: 100 },
  },
  ...overrides,
});

/**
 * A breakdown keyed by a tier the labels do not name. The cast is deliberate:
 * the payload comes from the server, so the panel has to survive a tier the
 * frontend has not been told about.
 */
export const unknownDifficultyBreakdown = {
  legendary: { correct: 1, total: 1, percentage: 100 },
} as StatisticsData['difficultyBreakdown'];

/**
 * Mounts a statistics panel on `makeStats`. Every panel takes the same `stats`
 * prop, so the folklore, grade-the-claim and tiered specs mount them one way.
 */
export const mountStatistics = (component: Component, overrides: Partial<StatisticsData> = {}) =>
  mount(component, { props: { stats: makeStats(overrides) } });
