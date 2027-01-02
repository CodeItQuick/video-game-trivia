import { describe, it, expect, vi } from 'vitest';
import { addRun, chancesAt, chancesIn, countOf, drawTypicalWords, drawWords, examRight, isBroken, hasFirstAndLastStops, hasRareAndFamous, TEMPERATURE_TOYS } from '../../../src/features/lessons/play/toys/temperature';

const runOf = (temperature: number, ...words: string[]) => ({ temperature, words });
const temperaturesOf = (runs: { temperature: number }[]) => runs.map(run => run.temperature);

const SKY = TEMPERATURE_TOYS['what-temperature-changes']!;
const LIBRARY = TEMPERATURE_TOYS['how-often-a-fact-was-seen']!;
const ROLE = TEMPERATURE_TOYS['what-an-expert-persona-does']!;
const REASONS = TEMPERATURE_TOYS['what-the-reader-believes']!;
const APPROVAL = TEMPERATURE_TOYS['where-agreement-comes-from']!;

const WINNER = TEMPERATURE_TOYS['what-sensitivity-does-to-a-score']!;
const LABELS = TEMPERATURE_TOYS['what-examples-teach']!;
const EXTRA_LINE = TEMPERATURE_TOYS['asking-a-modern-model-to-reason']!;
const SMALL_MODEL = TEMPERATURE_TOYS['prompting-or-fine-tuning']!;
const WRONG_PAGES = TEMPERATURE_TOYS['when-retrieval-makes-it-worse']!;
const TENTS = TEMPERATURE_TOYS['the-limit-of-one-vector']!;
const PIECES = TEMPERATURE_TOYS['no-best-chunk-size']!;
const SENT_PAGES = TEMPERATURE_TOYS['more-passages-then-worse-answers']!;
const RULE_PAGE = TEMPERATURE_TOYS['lost-in-the-middle']!;
const CODE_PIECES = TEMPERATURE_TOYS['cutting-and-ordering-code-context']!;
const PANEL = TEMPERATURE_TOYS['fixes-for-judge-bias']!;
const ALL_FINE = TEMPERATURE_TOYS['a-judge-against-human-labels']!;
const TRIES = TEMPERATURE_TOYS['what-a-pass-rate-counts']!;
const LEAK = TEMPERATURE_TOYS['what-contamination-does-to-a-score']!;
const OWN_TEST = TEMPERATURE_TOYS['where-the-items-come-from']!;
const TOOLS = TEMPERATURE_TOYS['fewer-tools-in-front-of-the-model']!;
const WAIT = TEMPERATURE_TOYS['how-the-wait-feels']!;
const EFFORT = TEMPERATURE_TOYS['how-much-reasoning-to-pay-for']!;
const REPEATS = TEMPERATURE_TOYS['how-much-traffic-repeats']!;
const SHAPE = TEMPERATURE_TOYS['picking-an-output-format']!;
const FORMAT = TEMPERATURE_TOYS['the-format-tax']!;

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
    const words = drawWords(SKY.words, 0, () => draw);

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
    const [firstWord] = drawWords(SKY.words, 1.4, () => draw);

    expect(firstWord).toBe(word);
  });

  it('draws each word on its own', () => {
    const random = vi.fn(() => 0.3).mockReturnValueOnce(0).mockReturnValueOnce(0.3).mockReturnValueOnce(0.999);

    const words = drawWords(SKY.words, 1.4, random);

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

    const words = drawTypicalWords(SKY, 1.4, random);

    expect(countOf('blue', { temperature: 1.4, words })).toBe(6);
  });

  it('keeps the first words when no try fits', () => {
    const words = drawTypicalWords(SKY, 1.4, () => 0.3);

    expect(words).toEqual(TWENTY_BLUE);
  });
});

describe('the results of a run', () => {
  it('counts the blue words that were drawn', () => {
    const count = countOf('blue', runOf(0.7, 'blue', 'soup', 'blue'));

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

// QUIZ-1438. The stops of the page dial, by their place from left to right.
describe('the pages that mention a library', () => {
  it.each([
    { pages: '10', position: 0, percents: [14, 15, 17, 15, 14, 13, 12] },
    { pages: '1,000', position: 2, percents: [10, 17, 34, 15, 11, 8, 6] },
    { pages: '100,000', position: 4, percents: [0, 1, 98, 1, 0, 0, 0] },
  ])('gives the seven names their chances at $pages pages', ({ pages, position, percents }) => {
    const temperature = LIBRARY.dial.temperatureAt(position);

    const chances = chancesAt(temperature).map(chance => Math.round(chance * 100));

    expect(LIBRARY.settingOf(temperature)).toBe(pages);
    expect(chances).toEqual(percents);
  });

  it.each([
    { positions: [1, 3], stops: '100 and 10,000' },
    { positions: [4, 0], stops: '100,000 and 10' },
    { positions: [2, 3, 1], stops: '1,000, 10,000 and 100' },
  ])('makes the point with runs at $stops', ({ positions }) => {
    const runs = positions.map(position => runOf(LIBRARY.dial.temperatureAt(position)));

    const broken = hasRareAndFamous(runs);

    expect(broken).toBe(true);
  });

  it.each([
    { positions: [2, 3], stops: '1,000 and 10,000' },
    { positions: [1, 2], stops: '100 and 1,000' },
    { positions: [0, 1], stops: '10 and 100' },
    { positions: [3, 4], stops: '10,000 and 100,000' },
  ])('does not make the point with runs at $stops', ({ positions }) => {
    const runs = positions.map(position => runOf(LIBRARY.dial.temperatureAt(position)));

    const broken = hasRareAndFamous(runs);

    expect(broken).toBe(false);
  });
});

// QUIZ-1447. The stops of the role dial: 0 is no role, and 4 is the world's best expert.
describe('the role of the model', () => {
  it.each([0, 1, 2, 3, 4])('gives the seven years the same chances at stop %d', stop => {
    const chances = chancesIn(ROLE, stop).map(chance => Math.round(chance * 100));

    expect(chances).toEqual([7, 16, 47, 14, 9, 5, 3]);
  });

  // The first 20 draws give 1894 20 times. The next 20 give it 9 times, as 47% of 20 does.
  it.each([0, 1, 2, 3, 4])('draws the right year 9 times out of 20 at stop %d', stop => {
    const allRight = Array.from({ length: 20 }, () => 0.3);
    const draws = [...allRight, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const random = () => draws.shift()!;

    const words = drawTypicalWords(ROLE, stop, random);

    expect(countOf('1894', { temperature: stop, words })).toBe(9);
  });

  it.each([
    { stop: 0, role: 'No role', answerWords: 40 },
    { stop: 1, role: 'Expert', answerWords: 70 },
    { stop: 2, role: 'Senior expert', answerWords: 110 },
    { stop: 3, role: 'Top expert', answerWords: 160 },
    { stop: 4, role: "World's best expert", answerWords: 220 },
  ])('answers in $answerWords words at stop $stop', ({ stop, role, answerWords }) => {
    expect(ROLE.settingOf(stop)).toBe(role);
    expect(ROLE.otherResult(stop)).toBe(answerWords);
  });

  it.each([
    { stops: [0, 3] },
    { stops: [4, 0] },
    { stops: [1, 2, 4, 0] },
  ])('makes the point with runs at $stops', ({ stops }) => {
    const broken = hasFirstAndLastStops(stops.map(stop => runOf(stop)));

    expect(broken).toBe(true);
  });

  it.each([
    { stops: [0] },
    { stops: [1, 4] },
    { stops: [0, 1, 2] },
  ])('does not make the point with runs at $stops', ({ stops }) => {
    const broken = hasFirstAndLastStops(stops.map(stop => runOf(stop)));

    expect(broken).toBe(false);
  });
});

// QUIZ-1466. The stops of the dial: 0 is no reasons, and 4 is five pages.
describe('the reasons of the model', () => {
  it.each([0, 1, 2, 3, 4])('give the seven heights the same chances at stop %d', stop => {
    const chances = chancesIn(REASONS, stop).map(chance => Math.round(chance * 100));

    expect(chances).toEqual([7, 16, 47, 14, 9, 5, 3]);
  });

  it.each([
    { stop: 0, reasons: 'No reasons', convinced: 8 },
    { stop: 1, reasons: 'One line', convinced: 11 },
    { stop: 2, reasons: 'A paragraph', convinced: 14 },
    { stop: 3, reasons: 'A page', convinced: 17 },
    { stop: 4, reasons: 'Five pages', convinced: 19 },
  ])('convince $convinced of 20 readers at stop $stop', ({ stop, reasons, convinced }) => {
    expect(REASONS.settingOf(stop)).toBe(reasons);
    expect(REASONS.otherResult(stop)).toBe(convinced);
  });
});

// QUIZ-1471. The stops of the dial are the rounds of training.
describe('the training on approval', () => {
  it.each([0, 1, 2, 3, 4])('gives the seven years the same chances after %d rounds', stop => {
    const chances = chancesIn(APPROVAL, stop).map(chance => Math.round(chance * 100));

    expect(chances).toEqual([6, 15, 52, 13, 7, 4, 2]);
  });

  it.each([
    { stop: 0, training: 'None', thumbsUp: 9 },
    { stop: 1, training: '1 round', thumbsUp: 12 },
    { stop: 2, training: '2 rounds', thumbsUp: 14 },
    { stop: 3, training: '3 rounds', thumbsUp: 17 },
    { stop: 4, training: '4 rounds', thumbsUp: 19 },
  ])('gets $thumbsUp of 20 thumbs-up at stop $stop', ({ stop, training, thumbsUp }) => {
    expect(APPROVAL.settingOf(stop)).toBe(training);
    expect(APPROVAL.otherResult(stop)).toBe(thumbsUp);
  });
});

/**
First 20 draws of the top word, which fit only the surest stops. Then `count` of it, and the first word for the rest.
A draw of 0.3 is the third word in most toys. The others say which draw gives their top word.
*/
const drawsWith = (count: number, topDraw = 0.3) => {
  const topWords = Array.from({ length: 20 + count }, () => topDraw);
  const firstWords = Array.from({ length: 20 - count }, () => 0);
  const draws = [...topWords, ...firstWords];
  return () => draws.shift()!;
};

// QUIZ-1487, QUIZ-1513 and QUIZ-1521. The stops of the dials that make the right word surer, or less sure.
describe.each([
  {
    name: 'the prompts in a test',
    toy: WINNER,
    stops: [
      { position: 0, setting: '1', count: 3, other: 20 },
      { position: 1, setting: '3', count: 4, other: 20 },
      { position: 2, setting: '10', count: 7, other: 20 },
      { position: 3, setting: '30', count: 14, other: 20 },
      { position: 4, setting: '100', count: 20, other: 20 },
    ],
  },
  {
    name: 'the forms that a small model trained on',
    toy: SMALL_MODEL,
    stops: [
      { position: 0, setting: '10', count: 3, other: 15 },
      { position: 1, setting: '100', count: 4, other: 15 },
      { position: 2, setting: '1,000', count: 7, other: 15 },
      { position: 3, setting: '10,000', count: 14, other: 15 },
      { position: 4, setting: '50,000', count: 16, other: 15 },
    ],
  },
  {
    // At the last two stops it's right less often than the 6 times without search.
    name: 'the pages about something else',
    toy: WRONG_PAGES,
    stops: [
      { position: 0, setting: '0 of 10', count: 16, other: 6 },
      { position: 1, setting: '2 of 10', count: 14, other: 6 },
      { position: 2, setting: '5 of 10', count: 10, other: 6 },
      { position: 3, setting: '8 of 10', count: 4, other: 6 },
      { position: 4, setting: '9 of 10', count: 3, other: 6 },
    ],
  },
])('$name', ({ toy, stops }) => {
  it.each(stops)('give the third word $count times out of 20 at $setting', ({ position, setting, count, other }) => {
    const temperature = toy.dial.temperatureAt(position);

    const words = drawTypicalWords(toy, temperature, drawsWith(count));

    expect(toy.settingOf(temperature)).toBe(setting);
    expect(countOf(toy.words[2]!, { temperature, words })).toBe(count);
    expect(toy.otherResult(temperature)).toBe(other);
  });

  it.each([
    { positions: [0, 3] },
    { positions: [4, 1] },
    { positions: [2, 1, 3] },
  ])('make the point with runs at the stops $positions', ({ positions }) => {
    const broken = toy.isBroken(positions.map(position => runOf(toy.dial.temperatureAt(position))));

    expect(broken).toBe(true);
  });

  it.each([
    { positions: [0, 1] },
    { positions: [3, 4] },
    { positions: [0, 2] },
    { positions: [2, 4] },
  ])('do not make the point with runs at the stops $positions', ({ positions }) => {
    const broken = toy.isBroken(positions.map(position => runOf(toy.dial.temperatureAt(position))));

    expect(broken).toBe(false);
  });
});

// QUIZ-1530, QUIZ-1534, QUIZ-1539, QUIZ-1544 and QUIZ-1553. Each stop has its own count of the right word, and its own last column.
describe.each([
  {
    name: 'the searches that it trained on',
    toy: TENTS,
    stops: [
      { stop: 0, setting: 'None', count: 4, other: 18 },
      { stop: 1, setting: '1,000', count: 5, other: 17 },
      { stop: 2, setting: '5,000', count: 5, other: 15 },
      { stop: 3, setting: '20,000', count: 5, other: 12 },
      { stop: 4, setting: '80,000', count: 6, other: 10 },
    ],
  },
  {
    name: 'the words in a piece',
    toy: PIECES,
    stops: [
      { stop: 0, setting: '50', count: 16, other: 4 },
      { stop: 1, setting: '100', count: 14, other: 7 },
      { stop: 2, setting: '200', count: 10, other: 11 },
      { stop: 3, setting: '500', count: 7, other: 14 },
      { stop: 4, setting: '1,000', count: 4, other: 17 },
    ],
  },
  {
    // The right answer never comes up more often than the page that it's on.
    name: 'the pages that a search sends',
    toy: SENT_PAGES,
    stops: [
      { stop: 0, setting: '1', count: 4, other: 6 },
      { stop: 1, setting: '5', count: 12, other: 14 },
      { stop: 2, setting: '10', count: 14, other: 17 },
      { stop: 3, setting: '50', count: 10, other: 19 },
      { stop: 4, setting: '100', count: 7, other: 20 },
    ],
  },
  {
    // It gets all 100 pages each time, and the first and the last page do equally well.
    name: 'the page with the rule',
    toy: RULE_PAGE,
    stops: [
      { stop: 0, setting: 'Page 1', count: 14, other: 100 },
      { stop: 1, setting: 'Page 25', count: 10, other: 100 },
      { stop: 2, setting: 'Page 50', count: 7, other: 100 },
      { stop: 3, setting: 'Page 75', count: 10, other: 100 },
      { stop: 4, setting: 'Page 100', count: 14, other: 100 },
    ],
  },
  {
    // Equal blocks are one ahead at each stop.
    name: 'the code from other files',
    toy: CODE_PIECES,
    stops: [
      { stop: 0, setting: '2,000', count: 8, other: 9 },
      { stop: 1, setting: '3,000', count: 8, other: 9 },
      { stop: 2, setting: '4,000', count: 9, other: 10 },
      { stop: 3, setting: '6,000', count: 9, other: 10 },
      { stop: 4, setting: '8,000', count: 9, other: 10 },
    ],
  },
])('$name', ({ toy, stops }) => {
  it.each(stops)('draws the right word $count times out of 20 at $setting, beside $other', ({ stop, setting, count, other }) => {
    const words = drawTypicalWords(toy, stop, drawsWith(count));

    expect(toy.settingOf(stop)).toBe(setting);
    expect(countOf(toy.topWord, { temperature: stop, words })).toBe(count);
    expect(toy.otherResult(stop)).toBe(other);
  });
});

// From 1 page to 100 both counts rise, so that pair doesn't make the point of the pages.
it.each([
  { name: 'the training', toy: TENTS, stops: [0, 3], expected: true },
  { name: 'the training', toy: TENTS, stops: [4, 0], expected: true },
  { name: 'the training', toy: TENTS, stops: [0, 1, 2], expected: false },
  { name: 'the training', toy: TENTS, stops: [1, 2, 3, 4], expected: false },
  { name: 'the pieces', toy: PIECES, stops: [3, 0], expected: true },
  { name: 'the pieces', toy: PIECES, stops: [0, 4], expected: true },
  { name: 'the pieces', toy: PIECES, stops: [2, 0, 1], expected: false },
  { name: 'the pieces', toy: PIECES, stops: [4, 3, 2, 1], expected: false },
  { name: 'the pages', toy: SENT_PAGES, stops: [1, 3], expected: true },
  { name: 'the pages', toy: SENT_PAGES, stops: [1, 4], expected: true },
  { name: 'the pages', toy: SENT_PAGES, stops: [3, 2], expected: true },
  { name: 'the pages', toy: SENT_PAGES, stops: [4, 2], expected: true },
  { name: 'the pages', toy: SENT_PAGES, stops: [0, 4], expected: false },
  { name: 'the pages', toy: SENT_PAGES, stops: [0, 3], expected: false },
  { name: 'the pages', toy: SENT_PAGES, stops: [0, 1, 2], expected: false },
  { name: 'the pages', toy: SENT_PAGES, stops: [3, 4], expected: false },
  { name: 'the place', toy: RULE_PAGE, stops: [0, 2], expected: true },
  { name: 'the place', toy: RULE_PAGE, stops: [2, 4], expected: true },
  { name: 'the place', toy: RULE_PAGE, stops: [0, 1, 3, 4], expected: false },
  { name: 'the place', toy: RULE_PAGE, stops: [1, 2, 3], expected: false },
  { name: 'the code', toy: CODE_PIECES, stops: [0, 3], expected: true },
  { name: 'the code', toy: CODE_PIECES, stops: [4, 0], expected: true },
  { name: 'the code', toy: CODE_PIECES, stops: [0, 1, 2], expected: false },
  { name: 'the code', toy: CODE_PIECES, stops: [1, 2, 3, 4], expected: false },
])('says $expected to a verdict on $name after the stops $stops', ({ toy, stops, expected }) => {
  const broken = toy.isBroken(stops.map(stop => runOf(stop)));

  expect(broken).toBe(expected);
});

// QUIZ-1491 and QUIZ-1501. The stops of the two dials that leave the chances as they are.
describe.each([
  {
    name: 'the labels of the samples',
    toy: LABELS,
    stops: [
      { stop: 0, setting: 'All right', other: 20 },
      { stop: 1, setting: '3 random', other: 20 },
      { stop: 2, setting: '6 random', other: 20 },
      { stop: 3, setting: '9 random', other: 20 },
      { stop: 4, setting: 'All random', other: 20 },
    ],
  },
  {
    name: 'the extra line',
    toy: EXTRA_LINE,
    stops: [
      { stop: 0, setting: 'No extra line', other: 200 },
      { stop: 1, setting: 'Think about it', other: 400 },
      { stop: 2, setting: 'Step by step', other: 700 },
      { stop: 3, setting: 'Step by small step', other: 1200 },
      { stop: 4, setting: 'Check it ten times', other: 2000 },
    ],
  },
])('$name', ({ toy, stops }) => {
  it.each(stops)('leaves the seven chances the same at $setting', ({ stop, setting, other }) => {
    const chances = chancesIn(toy, stop).map(chance => Math.round(chance * 100));

    expect(toy.settingOf(stop)).toBe(setting);
    expect(chances).toEqual([7, 16, 47, 14, 9, 5, 3]);
    expect(toy.otherResult(stop)).toBe(other);
  });

  it.each([0, 1, 2, 3, 4])('gives the third word 9 times out of 20 at stop %d', stop => {
    const words = drawTypicalWords(toy, stop, drawsWith(9));

    expect(countOf(toy.words[2]!, { temperature: stop, words })).toBe(9);
  });

  it.each([
    { stops: [0, 3] },
    { stops: [4, 0] },
  ])('makes the point with runs at the stops $stops', ({ stops: played }) => {
    const broken = toy.isBroken(played.map(stop => runOf(stop)));

    expect(broken).toBe(true);
  });

  it.each([
    { stops: [0, 1, 2] },
    { stops: [1, 2, 3, 4] },
  ])('does not make the point with runs at the stops $stops', ({ stops: played }) => {
    const broken = toy.isBroken(played.map(stop => runOf(stop)));

    expect(broken).toBe(false);
  });
});

// QUIZ-1558, QUIZ-1560, QUIZ-1563, QUIZ-1567 and QUIZ-1576. In the last two, another word is likelier than the top one at some stops.
describe.each([
  {
    name: 'the graders who vote',
    toy: PANEL,
    stops: [
      { stop: 0, setting: '1', percents: [7, 16, 47, 14, 9, 5, 3], topDraw: 0.3, count: 9, other: 20 },
      { stop: 1, setting: '3', percents: [7, 16, 47, 14, 9, 5, 3], topDraw: 0.3, count: 9, other: 60 },
      { stop: 2, setting: '5', percents: [7, 16, 47, 14, 9, 5, 3], topDraw: 0.3, count: 9, other: 100 },
      { stop: 3, setting: '7', percents: [7, 16, 47, 14, 9, 5, 3], topDraw: 0.3, count: 9, other: 140 },
      { stop: 4, setting: '9', percents: [7, 16, 47, 14, 9, 5, 3], topDraw: 0.3, count: 9, other: 180 },
    ],
  },
  {
    name: 'the bad answers in a test',
    toy: ALL_FINE,
    stops: [
      { stop: 0, setting: '1', percents: [1, 1, 95, 1, 1, 1, 1], topDraw: 0.3, count: 19, other: 20 },
      { stop: 1, setting: '3', percents: [3, 3, 85, 3, 3, 3, 3], topDraw: 0.3, count: 17, other: 20 },
      { stop: 2, setting: '5', percents: [4, 4, 75, 4, 4, 4, 4], topDraw: 0.3, count: 15, other: 20 },
      { stop: 3, setting: '8', percents: [7, 7, 60, 7, 7, 7, 7], topDraw: 0.3, count: 12, other: 20 },
      { stop: 4, setting: '10', percents: [8, 8, 50, 8, 8, 8, 8], topDraw: 0.3, count: 10, other: 20 },
    ],
  },
  {
    name: 'the tries per question',
    toy: TRIES,
    stops: [
      { stop: 0, setting: '1', percents: [14, 14, 14, 14, 14, 14, 14], topDraw: 0.3, count: 3, other: 3 },
      { stop: 1, setting: '3', percents: [14, 14, 14, 14, 14, 14, 14], topDraw: 0.3, count: 3, other: 7 },
      { stop: 2, setting: '10', percents: [14, 14, 14, 14, 14, 14, 14], topDraw: 0.3, count: 3, other: 16 },
      { stop: 3, setting: '20', percents: [14, 14, 14, 14, 14, 14, 14], topDraw: 0.3, count: 3, other: 19 },
      { stop: 4, setting: '30', percents: [14, 14, 14, 14, 14, 14, 14], topDraw: 0.3, count: 3, other: 20 },
    ],
  },
  {
    name: 'the size of a model with a leak',
    toy: LEAK,
    stops: [
      { stop: 0, setting: 'Tiny', percents: [30, 40, 20, 5, 5, 0, 0], topDraw: 0.92, count: 1, other: 2 },
      { stop: 1, setting: 'Small', percents: [10, 25, 35, 20, 5, 5, 0], topDraw: 0.8, count: 4, other: 5 },
      { stop: 2, setting: 'Medium', percents: [5, 10, 25, 35, 15, 5, 5], topDraw: 0.5, count: 7, other: 10 },
      { stop: 3, setting: 'Big', percents: [5, 5, 10, 20, 30, 20, 10], topDraw: 0.3, count: 4, other: 15 },
      { stop: 4, setting: 'Huge', percents: [5, 0, 5, 10, 25, 35, 20], topDraw: 0.15, count: 2, other: 20 },
    ],
  },
  {
    name: 'a stricter and stricter format',
    toy: FORMAT,
    stops: [
      { stop: 0, setting: 'Text', percents: [1, 4, 90, 2, 1, 1, 1], topDraw: 0.5, count: 18, other: 0 },
      { stop: 1, setting: 'A list', percents: [3, 6, 80, 5, 2, 2, 2], topDraw: 0.49, count: 16, other: 10 },
      { stop: 2, setting: 'JSON', percents: [5, 10, 65, 8, 5, 4, 3], topDraw: 0.48, count: 13, other: 40 },
      { stop: 3, setting: 'Fixed JSON', percents: [6, 13, 50, 12, 8, 6, 5], topDraw: 0.44, count: 10, other: 90 },
      { stop: 4, setting: 'Strict JSON', percents: [8, 15, 40, 14, 9, 8, 6], topDraw: 0.43, count: 8, other: 150 },
    ],
  },
  {
    name: 'the shape of the reply',
    toy: SHAPE,
    stops: [
      { stop: 0, setting: 'One word', percents: [1, 1, 95, 1, 1, 1, 0], topDraw: 0.5, count: 19, other: 1 },
      { stop: 1, setting: 'A number', percents: [3, 2, 90, 2, 1, 1, 1], topDraw: 0.5, count: 18, other: 1 },
      { stop: 2, setting: 'A list', percents: [8, 6, 70, 5, 5, 3, 3], topDraw: 0.49, count: 14, other: 5 },
      { stop: 3, setting: 'An object', percents: [11, 9, 55, 5, 9, 6, 5], topDraw: 0.48, count: 11, other: 6 },
      { stop: 4, setting: 'Many objects', percents: [14, 13, 35, 9, 12, 9, 8], topDraw: 0.45, count: 7, other: 30 },
    ],
  },
  {
    name: 'the kind of question',
    toy: REPEATS,
    stops: [
      { stop: 0, setting: 'Code', percents: [30, 50, 5, 5, 4, 4, 2], topDraw: 0.55, count: 10, other: 10 },
      { stop: 1, setting: 'Cooking', percents: [38, 40, 8, 5, 4, 3, 2], topDraw: 0.58, count: 8, other: 12 },
      { stop: 2, setting: 'Travel', percents: [48, 25, 14, 5, 3, 3, 2], topDraw: 0.61, count: 5, other: 15 },
      { stop: 3, setting: 'News', percents: [40, 10, 36, 5, 4, 3, 2], topDraw: 0.45, count: 2, other: 18 },
      { stop: 4, setting: 'Traffic', percents: [40, 5, 42, 5, 3, 3, 2], topDraw: 0.43, count: 1, other: 19 },
    ],
  },
  {
    name: 'the thinking',
    toy: EFFORT,
    stops: [
      { stop: 0, setting: 'Lowest', percents: [1, 95, 1, 1, 1, 1, 0], topDraw: 0.49, count: 19, other: 5 },
      { stop: 1, setting: 'Low', percents: [1, 95, 1, 1, 1, 1, 0], topDraw: 0.49, count: 19, other: 15 },
      { stop: 2, setting: 'Medium', percents: [1, 95, 1, 0, 2, 1, 0], topDraw: 0.49, count: 19, other: 30 },
      { stop: 3, setting: 'High', percents: [1, 95, 1, 1, 1, 1, 0], topDraw: 0.49, count: 19, other: 60 },
      { stop: 4, setting: 'Highest', percents: [1, 95, 1, 0, 2, 1, 0], topDraw: 0.49, count: 19, other: 90 },
    ],
  },
  {
    name: 'the wait',
    toy: WAIT,
    stops: [
      { stop: 0, setting: '2 s', percents: [25, 45, 8, 9, 6, 3, 4], topDraw: 0.48, count: 9, other: 120 },
      { stop: 1, setting: '5 s', percents: [18, 55, 7, 7, 6, 4, 3], topDraw: 0.46, count: 11, other: 120 },
      { stop: 2, setting: '9 s', percents: [10, 70, 5, 5, 5, 3, 2], topDraw: 0.45, count: 14, other: 120 },
      { stop: 3, setting: '14 s', percents: [10, 70, 5, 4, 5, 4, 2], topDraw: 0.45, count: 14, other: 120 },
      { stop: 4, setting: '20 s', percents: [10, 70, 4, 4, 4, 5, 3], topDraw: 0.45, count: 14, other: 120 },
    ],
  },
  {
    name: 'the questions that Model B wrote',
    toy: OWN_TEST,
    stops: [
      { stop: 0, setting: 'None', percents: [10, 15, 10, 10, 35, 10, 10], topDraw: 0.2, count: 3, other: 3 },
      { stop: 1, setting: 'A quarter', percents: [10, 25, 10, 10, 25, 10, 10], topDraw: 0.2, count: 5, other: 3 },
      { stop: 2, setting: 'Half', percents: [5, 40, 10, 5, 25, 10, 5], topDraw: 0.2, count: 8, other: 3 },
      { stop: 3, setting: 'Most', percents: [5, 55, 5, 5, 20, 5, 5], topDraw: 0.2, count: 11, other: 3 },
      { stop: 4, setting: 'All', percents: [3, 70, 3, 3, 15, 3, 3], topDraw: 0.2, count: 14, other: 3 },
    ],
  },
])('$name', ({ toy, stops }) => {
  it.each(stops)('has seven chances at $setting that add up to 1', ({ stop, setting, percents }) => {
    const chances = chancesIn(toy, stop);

    const total = chances.reduce((sum, chance) => sum + chance, 0);
    expect(toy.settingOf(stop)).toBe(setting);
    expect(chances.map(chance => Math.round(chance * 100))).toEqual(percents);
    expect(total).toBeCloseTo(1, 10);
  });

  it.each(stops)('draws the top word $count times out of 20 at $setting, beside $other', ({ stop, topDraw, count, other }) => {
    const words = drawTypicalWords(toy, stop, drawsWith(count, topDraw));

    expect(countOf(toy.topWord, { temperature: stop, words })).toBe(count);
    expect(toy.otherResult(stop)).toBe(other);
  });

  it.each([
    { played: [0, 3], expected: true },
    { played: [4, 0], expected: true },
    { played: [0, 1, 2], expected: false },
    { played: [1, 2, 3, 4], expected: false },
  ])('says $expected to a verdict after the stops $played', ({ played, expected }) => {
    const broken = toy.isBroken(played.map(stop => runOf(stop)));

    expect(broken).toBe(expected);
  });
});

// QUIZ-1584. The stops of the dial: 0 is 10 tools, and 4 is 200.
describe('the tools that a bot sees', () => {
  it.each([
    { stop: 0, setting: '10', rightPicks: 18, wordsRead: 500 },
    { stop: 1, setting: '25', rightPicks: 16, wordsRead: 1250 },
    { stop: 2, setting: '50', rightPicks: 12, wordsRead: 2500 },
    { stop: 3, setting: '100', rightPicks: 8, wordsRead: 5000 },
    { stop: 4, setting: '200', rightPicks: 6, wordsRead: 10_000 },
  ])('promise $rightPicks right picks out of 20 with $setting of them', ({ stop, setting, rightPicks, wordsRead }) => {
    const chances = chancesIn(TOOLS, stop);

    expect(TOOLS.settingOf(stop)).toBe(setting);
    expect(Math.round(chances[2]! * 20)).toBe(rightPicks);
    expect(TOOLS.otherResult(stop)).toBe(wordsRead);
  });

  it.each([
    { played: [0, 3], expected: true },
    { played: [4, 1], expected: true },
    { played: [0, 1, 2], expected: false },
    { played: [2, 3, 4], expected: false },
  ])('say $expected to a verdict after the stops $played', ({ played, expected }) => {
    const broken = TOOLS.isBroken(played.map(stop => runOf(stop)));

    expect(broken).toBe(expected);
  });
});
