import { describe, it, expect } from 'vitest';
import {
  getPerformanceClass,
  getPerformanceChipClass,
  getPerformanceFillClass,
  difficultyLabel,
} from '../../src/quizzes/statistics-types';

// QUIZ-627: a tier is named as a difficulty, never as a rank.
const tierNames = [
  { difficulty: 'easy', label: '🟢 Easy' },
  { difficulty: 'medium', label: '🟡 Medium' },
  { difficulty: 'hard', label: '🟠 Hard' },
  { difficulty: 'extreme', label: '🔴 Expert' },
];

describe('difficultyLabel', () => {
  for (const tier of tierNames) {
    it(`names the ${tier.difficulty} tier ${tier.label}`, () => {
      expect(difficultyLabel(tier.difficulty)).toBe(tier.label);
    });
  }

  it('names a tier it does not know by its key', () => {
    expect(difficultyLabel('legendary')).toBe('legendary');
  });
});

// The three helpers share one band ladder: 80, 60 and 40 are the boundaries,
// and each band is inclusive of its lower bound. Each row is the lowest
// percentage that still earns the band, and the one below it.
const bands = [
  { percentage: 100, class: 'performance-excellent', fill: 'bg-sage-hover', chip: 'bg-surface border border-sage text-sage-hover' },
  { percentage: 80,  class: 'performance-excellent', fill: 'bg-sage-hover', chip: 'bg-surface border border-sage text-sage-hover' },
  { percentage: 79,  class: 'performance-good',      fill: 'bg-sage',       chip: 'bg-surface border border-border-control text-text-primary' },
  { percentage: 60,  class: 'performance-good',      fill: 'bg-sage',       chip: 'bg-surface border border-border-control text-text-primary' },
  { percentage: 59,  class: 'performance-average',   fill: 'bg-amber',      chip: 'bg-surface border border-amber text-amber' },
  { percentage: 40,  class: 'performance-average',   fill: 'bg-amber',      chip: 'bg-surface border border-amber text-amber' },
  { percentage: 39,  class: 'performance-poor',      fill: 'bg-rose',       chip: 'bg-surface border border-rose text-error-text' },
  { percentage: 0,   class: 'performance-poor',      fill: 'bg-rose',       chip: 'bg-surface border border-rose text-error-text' },
];

describe('getPerformanceClass', () => {
  for (const band of bands) {
    it(`grades ${band.percentage}% as ${band.class}`, () => {
      expect(getPerformanceClass(band.percentage)).toBe(band.class);
    });
  }
});

describe('getPerformanceFillClass', () => {
  for (const band of bands) {
    it(`fills ${band.percentage}% with ${band.fill}`, () => {
      expect(getPerformanceFillClass(band.percentage)).toBe(band.fill);
    });
  }
});

describe('getPerformanceChipClass', () => {
  for (const band of bands) {
    it(`chips ${band.percentage}% as ${band.chip}`, () => {
      expect(getPerformanceChipClass(band.percentage)).toBe(band.chip);
    });
  }
});
