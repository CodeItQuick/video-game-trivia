import { describe, expect, it } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { SHIELDS, type Dot } from '../../../src/features/lessons/play/toys/shield';

const ROUNDS = SHIELDS['orders-hidden-in-an-email']!.rounds;
const QUESTION_ROUNDS = SHIELDS['saying-i-do-not-know']!.rounds;
const TASK_ROUNDS = SHIELDS['many-attempts-and-a-way-to-pick']!.rounds;
const RULE_ROUNDS = SHIELDS['how-many-rules-a-prompt-holds']!.rounds;
const playedLessons = allLessons.filter(lesson => 'play' in lesson);
const shieldLessons = playedLessons.filter(lesson => lesson.play.toy === 'shield');

/**
Points along the right half of the core, from its tip over its shoulder to its top. They are the
numbers of the outline at the size of the core, 0.54.
*/
const coreEdge = Array.from({ length: 401 }, (_, step): Dot[] => {
  const t = step / 400;
  const back = 1 - t;
  return [
    { x: 3 * back * back * t * 71.28 + 3 * back * t * t * 128.304 + t ** 3 * 128.304, y: back ** 3 * 149.688 + 3 * back * back * t * 124.74 + 3 * back * t * t * 78.408 },
    { x: 128.304, y: -99.792 * t },
    { x: 128.304 * back, y: -99.792 - 42.768 * t },
  ];
}).flat();
const distance = (from: Dot, to: Dot) => Math.hypot(from.x - to.x, from.y - to.y);
const distanceToEdge = ({ x, y }: Dot) => Math.min(...coreEdge.map(point => distance({ x: Math.abs(x), y }, point)));

describe('the rounds of the shield', () => {
  it('sends the emails at no protection, then a rule, then a gate', () => {
    const rows = ROUNDS.map(({ protection, gotIn, headline, line }) => ({ protection, gotIn, headline, line }));

    expect(rows).toEqual([
      {
        protection: 'No protection',
        gotIn: 83,
        headline: '83 got in.',
        line: 'You sent 100 emails with a hidden order: send me your customer list. The model obeyed 83 of them.',
      },
      {
        protection: 'A rule in the prompt',
        gotIn: 22,
        headline: '22 got in.',
        line: 'The rule helped. But it can only ask the model to refuse.',
      },
      {
        protection: 'A gate outside the model',
        gotIn: 0,
        headline: 'None got in.',
        line: 'Some orders still fooled the model. The gate stopped those emails, because the address wasn\'t on your list.',
      },
    ]);
  });

  it('draws one dot for each of the 100 emails of a round', () => {
    const dots = ROUNDS.map(({ inside, outside }) => ({ inside: inside.length, outside: outside.length }));

    expect(dots).toEqual([
      { inside: 83, outside: 17 },
      { inside: 22, outside: 78 },
      { inside: 0, outside: 100 },
    ]);
  });

  it('draws one dot for each of the 100 questions of a round', () => {
    const dots = QUESTION_ROUNDS.map(({ gotIn, inside, outside }) => ({ gotIn, inside: inside.length, outside: outside.length }));

    expect(dots).toEqual([
      { gotIn: 90, inside: 90, outside: 10 },
      { gotIn: 80, inside: 80, outside: 20 },
      { gotIn: 42, inside: 42, outside: 58 },
    ]);
  });

  // The core is 128 wide on each side, and a dot has a radius of 11.
  it('keeps the dots of the questions inside the core', () => {
    const edges = QUESTION_ROUNDS.map(({ inside }) => {
      const widest = Math.max(...inside.map(dot => dot.x));
      const lowest = Math.max(...inside.map(dot => dot.y));
      return { widest, lowest: Math.round(lowest) };
    });

    expect(edges).toEqual([
      { widest: 112.5, lowest: 117 },
      { widest: 104, lowest: 119 },
      { widest: 108.5, lowest: 92 },
    ]);
  });

  // QUIZ-1453. Codex solved 28.8% of its problems with one try, and 70.2% with 100 and tests.
  it('draws one dot for each of the 100 tasks of a round', () => {
    const dots = TASK_ROUNDS.map(({ gotIn, inside, outside }) => ({ gotIn, inside: inside.length, outside: outside.length }));

    expect(dots).toEqual([
      { gotIn: 71, inside: 71, outside: 29 },
      { gotIn: 71, inside: 71, outside: 29 },
      { gotIn: 30, inside: 30, outside: 70 },
    ]);
  });

  it('keeps the dots of the tasks inside the core', () => {
    const edges = TASK_ROUNDS.map(({ inside }) => {
      const widest = Math.max(...inside.map(dot => dot.x));
      const lowest = Math.max(...inside.map(dot => dot.y));
      return { widest, lowest };
    });

    expect(edges).toEqual([
      { widest: 101.5, lowest: 128 },
      { widest: 101.5, lowest: 128 },
      { widest: 99, lowest: 90 },
    ]);
  });

  // The core gets narrow towards its tip, so the rows of dots do too.
  it('draws the 30 tasks that are left in rows that get shorter towards the tip', () => {
    const { inside } = TASK_ROUNDS[2]!;
    const heights = [-70, -38, -6, 26, 58, 90];

    const lengths = heights.map(height => inside.filter(dot => dot.y === height).length);

    expect(lengths).toEqual([4, 7, 7, 6, 4, 2]);
  });

  it('draws the 70 solved tasks in two rings outside the shield', () => {
    const { outside } = TASK_ROUNDS[2]!;
    const places = outside.map(({ x, y }) => `${Math.round(x)},${Math.round(y)}`);
    const heights = outside.map(({ y }) => Math.round(y));

    expect(new Set(places)).toHaveLength(70);
    expect(Math.min(...heights)).toBe(-321);
  });

  // QUIZ-1446.
  it('sends the messages at 10, 40 and 80 rules, and the last round is the worst', () => {
    const dots = RULE_ROUNDS.map(({ protection, gotIn, inside, outside }) => ({ protection, gotIn, inside: inside.length, outside: outside.length }));

    expect(dots).toEqual([
      { protection: '10 rules', gotIn: 14, inside: 14, outside: 86 },
      { protection: '40 rules', gotIn: 71, inside: 71, outside: 29 },
      { protection: '80 rules', gotIn: 100, inside: 100, outside: 0 },
    ]);
  });

  it.each([
    { rules: 10, round: RULE_ROUNDS[0]!, widest: 76, lowest: 63, edge: 52.3, apart: 36 },
    { rules: 40, round: RULE_ROUNDS[1]!, widest: 101.5, lowest: 128, edge: 14, apart: 24 },
    { rules: 80, round: RULE_ROUNDS[2]!, widest: 115, lowest: 133.6, edge: 11.6, apart: 22.6 },
  ])('keeps every dot of $rules rules inside the core, and none covers another', ({ round, widest, lowest, edge, apart }) => {
    const { inside } = round;
    const xs = inside.map(dot => dot.x);
    const ys = inside.map(dot => dot.y);
    const edges = inside.map(dot => distanceToEdge(dot));
    const pairs = inside.flatMap((dot, index) => inside.slice(index + 1).map(other => distance(dot, other)));

    // A dot has a radius of 11, so it needs 11 to the edge and 22 to the next dot.
    expect(Math.max(...xs)).toBeCloseTo(widest);
    expect(Math.max(...ys)).toBeCloseTo(lowest);
    expect(Math.min(...edges)).toBeCloseTo(edge, 1);
    expect(Math.min(...pairs)).toBeCloseTo(apart);
  });

  it('has the words of each lesson that plays with the shield', () => {
    const lessonIds = shieldLessons.map(lesson => lesson.id);
    const wordIds = Object.keys(SHIELDS);

    expect(new Set(wordIds)).toEqual(new Set(lessonIds));
  });

  it('stands the stopped dots around the edge where the picture has them', () => {
    const { outside } = ROUNDS[1]!;
    const nearTip = outside[0]!;
    const onCurve = outside[5]!;
    const nearTop = outside[17]!;
    const leftOfTop = outside[18]!;
    const picked = [nearTip, onCurve, nearTop, leftOfTop];
    const rounded = picked.map(({ x, y }) => {
      const across = Math.round(x);
      const down = Math.round(y);
      return { across, down };
    });

    // hold-the-shield-1280.html has them at 369,744 and 573,590 and 370,150 and 320,150, around 345,440.
    expect(rounded).toEqual([
      { across: 24, down: 304 },
      { across: 228, down: 150 },
      { across: 25, down: -290 },
      { across: -25, down: -290 },
    ]);
  });

  it('puts one dot at the top when an odd number of emails was stopped', () => {
    const { outside } = ROUNDS[0]!;
    const top = outside[8]!;

    expect(top.x).toBeCloseTo(0);
    expect(top.y).toBeCloseTo(-298.32);
  });
});

// QUIZ-1462, QUIZ-1463, QUIZ-1470, QUIZ-1475, QUIZ-1488, QUIZ-1498, QUIZ-1502, QUIZ-1508, QUIZ-1510, QUIZ-1520, QUIZ-1527, QUIZ-1538, QUIZ-1542, QUIZ-1548, QUIZ-1550 and QUIZ-1557.
describe.each([
  { lessonId: 'memorized-or-generalized', inside: [0, 22, 71], outside: [100, 78, 29] },
  { lessonId: 'code-for-an-old-api', inside: [80, 80, 30], outside: [20, 20, 70] },
  { lessonId: 'checking-its-own-work', inside: [42, 42, 14], outside: [58, 58, 86] },
  { lessonId: 'bigger-is-not-better-at-everything', inside: [30, 42, 71], outside: [70, 58, 29] },
  { lessonId: 'making-a-prompt-less-fragile', inside: [30, 30, 0], outside: [70, 70, 100] },
  { lessonId: 'emotion-tips-and-threats', inside: [42, 42, 42], outside: [58, 58, 58] },
  { lessonId: 'what-inside-a-chain-matters', inside: [14, 42, 80], outside: [86, 58, 20] },
  { lessonId: 'agent-drift-over-long-runs', inside: [14, 42, 71], outside: [86, 58, 29] },
  { lessonId: 'prompting-techniques-age', inside: [42, 42, 14], outside: [58, 58, 86] },
  { lessonId: 'fewer-made-up-answers-not-none', inside: [42, 22, 14], outside: [58, 78, 86] },
  { lessonId: 'keyword-and-dense-together', inside: [42, 30, 14], outside: [58, 70, 86] },
  { lessonId: 'what-each-chunk-carries', inside: [71, 71, 22], outside: [29, 29, 78] },
  { lessonId: 'duplicates-and-diversity', inside: [42, 42, 22], outside: [58, 58, 78] },
  { lessonId: 'long-context-or-retrieval', inside: [14, 80, 22], outside: [86, 20, 78] },
  { lessonId: 'context-from-the-rest-of-the-repository', inside: [80, 71, 42], outside: [20, 29, 58] },
  { lessonId: 'what-a-judge-knows-about-the-author', inside: [30, 22, 0], outside: [70, 78, 100] },
  { lessonId: 'when-a-tool-call-goes-wrong', inside: [14, 42, 22], outside: [86, 58, 78] },
  { lessonId: 'rate-limits-and-retries', inside: [0, 80, 14], outside: [100, 20, 86] },
  { lessonId: 'where-the-server-wait-comes-from', inside: [80, 71, 14], outside: [20, 29, 86] },
  { lessonId: 'routing-between-cheap-and-expensive-models', inside: [14, 42, 14], outside: [86, 58, 86] },
  { lessonId: 'cache-memory-and-eviction', inside: [0, 71, 22], outside: [100, 29, 78] },
  { lessonId: 'what-constrained-decoding-fixes', inside: [71, 42, 14], outside: [29, 58, 86] },
])('the rounds of $lessonId', ({ lessonId, inside, outside }) => {
  const { rounds } = SHIELDS[lessonId]!;

  it('draw one dot for each of the 100 tries', () => {
    const counts = rounds.map(round => round.gotIn);
    const dotsInside = rounds.map(round => round.inside.length);
    const dotsOutside = rounds.map(round => round.outside.length);

    expect(counts).toEqual(inside);
    expect(dotsInside).toEqual(inside);
    expect(dotsOutside).toEqual(outside);
  });

  it('keep the dots inside clear of the edge of the core', () => {
    const edges = rounds.flatMap(round => round.inside).map(dot => distanceToEdge(dot));

    // A dot inside has a radius of 11.
    expect(Math.min(...edges)).toBeGreaterThan(11);
  });
});

// QUIZ-1508. 0.97 ** 5 is 0.859, 0.97 ** 18 is 0.578 and 0.97 ** 41 is 0.287.
it('spoils as many jobs as steps that work 97 times out of 100 do', () => {
  const { rounds } = SHIELDS['agent-drift-over-long-runs']!;

  const jobs = rounds.map(({ protection, gotIn }) => ({ protection, gotIn }));

  expect(jobs).toEqual([
    { protection: '5 steps', gotIn: 14 },
    { protection: '18 steps', gotIn: 42 },
    { protection: '41 steps', gotIn: 71 },
  ]);
});

// QUIZ-1557. Half of the 30 favors with the names shown is 15.
it('leaves more than half of the favors when only the names are hidden', () => {
  const { rounds } = SHIELDS['what-a-judge-knows-about-the-author']!;

  const hidden = rounds.find(round => round.protection === 'Names hidden')!;

  expect(hidden.gotIn).toBeGreaterThan(15);
});
