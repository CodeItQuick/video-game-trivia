import { describe, it, expect } from 'vitest';
import {
  SHOTS, centerLabelFor, keepOnField, markerLabelFor, movedBy, placeInWords, verdictFor,
  type Point,
} from '../../../src/features/lessons/play/toys/find-the-target';

const ON_THE_GROUP = 'You put the bullseye on the group. Matching grades show you a habit. They don\'t show you the target.';
const LUCKY = 'Lucky guess. Nothing in those ten grades told you to look there.';
const NOT_FOOLED = 'You didn\'t trust the group, and that was right. But the grades couldn\'t tell you where to look instead.';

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
