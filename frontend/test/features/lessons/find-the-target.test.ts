import { describe, it, expect } from 'vitest';
import {
  FIND_THE_TARGET, SHOTS, centerLabelFor, keepOnField, markerLabelFor, movedBy, placeInWords, verdictFor,
  type Point,
} from '../../../src/features/lessons/play/toys/find-the-target';

const ON_THE_GROUP = 'You put the bullseye on the group. Matching grades show you a habit. They don\'t show you the target.';
const LUCKY = 'Lucky guess. Nothing in those ten grades told you to look there.';
const NOT_FOOLED = 'You didn\'t trust the group, and that was right. But the grades couldn\'t tell you where to look instead.';

// How far a dot is from the middle of the bullseye.
const fromMiddle = ({ x, y }: Point) => Math.hypot(x - 330, y - 470);

describe('the line under the headline', () => {
  it.each<[string, Point, string]>([
    ['on the group', { x: 540, y: 238 }, ON_THE_GROUP],
    ['90 from the group', { x: 630, y: 238 }, ON_THE_GROUP],
    ['91 from the group', { x: 631, y: 238 }, NOT_FOOLED],
    ['on the center', { x: 330, y: 470 }, LUCKY],
    ['60 from the center', { x: 330, y: 530 }, LUCKY],
    ['61 from the center', { x: 330, y: 531 }, NOT_FOOLED],
    ['where the marker starts', { x: 380, y: 640 }, NOT_FOOLED],
  ])('answers a guess %s', (_name, guess, expected) => {
    const line = verdictFor(guess);

    expect(line).toBe(expected);
  });
});

describe('the ten grades', () => {
  it('land in one tight group, in the order of the picture', () => {
    expect(SHOTS).toEqual([
      { x: 540, y: 238 }, { x: 557, y: 229 }, { x: 525, y: 249 }, { x: 549, y: 257 }, { x: 521, y: 226 },
      { x: 564, y: 251 }, { x: 536, y: 213 }, { x: 511, y: 241 }, { x: 544, y: 272 }, { x: 570, y: 218 },
    ]);
  });
});

describe('moving the marker', () => {
  it.each([
    ['ArrowLeft', { x: 360, y: 640 }],
    ['ArrowRight', { x: 400, y: 640 }],
    ['ArrowUp', { x: 380, y: 620 }],
    ['ArrowDown', { x: 380, y: 660 }],
  ])('goes 20 with %s', (key, expected) => {
    const moved = movedBy(key, { x: 380, y: 640 });

    expect(moved).toEqual(expected);
  });

  it('leaves every other key to the page', () => {
    const moved = movedBy('Tab', { x: 380, y: 640 });

    expect(moved).toBeUndefined();
  });

  it('stops with the whole marker on the drawing', () => {
    const moved = movedBy('ArrowLeft', { x: 70, y: 640 });

    expect(moved).toEqual({ x: 66, y: 640 });
  });

  it('keeps a click in the far corner on the drawing', () => {
    const place = keepOnField({ x: 760, y: 900 });

    expect(place).toEqual({ x: 694, y: 834 });
  });
});

describe('the place of the marker in words', () => {
  it.each<[Point, string]>([
    [{ x: 540, y: 238 }, 'Your bullseye is on the group.'],
    [{ x: 380, y: 640 }, 'Your bullseye is 8 steps left and 20 steps down from the group.'],
    [{ x: 560, y: 238 }, 'Your bullseye is 1 step right from the group.'],
    [{ x: 540, y: 198 }, 'Your bullseye is 2 steps up from the group.'],
  ])('reads %o', (guess, expected) => {
    const words = placeInWords(guess);

    expect(words).toBe(expected);
  });
});

describe('the labels at the end', () => {
  it('stand as in the picture for a guess on the group', () => {
    const markerLabel = markerLabelFor({ x: 540, y: 238 });
    const centerLabel = centerLabelFor({ x: 540, y: 238 });

    expect(markerLabel).toEqual({ x: 456, y: 238, anchor: 'end' });
    expect(centerLabel).toEqual({ x: 330, y: 516, anchor: 'middle' });
  });

  it('stand right of a marker at the left edge', () => {
    const markerLabel = markerLabelFor({ x: 66, y: 240 });

    expect(markerLabel).toEqual({ x: 150, y: 240, anchor: 'start' });
  });

  it('leave the marker room on the center', () => {
    const centerLabel = centerLabelFor({ x: 330, y: 470 });

    expect(centerLabel).toEqual({ x: 330, y: 562, anchor: 'middle' });
  });

  // A label with no free place comes back undefined, and the toy would then draw nothing.
  it('have a free place for every guess that the marker can make', () => {
    const across = Array.from({ length: 158 }, (_, index) => 66 + index * 4);
    const down = Array.from({ length: 193 }, (_, index) => 66 + index * 4);
    const guesses = across.flatMap(x => down.map(y => ({ x, y })));

    const withoutMarkerLabel = guesses.filter(guess => markerLabelFor(guess) === undefined);
    const withoutCenterLabel = guesses.filter(guess => centerLabelFor(guess).y === undefined);

    expect(guesses).toHaveLength(30_494);
    expect(withoutMarkerLabel).toEqual([]);
    expect(withoutCenterLabel).toEqual([]);
  });
});

describe('the request in six messages', () => {
  const words = FIND_THE_TARGET['lost-across-turns']!;
  const SAME_AS_BEFORE = 'You expected the same as before. Two landed in the middle, and eight didn\'t.';
  const EXPECTED_MISSES = 'You expected them to miss. They did, but each in its own direction.';

  it('lands two of ten tries in the middle, and eight far from it', () => {
    const near = words.laterShots!.filter(shot => fromMiddle(shot) < 60);
    const far = words.laterShots!.filter(shot => fromMiddle(shot) > 150);

    expect(near).toEqual([{ x: 318, y: 452 }, { x: 352, y: 505 }]);
    expect(far).toEqual([
      { x: 140, y: 250 }, { x: 560, y: 180 }, { x: 620, y: 560 }, { x: 210, y: 700 },
      { x: 470, y: 760 }, { x: 90, y: 520 }, { x: 450, y: 330 }, { x: 300, y: 130 },
    ]);
  });

  it('comes after ten tries close together in the middle', () => {
    expect(words.shots).toEqual([
      { x: 330, y: 470 }, { x: 347, y: 461 }, { x: 315, y: 481 }, { x: 339, y: 489 }, { x: 311, y: 458 },
      { x: 354, y: 483 }, { x: 326, y: 445 }, { x: 301, y: 473 }, { x: 334, y: 504 }, { x: 360, y: 450 },
    ]);
  });

  it.each<[string, Point, string]>([
    ['on the middle', { x: 330, y: 470 }, SAME_AS_BEFORE],
    ['90 from the middle', { x: 420, y: 470 }, SAME_AS_BEFORE],
    ['91 from the middle', { x: 421, y: 470 }, EXPECTED_MISSES],
  ])('answers a circle %s', (_name, guess, expected) => {
    const line = words.after.verdictFor(guess);

    expect(line).toBe(expected);
  });

  it.each<[Point, string]>([
    [{ x: 330, y: 470 }, 'Your circle is on the middle.'],
    [{ x: 290, y: 490 }, 'Your circle is 2 steps left and 1 step down from the middle.'],
  ])('reads the circle at %o', (guess, expected) => {
    const place = words.placeInWords(guess);

    expect(place).toBe(expected);
  });
});

// QUIZ-1469.
describe('the same sum nine more times', () => {
  const words = FIND_THE_TARGET['better-signals-of-confidence']!;

  it('has one first answer in the middle, and lands one of nine more on it', () => {
    const distances = words.laterShots!.map(({ x, y }) => Math.hypot(x - 330, y - 470));

    const near = distances.filter(distance => distance < 60);
    const far = distances.filter(distance => distance > 150);

    expect(words.shots).toEqual([{ x: 330, y: 470 }]);
    expect(near).toHaveLength(1);
    expect(far).toHaveLength(8);
  });
});

// QUIZ-1473. The group is around (540, 238).
describe('the ten copies that argue', () => {
  const words = FIND_THE_TARGET['debating-models']!;

  it('has six first answers near the group, and two in the middle', () => {
    const nearGroup = words.shots.filter(({ x, y }) => Math.hypot(x - 540, y - 238) < 150);
    const nearMiddle = words.shots.filter(({ x, y }) => Math.hypot(x - 330, y - 470) < 60);

    expect(words.shots).toHaveLength(10);
    expect(nearGroup).toHaveLength(6);
    expect(nearMiddle).toHaveLength(2);
  });

  it('ends with all ten in the group', () => {
    const farthest = Math.max(...words.laterShots!.map(({ x, y }) => Math.hypot(x - 540, y - 238)));

    expect(words.laterShots).toHaveLength(10);
    expect(farthest).toBeLessThan(40);
  });
});

// QUIZ-1474. The bullseye has a radius of 120, and a dot one of 11.
describe('the crosswords that score zero', () => {
  const words = FIND_THE_TARGET['abilities-that-seem-to-jump']!;

  it('land far out from the small model', () => {
    const nearest = Math.min(...words.shots.map(shot => fromMiddle(shot)));

    expect(words.shots).toHaveLength(10);
    expect(nearest).toBeGreaterThan(300);
  });

  it('land right around the bullseye from the bigger one, and none touches it', () => {
    const distances = words.laterShots!.map(shot => fromMiddle(shot));

    expect(distances).toHaveLength(10);
    expect(Math.min(...distances)).toBeGreaterThan(131);
    expect(Math.max(...distances)).toBeLessThan(208);
  });
});

// QUIZ-1469, QUIZ-1473 and QUIZ-1474.
describe('the line for a circle of the player', () => {
  const ONE_LANDED = 'One more try landed on its first answer, and eight didn\'t.';
  const HAD_DOUBTS = 'You had your doubts. Eight of nine missed its first answer, each in its own direction.';
  const LEANED_THAT_WAY = 'Six of them leaned that way before the first word.';
  const TRUSTED_TWO = 'You trusted the two that had it right. The others talked them out of it.';
  const HALFWAY = 'They didn\'t meet halfway. They all went to where most of them stood.';

  it.each<[string, string, Point, string]>([
    ['better-signals-of-confidence', '90 from the middle', { x: 420, y: 470 }, ONE_LANDED],
    ['better-signals-of-confidence', '91 from the middle', { x: 421, y: 470 }, HAD_DOUBTS],
    ['debating-models', '90 from the group', { x: 630, y: 238 }, LEANED_THAT_WAY],
    ['debating-models', '91 from the group', { x: 631, y: 238 }, HALFWAY],
    ['debating-models', '90 from the middle', { x: 240, y: 470 }, TRUSTED_TWO],
    ['debating-models', '91 from the middle', { x: 239, y: 470 }, HALFWAY],
    ['abilities-that-seem-to-jump', '210 from the middle', { x: 540, y: 470 }, 'The same zero, and hardly a word wrong.'],
    ['abilities-that-seem-to-jump', '211 from the middle', { x: 541, y: 470 }, 'You read the zero as “far away”. The bigger model had hardly a word wrong.'],
  ])('of %s, %s', (lessonId, _place, guess, expected) => {
    const { after } = FIND_THE_TARGET[lessonId]!;

    const line = after.verdictFor(guess);

    expect(line).toBe(expected);
  });
});
