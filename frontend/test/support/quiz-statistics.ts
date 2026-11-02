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

/** The four tiers a question can be drawn from, in the order they are shown. */
export const DIFFICULTIES = ['easy', 'medium', 'hard', 'extreme'] as const;

export type Difficulty = (typeof DIFFICULTIES)[number];

/**
 * A statistics panel that breaks a sitting down by difficulty. The eight share
 * one template and differ only in what they call each tier.
 */
export interface TieredStatistics {
  id: string;
  component: Component;
  labels: Record<Difficulty, string>;
}

export const tieredStatistics: TieredStatistics[] = [
  {
    id: 'agile',
    component: AgileStatistics,
    labels: {
      easy: '\u{1F7E2} Team Member',
      medium: '\u{1F7E1} Scrum Master',
      hard: '\u{1F7E0} Agile Coach',
      extreme: '\u{1F534} Enterprise Coach',
    },
  },
  {
    id: 'code-quality',
    component: CodeQualityStatistics,
    labels: {
      easy: '\u{1F7E2} Code Reviewer',
      medium: '\u{1F7E1} Clean Coder',
      hard: '\u{1F7E0} Software Craftsperson',
      extreme: '\u{1F534} Principal Engineer',
    },
  },
  {
    id: 'developer',
    component: DeveloperStatistics,
    labels: {
      easy: '\u{1F7E2} Junior Developer',
      medium: '\u{1F7E1} Mid-Level Developer',
      hard: '\u{1F7E0} Senior Developer',
      extreme: '\u{1F534} Staff Developer',
    },
  },
  {
    id: 'devops',
    component: DevopsStatistics,
    labels: {
      easy: '\u{1F7E2} Rookie',
      medium: '\u{1F7E1} SRE',
      hard: '\u{1F7E0} Platform Engineer',
      extreme: '\u{1F534} Staff Platform Engineer',
    },
  },
  {
    id: 'frontend-specialisation',
    component: FrontendStatistics,
    labels: {
      easy: '\u{1F7E2} UI Developer',
      medium: '\u{1F7E1} Frontend Developer',
      hard: '\u{1F7E0} Senior Frontend Engineer',
      extreme: '\u{1F534} Principal Frontend Engineer',
    },
  },
  {
    id: 'security',
    component: SecurityStatistics,
    labels: {
      easy: '\u{1F7E2} Security Analyst',
      medium: '\u{1F7E1} Penetration Tester',
      hard: '\u{1F7E0} Security Engineer',
      extreme: '\u{1F534} CISO',
    },
  },
  {
    id: 'software-testing',
    component: SoftwareTestingStatistics,
    labels: {
      easy: '\u{1F7E2} Junior Tester',
      medium: '\u{1F7E1} QA Engineer',
      hard: '\u{1F7E0} Senior Tester',
      extreme: '\u{1F534} Staff Tester',
    },
  },
  {
    id: 'system-design',
    component: SystemDesignStatistics,
    labels: {
      easy: '\u{1F7E2} Architect',
      medium: '\u{1F7E1} Principal',
      hard: '\u{1F7E0} Staff',
      extreme: '\u{1F534} Distinguished',
    },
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
