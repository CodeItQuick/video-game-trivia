import { describe, it, expect } from 'vitest';
import {
  leadershipDimensions,
  letterLabel,
  styleName,
  axisPosition,
  leanStrength,
  MAX_DIMENSION_SCORE,
} from '../../../src/quizzes/leadership/leadership-dimensions';

describe('leadershipDimensions', () => {
  it('lists the four bipolar dimensions in display order', () => {
    const keys = leadershipDimensions.map(dimension => dimension.key);
    expect(keys).toEqual(['DF', 'AU', 'TP', 'SC']);
  });

  it('keys each dimension by its own two pole letters', () => {
    const letterPairs = leadershipDimensions.map(
      dimension => dimension.positive.letter + dimension.negative.letter,
    );
    expect(letterPairs).toEqual(['DF', 'AU', 'TP', 'SC']);
  });
});

describe('letterLabel', () => {
  const labels = {
    D: 'Directive', F: 'Facilitative',
    A: 'Analytical', U: 'Intuitive',
    T: 'Task-Focused', P: 'People-Focused',
    S: 'Assertive', C: 'Collaborative',
  };

  for (const [letter, label] of Object.entries(labels)) {
    it(`reads ${letter} as ${label}`, () => {
      expect(letterLabel(letter)).toBe(label);
    });
  }

  it('returns an unknown letter unchanged rather than blank', () => {
    expect(letterLabel('Z')).toBe('Z');
  });
});

describe('styleName', () => {
  it('names the decisive, delivery-leaning analyst', () => {
    expect(styleName('DATS')).toBe('The Directive Delivery Analyst');
  });

  it('names the facilitative, people-leaning navigator', () => {
    expect(styleName('FUPC')).toBe('The Facilitative People Navigator');
  });

  it('reads the noun from the second letter only', () => {
    expect(styleName('DUTS')).toBe('The Directive Delivery Navigator');
  });

  it('ignores the fourth letter, which names no part of the style', () => {
    expect(styleName('DATC')).toBe(styleName('DATS'));
  });

  it('returns an empty name for a code that is not four letters', () => {
    expect(styleName('DAT')).toBe('');
  });
});

describe('axisPosition', () => {
  it('puts a neutral score at the midpoint', () => {
    expect(axisPosition(0)).toBe(50);
  });

  it('puts the maximum positive score at the positive pole', () => {
    expect(axisPosition(MAX_DIMENSION_SCORE)).toBe(100);
  });

  it('puts the maximum negative score at the negative pole', () => {
    expect(axisPosition(-MAX_DIMENSION_SCORE)).toBe(0);
  });

  it('places a half-strength lean a quarter of the way out', () => {
    expect(axisPosition(9)).toBe(75);
  });

  it('clamps a score above the maximum to the pole', () => {
    expect(axisPosition(MAX_DIMENSION_SCORE + 100)).toBe(100);
  });

  it('clamps a score below the minimum to the pole', () => {
    expect(axisPosition(-MAX_DIMENSION_SCORE - 100)).toBe(0);
  });
});

describe('leanStrength', () => {
  const bands = [
    { score: 0, strength: 'Balanced' },
    { score: 1, strength: 'Slight' },
    { score: 4, strength: 'Slight' },
    { score: 5, strength: 'Clear' },
    { score: 10, strength: 'Clear' },
    { score: 11, strength: 'Strong' },
    { score: 18, strength: 'Strong' },
  ];

  for (const band of bands) {
    it(`calls a score of ${band.score} ${band.strength}`, () => {
      expect(leanStrength(band.score)).toBe(band.strength);
    });
  }

  const positiveBands = bands.filter(candidate => candidate.score > 0);
  for (const band of positiveBands) {
    it(`calls a score of -${band.score} ${band.strength} too`, () => {
      expect(leanStrength(-band.score)).toBe(band.strength);
    });
  }
});
