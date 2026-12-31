import { describe, it, expect, vi } from 'vitest';
import { addRun, blueCount, chancesAt, drawTypicalWords, drawWords, examRight, isBroken } from '../../../src/features/lessons/play/toys/temperature';

const runOf = (temperature: number, ...words: string[]) => ({ temperature, words });
const temperaturesOf = (runs: { temperature: number }[]) => runs.map(run => run.temperature);

const TWENTY_BLUE = [
  'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue',
  'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue',
];

// The number just under 1, which Math.random never passes.
const HIGHEST_DRAW = 1 - Number.EPSILON / 2;

// QUIZ-1408.
describe('the chance of each word', () => {
  it('spreads over all seven words at a high temperature', () => {
    const chances = chancesAt(1.4);

    const percents = chances.map(chance => Math.round(chance * 100));
    expect(percents).toEqual([10, 17, 31, 15, 12, 9, 7]);
  });

  it('leaves only blue at 0', () => {
    const chances = chancesAt(0);

    expect(chances).toEqual([0, 0, 1, 0, 0, 0, 0]);
  });
});

describe('drawing 20 words', () => {
  it.each([0, 0.5, 0.999])('gives blue 20 times at 0, for a draw of %d', draw => {
    const words = drawWords(0, () => draw);

    expect(words).toEqual(TWENTY_BLUE);
  });

  // At 1.4, full ends at 0.104, clear at 0.270, blue at 0.578,
  // grey at 0.730, dark at 0.846 and falling at 0.934.
  it.each([
    { draw: 0, word: 'full' },
    { draw: 0.1, word: 'full' },
    { draw: 0.11, word: 'clear' },
    { draw: 0.26, word: 'clear' },
    { draw: 0.28, word: 'blue' },
    { draw: 0.57, word: 'blue' },
    { draw: 0.58, word: 'grey' },
    { draw: 0.74, word: 'dark' },
    { draw: 0.85, word: 'falling' },
    { draw: 0.94, word: 'soup' },
    { draw: HIGHEST_DRAW, word: 'soup' },
  ])('gives $word for a draw of $draw at 1.4', ({ draw, word }) => {
    const [firstWord] = drawWords(1.4, () => draw);

    expect(firstWord).toBe(word);
  });

  it('draws each word on its own', () => {
    const random = vi.fn(() => 0.3).mockReturnValueOnce(0).mockReturnValueOnce(0.3).mockReturnValueOnce(0.999);

    const words = drawWords(1.4, random);

    expect(words).toHaveLength(20);
    expect(words.slice(0, 4)).toEqual(['full', 'blue', 'soup', 'blue']);
  });
});

describe('drawing words that fit the bars', () => {
  // The first 20 draws give blue 20 times. The next 20 give it 6 times, as 31% of 20 does.
  it('draws again until blue comes up as often as its bar says', () => {
    const allBlue = TWENTY_BLUE.map(() => 0.3);
    const draws = [...allBlue, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const random = () => draws.shift()!;

    const words = drawTypicalWords(1.4, random);

    expect(blueCount({ temperature: 1.4, words })).toBe(6);
  });

  it('keeps the first words when no try fits', () => {
    const words = drawTypicalWords(1.4, () => 0.3);

    expect(words).toEqual(TWENTY_BLUE);
  });
});

describe('the results of a run', () => {
  it('counts the blue words that were drawn', () => {
    const count = blueCount(runOf(0.7, 'blue', 'soup', 'blue'));

    expect(count).toBe(2);
  });

  it.each([
    { temperature: 0, right: 15 },
    { temperature: 1, right: 15 },
    { temperature: 1.1, right: 14 },
  ])('gives $right right exam answers at $temperature', ({ temperature, right }) => {
    const answers = examRight(temperature);

    expect(answers).toBe(right);
  });
});

describe('the runs that stay in the table', () => {
  it('keeps the runs in the order they were made', () => {
    const runs = addRun([runOf(0.7)], runOf(0.1));

    expect(temperaturesOf(runs)).toEqual([0.7, 0.1]);
  });

  it('replaces the first run at a temperature with the second', () => {
    const runs = addRun([runOf(0.7, 'blue'), runOf(0.1)], runOf(0.7, 'soup'));

    expect(runs).toEqual([{ temperature: 0.1, words: [] }, { temperature: 0.7, words: ['soup'] }]);
  });

  it('drops the oldest of five', () => {
    const runs = addRun([runOf(0.7), runOf(0.1), runOf(1.4), runOf(0.3)], runOf(1));

    expect(temperaturesOf(runs)).toEqual([0.1, 1.4, 0.3, 1]);
  });
});

describe('breaking the belief', () => {
  it.each([
    { temperatures: [0.7, 1.2] },
    { temperatures: [0.2, 0.7] },
    { temperatures: [0.7, 0.1] },
    { temperatures: [0.7, 0.9, 0.4, 0.3] },
  ])('takes two runs 0.5 or more apart: $temperatures', ({ temperatures }) => {
    const broken = isBroken(temperatures.map(temperature => runOf(temperature)));

    expect(broken).toBe(true);
  });

  it.each([
    { temperatures: [] },
    { temperatures: [0.7] },
    { temperatures: [0.7, 1.1] },
    { temperatures: [0.7, 0.9, 1.1] },
  ])('does not happen with $temperatures', ({ temperatures }) => {
    const broken = isBroken(temperatures.map(temperature => runOf(temperature)));

    expect(broken).toBe(false);
  });
});
