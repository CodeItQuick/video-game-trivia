import { describe, expect, it } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { SHIELDS } from '../../../src/features/lessons/play/toys/shield';

const ROUNDS = SHIELDS['orders-hidden-in-an-email']!.rounds;
const QUESTION_ROUNDS = SHIELDS['saying-i-do-not-know']!.rounds;
const TASK_ROUNDS = SHIELDS['many-attempts-and-a-way-to-pick']!.rounds;
const playedLessons = allLessons.filter(lesson => 'play' in lesson);
const shieldLessons = playedLessons.filter(lesson => lesson.play.toy === 'shield');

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
