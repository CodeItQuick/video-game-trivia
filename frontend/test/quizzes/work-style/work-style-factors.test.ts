import { describe, it, expect } from 'vitest';
import {
  WORK_STYLE_FACTOR_ORDER,
  toFactorScores,
  describeFactorBand,
} from '../../../src/quizzes/work-style/work-style-factors';

describe('WORK_STYLE_FACTOR_ORDER', () => {
  it('lists the nine factor slugs in display order', () => {
    expect(WORK_STYLE_FACTOR_ORDER).toEqual([
      'patience',
      'communication',
      'cooperation',
      'do-it-now',
      'ownership',
      'perseverance',
      'attention-to-detail',
      'openness-to-change',
      'locus-of-control',
    ]);
  });
});

describe('toFactorScores', () => {
  it('labels a factor with its display name', () => {
    expect(toFactorScores({ 'do-it-now': 62 })).toEqual([
      { slug: 'do-it-now', label: 'Do It Now Approach', score: 62 },
    ]);
  });

  it('returns factors in display order, not payload order', () => {
    const scores = toFactorScores({ 'locus-of-control': 30, patience: 80 });
    const slugs = scores.map(factor => factor.slug);
    expect(slugs).toEqual(['patience', 'locus-of-control']);
  });

  it('skips an absent factor rather than showing it as zero', () => {
    const scores = toFactorScores({ patience: 80 });
    const slugs = scores.map(factor => factor.slug);
    expect(slugs).toEqual(['patience']);
  });

  it('keeps a genuine zero score, which is not the same as absent', () => {
    expect(toFactorScores({ patience: 0 })).toEqual([
      { slug: 'patience', label: 'Patience', score: 0 },
    ]);
  });

  it('returns nothing for a missing profile', () => {
    expect(toFactorScores(undefined)).toEqual([]);
  });

  it('ignores a slug the instrument does not measure', () => {
    expect(toFactorScores({ 'not-a-factor': 99 })).toEqual([]);
  });
});

describe('describeFactorBand', () => {
  const bands = [
    { score: 100, description: 'a defining strength' },
    { score: 75, description: 'a defining strength' },
    { score: 74, description: 'a consistent strength' },
    { score: 55, description: 'a consistent strength' },
    { score: 54, description: 'balanced' },
    { score: 45, description: 'balanced' },
    { score: 44, description: 'situational' },
    { score: 25, description: 'situational' },
    { score: 24, description: 'a development area' },
    { score: 0, description: 'a development area' },
  ];

  for (const band of bands) {
    it(`calls a score of ${band.score} ${band.description}`, () => {
      expect(describeFactorBand(band.score)).toBe(band.description);
    });
  }
});
