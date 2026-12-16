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

  const letterLabels = Object.entries(labels);
  for (const [letter, label] of letterLabels) {
    const testName = `reads ${letter} as ${label}`;
    it(testName, () => {
      const readLabel = letterLabel(letter);
      expect(readLabel).toBe(label);
    });
  }

  it('returns an unknown letter unchanged rather than blank', () => {
    const readLabel = letterLabel('Z');
    expect(readLabel).toBe('Z');
  });
});

describe('styleName', () => {
  it('names the decisive, delivery-leaning analyst', () => {
    const name = styleName('DATS');
    expect(name).toBe('The Directive Delivery Analyst');
  });

  it('names the facilitative, people-leaning navigator', () => {
    const name = styleName('FUPC');
    expect(name).toBe('The Facilitative People Navigator');
  });

  it('reads the noun from the second letter only', () => {
    const name = styleName('DUTS');
    expect(name).toBe('The Directive Delivery Navigator');
  });

  it('ignores the fourth letter, which names no part of the style', () => {
    const name = styleName('DATC');
    expect(name).toBe('The Directive Delivery Analyst');
  });

  it('returns an empty name for a code that is not four letters', () => {
    const name = styleName('DAT');
    expect(name).toBe('');
  });
});

describe('axisPosition', () => {
  it('puts a neutral score at the midpoint', () => {
    const position = axisPosition(0);
    expect(position).toBe(50);
  });

  it('puts the maximum positive score at the positive pole', () => {
    const position = axisPosition(MAX_DIMENSION_SCORE);
    expect(position).toBe(100);
  });

  it('puts the maximum negative score at the negative pole', () => {
    const position = axisPosition(-MAX_DIMENSION_SCORE);
    expect(position).toBe(0);
  });

  it('places a half-strength lean a quarter of the way out', () => {
    const position = axisPosition(9);
    expect(position).toBe(75);
  });

  it('clamps a score above the maximum to the pole', () => {
    const aboveMaximum = MAX_DIMENSION_SCORE + 100;
    const position = axisPosition(aboveMaximum);
    expect(position).toBe(100);
  });

  it('clamps a score below the minimum to the pole', () => {
    const belowMinimum = -MAX_DIMENSION_SCORE - 100;
    const position = axisPosition(belowMinimum);
    expect(position).toBe(0);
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
    const testName = `calls a score of ${band.score} ${band.strength}`;
    it(testName, () => {
      const strength = leanStrength(band.score);
      expect(strength).toBe(band.strength);
    });
  }

  const positiveBands = bands.filter(candidate => candidate.score > 0);
  for (const band of positiveBands) {
    const testName = `calls a score of -${band.score} ${band.strength} too`;
    it(testName, () => {
      const negativeScore = -band.score;
      const strength = leanStrength(negativeScore);
      expect(strength).toBe(band.strength);
    });
  }
});
