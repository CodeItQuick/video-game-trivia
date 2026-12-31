import { describe, it, expect } from 'vitest';
import { labelFor, lineFor } from '../../../src/features/lessons/play/toys/draw-your-guess';

// QUIZ-1418.
describe('the line under the verdict', () => {
  it.each([
    [40, "You drew 40% faster. The developers got it wrong too, even after they'd finished."],
    [15, "You drew 15% faster. The developers got it wrong too, even after they'd finished."],
    [5, "You drew 5% faster. The developers got it wrong too, even after they'd finished."],
    [0, "You drew no change. The developers were further off than you, even after they'd finished."],
    [-5, "You drew 5% slower. That's closer than the developers got, even after they'd finished."],
    [-10, "You drew 10% slower. That's closer than the developers got, even after they'd finished."],
    [-40, "You drew 40% slower. That's closer than the developers got, even after they'd finished."],
  ])('answers a guess of %i', (guess, expected) => {
    const line = lineFor(guess);

    expect(line).toBe(expected);
  });
});

describe('the label of a bar', () => {
  it.each([
    [15, '15% faster'],
    [0, 'No change'],
    [-10, '10% slower'],
  ])('names %i in words', (percent, expected) => {
    const label = labelFor(percent);

    expect(label).toBe(expected);
  });
});
