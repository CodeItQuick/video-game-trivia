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
  { percentage: 100, class: 'performance-excellent', fill: 'bg-[#68d391]', chip: 'bg-[rgba(104,211,145,0.2)] text-[#68d391]' },
  { percentage: 80,  class: 'performance-excellent', fill: 'bg-[#68d391]', chip: 'bg-[rgba(104,211,145,0.2)] text-[#68d391]' },
  { percentage: 79,  class: 'performance-good',      fill: 'bg-[#63b3ed]', chip: 'bg-[rgba(99,179,237,0.2)] text-[#63b3ed]' },
  { percentage: 60,  class: 'performance-good',      fill: 'bg-[#63b3ed]', chip: 'bg-[rgba(99,179,237,0.2)] text-[#63b3ed]' },
  { percentage: 59,  class: 'performance-average',   fill: 'bg-[#f6ad55]', chip: 'bg-[rgba(246,173,85,0.2)] text-[#f6ad55]' },
  { percentage: 40,  class: 'performance-average',   fill: 'bg-[#f6ad55]', chip: 'bg-[rgba(246,173,85,0.2)] text-[#f6ad55]' },
  { percentage: 39,  class: 'performance-poor',      fill: 'bg-[#fc8181]', chip: 'bg-[rgba(252,129,129,0.2)] text-[#fc8181]' },
  { percentage: 0,   class: 'performance-poor',      fill: 'bg-[#fc8181]', chip: 'bg-[rgba(252,129,129,0.2)] text-[#fc8181]' },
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
