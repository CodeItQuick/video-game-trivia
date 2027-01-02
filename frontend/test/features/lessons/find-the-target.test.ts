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
const averageFromMiddle = (shots: Point[]) => shots.reduce((total, shot) => total + fromMiddle(shot), 0) / shots.length;
// And from the middle of the group near the top right edge.
const fromGroup = ({ x, y }: Point) => Math.hypot(x - 540, y - 238);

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

// QUIZ-1449 and QUIZ-1490. Both lessons have the same ten later dots.
describe.each([
  ['the request in six messages', 'lost-across-turns'],
  ['the same six examples in ten orders', 'choosing-few-shot-examples'],
])('the later dots of %s', (_name, lessonId) => {
  it('have two in the middle, and eight far from it', () => {
    const { laterShots } = FIND_THE_TARGET[lessonId]!;

    const near = laterShots!.filter(shot => fromMiddle(shot) < 60);
    const far = laterShots!.filter(shot => fromMiddle(shot) > 150);

    expect(near).toEqual([{ x: 318, y: 452 }, { x: 352, y: 505 }]);
    expect(far).toEqual([
      { x: 140, y: 250 }, { x: 560, y: 180 }, { x: 620, y: 560 }, { x: 210, y: 700 },
      { x: 470, y: 760 }, { x: 90, y: 520 }, { x: 450, y: 330 }, { x: 300, y: 130 },
    ]);
  });
});

// QUIZ-1469.
describe('the same sum nine more times', () => {
  const words = FIND_THE_TARGET['better-signals-of-confidence']!;

  it('has one first answer in the middle, and lands one of nine more on it', () => {
    const far = words.laterShots!.filter(({ x, y }) => Math.hypot(x - 330, y - 470) > 150);

    expect(words.shots).toEqual([{ x: 330, y: 470 }]);
    expect(words.laterShots).toHaveLength(9);
    expect(words.laterShots![0]).toEqual({ x: 330, y: 470 });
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

// QUIZ-1490.
describe('the same six examples in ten orders', () => {
  const words = FIND_THE_TARGET['choosing-few-shot-examples']!;

  it('has ten tests with one order close together in the middle', () => {
    const farthest = Math.max(...words.shots.map(shot => fromMiddle(shot)));

    expect(words.shots).toHaveLength(10);
    expect(farthest).toBeLessThan(40);
  });
});

// QUIZ-1497.
describe('the same question, asked politely', () => {
  const words = FIND_THE_TARGET['politeness-and-tone']!;

  it('misses at first in one tight group', () => {
    const farthest = Math.max(...words.shots.map(shot => fromGroup(shot)));

    expect(words.shots).toHaveLength(10);
    expect(farthest).toBeLessThan(45);
  });

  it('lands in the same group again, and at no old place', () => {
    const oldPlaces = new Set(words.shots.map(({ x, y }) => `${x},${y}`));
    const onOldPlaces = words.laterShots!.filter(({ x, y }) => oldPlaces.has(`${x},${y}`));
    const farthest = Math.max(...words.laterShots!.map(shot => fromGroup(shot)));

    expect(words.laterShots).toEqual([
      { x: 548, y: 244 }, { x: 523, y: 229 }, { x: 555, y: 249 }, { x: 531, y: 257 }, { x: 559, y: 226 },
      { x: 516, y: 251 }, { x: 544, y: 213 }, { x: 569, y: 241 }, { x: 536, y: 272 }, { x: 510, y: 218 },
    ]);
    expect(farthest).toBeLessThan(45);
    expect(onOldPlaces).toEqual([]);
  });
});

// QUIZ-1505.
describe('a rule for the answer and for the thinking', () => {
  const words = FIND_THE_TARGET['reading-a-models-reasoning']!;

  it('has six of ten answers in the middle, and four far from it', () => {
    const near = words.shots.filter(shot => fromMiddle(shot) < 60);
    const far = words.shots.filter(shot => fromMiddle(shot) > 150);

    expect(near).toHaveLength(6);
    expect(far).toEqual([{ x: 600, y: 700 }, { x: 120, y: 360 }, { x: 500, y: 250 }, { x: 240, y: 190 }]);
  });

  it('lands all of the thinking far from the middle', () => {
    const nearest = Math.min(...words.laterShots!.map(shot => fromMiddle(shot)));

    expect(words.laterShots).toHaveLength(10);
    expect(nearest).toBeGreaterThan(150);
  });
});

// QUIZ-1511.
describe('the best prompt on a new model', () => {
  const words = FIND_THE_TARGET['prompts-do-not-travel-between-models']!;

  it('lands all ten answers of the new model in the group', () => {
    const farthest = Math.max(...words.laterShots!.map(shot => fromGroup(shot)));

    expect(words.laterShots).toHaveLength(10);
    expect(farthest).toBeLessThan(60);
  });
});

// QUIZ-1525.
describe('ten tests, and ten real users', () => {
  const words = FIND_THE_TARGET['how-to-judge-a-retrieval-system']!;

  it('lands six real users in the middle, and four far from it', () => {
    const near = words.laterShots!.filter(shot => fromMiddle(shot) < 60);
    const far = words.laterShots!.filter(shot => fromMiddle(shot) > 150);

    expect(near).toEqual([
      { x: 338, y: 476 }, { x: 313, y: 461 }, { x: 345, y: 481 }, { x: 321, y: 489 }, { x: 349, y: 458 }, { x: 306, y: 483 },
    ]);
    expect(far).toEqual([{ x: 600, y: 700 }, { x: 120, y: 360 }, { x: 500, y: 250 }, { x: 240, y: 190 }]);
  });

  it('lands no real user on a test', () => {
    const places = [...words.shots, ...words.laterShots!].map(({ x, y }) => `${x},${y}`);

    expect(new Set(places).size).toBe(20);
  });
});

// QUIZ-1532.
describe('the nearest pages, and the ones that helped', () => {
  const words = FIND_THE_TARGET['reading-a-vector-search-benchmark']!;

  it('has two pages that helped among the nearest ten, and eight far from it', () => {
    const near = words.laterShots!.filter(shot => fromMiddle(shot) <= 60);
    const far = words.laterShots!.filter(shot => fromMiddle(shot) > 150);

    expect(near).toEqual([{ x: 347, y: 461 }, { x: 315, y: 481 }]);
    expect(words.shots).toEqual(expect.arrayContaining(near));
    expect(far).toHaveLength(8);
  });

  it('has all ten of the nearest pages in the middle', () => {
    const near = words.shots.filter(shot => fromMiddle(shot) < 60);

    expect(near).toHaveLength(10);
    expect(near).toEqual(words.shots);
  });
});

// QUIZ-1537.
describe('plain cuts, and smart ones', () => {
  const words = FIND_THE_TARGET['is-semantic-chunking-worth-it']!;

  it('land in the same ring, as far from the middle on average', () => {
    const plain = averageFromMiddle(words.shots);
    const smart = averageFromMiddle(words.laterShots!);

    expect(words.laterShots).toHaveLength(10);
    expect(plain).toBeCloseTo(168, 0);
    expect(smart).toBeCloseTo(166, 0);
  });

  it('cover no dot of each other', () => {
    const gaps = words.laterShots!.flatMap(({ x, y }) => words.shots.map(shot => Math.hypot(shot.x - x, shot.y - y)));

    // Each dot has a radius of 11.
    expect(Math.min(...gaps)).toBeGreaterThan(22);
  });
});

// QUIZ-1546.
it('has six answers still in the middle after the four other pages moved, and four far from it', () => {
  const later = FIND_THE_TARGET['placement-in-a-real-pipeline']!.laterShots!;

  const near = later.filter(shot => fromMiddle(shot) <= 60);
  const far = later.filter(shot => fromMiddle(shot) > 150);

  expect(near).toHaveLength(6);
  expect(far).toHaveLength(4);
});

// QUIZ-1565.
describe('the same model for ten weeks', () => {
  const words = FIND_THE_TARGET['the-model-changes-under-its-name']!;

  it('lands each week further from the middle than the one before, and ends on the group', () => {
    const distances = words.laterShots!.map(shot => Math.round(fromMiddle(shot)));

    expect(distances).toEqual([17, 38, 55, 83, 109, 142, 173, 213, 256, 313]);
    expect(words.laterShots![9]).toEqual({ x: 540, y: 238 });
  });
});

// QUIZ-1569.
describe('ten famous problems in other words', () => {
  const words = FIND_THE_TARGET['fresh-and-rewritten-test-items']!;

  it('lands six in the middle again, and four far from it', () => {
    const near = words.laterShots!.filter(shot => fromMiddle(shot) < 60);
    const far = words.laterShots!.filter(shot => fromMiddle(shot) > 150);

    expect(near).toHaveLength(6);
    expect(far).toEqual([{ x: 600, y: 700 }, { x: 120, y: 360 }, { x: 500, y: 250 }, { x: 240, y: 190 }]);
  });
});

// QUIZ-1511, QUIZ-1565 and QUIZ-1569.
it.each([
  ['answers of the old model', 'prompts-do-not-travel-between-models'],
  ['answers from March', 'the-model-changes-under-its-name'],
  ['famous problems', 'fresh-and-rewritten-test-items'],
  ['answers from one line', 'what-makes-one-call-harder'],
  ['the old model on ten questions', 'an-upgrade-that-regresses'],
  ['ten reminders by the biggest model', 'is-the-bigger-model-better'],
  ['pairs in the right order', 'choosing-the-similarity-model'],
])('has all ten %s in the middle at first', (_dots, lessonId) => {
  const { shots } = FIND_THE_TARGET[lessonId]!;

  const farthest = Math.max(...shots.map(shot => fromMiddle(shot)));

  expect(shots).toHaveLength(10);
  expect(farthest).toBeLessThan(60);
});

// QUIZ-1585.
describe('the whole program in place of one line', () => {
  const words = FIND_THE_TARGET['what-makes-one-call-harder']!;

  it('lands five in the middle again, and five far from it', () => {
    const near = words.laterShots!.filter(shot => fromMiddle(shot) < 60);
    const far = words.laterShots!.filter(shot => fromMiddle(shot) > 150);

    expect(near).toHaveLength(5);
    expect(far).toHaveLength(5);
  });
});

// QUIZ-1591, QUIZ-1603 and QUIZ-1609.
it.each([
  { lesson: 'reason-first-format-second', middle: 9, outside: 1 },
  { lesson: 'choosing-the-similarity-model', middle: 4, outside: 6 },
  { lesson: 'is-the-bigger-model-better', middle: 9, outside: 1 },
  { lesson: 'an-upgrade-that-regresses', middle: 8, outside: 2 },
])('lands $middle later dots in the middle and $outside far from it in $lesson', ({ lesson, middle, outside }) => {
  const { laterShots } = FIND_THE_TARGET[lesson]!;

  const near = laterShots!.filter(shot => fromMiddle(shot) < 60);
  const far = laterShots!.filter(shot => fromMiddle(shot) > 150);

  expect(near).toHaveLength(middle);
  expect(far).toHaveLength(outside);
});

// QUIZ-1570.
describe('ten jobs for the winner', () => {
  const words = FIND_THE_TARGET['what-a-benchmark-measures']!;

  it('has one dot in the middle, and lands three of the ten jobs there', () => {
    const near = words.laterShots!.filter(shot => fromMiddle(shot) < 60);
    const far = words.laterShots!.filter(shot => fromMiddle(shot) > 150);

    expect(words.shots).toEqual([{ x: 330, y: 470 }]);
    expect(near).toEqual([{ x: 348, y: 452 }, { x: 306, y: 486 }, { x: 322, y: 514 }]);
    expect(far).toEqual([
      { x: 560, y: 180 }, { x: 620, y: 560 }, { x: 210, y: 700 }, { x: 470, y: 760 },
      { x: 90, y: 520 }, { x: 300, y: 130 }, { x: 150, y: 250 },
    ]);
  });
});

// From QUIZ-1469 to QUIZ-1570.
describe('the line for a circle of the player', () => {
  const ONE_LANDED = 'One more try landed on its first answer, and eight didn\'t.';
  const HAD_DOUBTS = 'You had your doubts. Eight of nine missed its first answer, each in its own direction.';
  const LEANED_THAT_WAY = 'Six of them leaned that way before the first word.';
  const TRUSTED_TWO = 'You trusted the two that had it right. The others talked them out of it.';
  const HALFWAY = 'They didn\'t meet halfway. They all went to where most of them stood.';
  const SAME_ORDER = 'Two orders did as well as before, and eight didn\'t.';
  const ORDERS_MISS = 'You expected them to miss. Eight of ten did, some by a little and some by a lot.';
  const NO_HELP = 'The “please” didn\'t help. Nothing moved.';
  const PLEASE_FIXES_IT = 'You expected “please” to fix it. It missed in the same way as before.';
  const STAYED = 'You expected it to move. It stayed where it was.';
  const LISTENS = 'Its answers mostly listened, and its thinking didn\'t.';
  const NOT_LISTENING = 'You didn\'t expect it to listen, and it didn\'t.';
  const HITS_AGAIN = 'It was the best prompt for the old model. The new one missed every time.';
  const SAW_IT_COMING = 'You saw that coming. All ten are off in the same way.';
  const SIX_AS_TESTED = 'Six landed in the middle, as in your tests. Four didn\'t come close.';
  const FOUR_MISSED = 'Six were as good as in your tests. The other four missed, each in its own direction.';
  const NEAREST_HELP = 'Two of the pages that helped were among the nearest, and eight weren\'t.';
  const FURTHER_OUT = 'Eight of the pages that helped were further out, each in its own direction. Two were among the nearest.';
  const IN_THE_MIDDLE = 'You put it in the middle. The dots stayed about as far out as before.';
  const ABOUT_AS_MUCH = 'Some landed a bit closer, and some a bit further out. Together, they found about as much.';
  const SIX_STAYED = 'Six stayed right, and four didn\'t.';
  const FOUR_LEFT = 'Six stayed in the middle, and four landed far from it.';
  const RIGHT_THERE = 'In March it was right there. Then it moved, a little further each week.';
  const BY_WEEK_TEN = 'That\'s where it was by week ten, a long way from March.';
  const EACH_WEEK = 'It moved a little further each week, toward the top right edge.';
  const SIX_AGAIN = 'Six landed in the middle again, and four didn\'t.';
  const FOUR_OF_TEN = 'You had your doubts. Four of ten missed, and six didn\'t.';
  const THREE_JOBS = 'Three jobs landed in the middle, like the test. Seven didn\'t.';
  const SEVEN_MISSED = 'You had your doubts. Seven of ten missed, each in its own way.';
  const A_MISS = 'You expected a miss, and it was one. All ten are off in the same way.';

  it.each<[string, string, Point, string]>([
    ['better-signals-of-confidence', '90 from the middle', { x: 420, y: 470 }, ONE_LANDED],
    ['better-signals-of-confidence', '91 from the middle', { x: 421, y: 470 }, HAD_DOUBTS],
    ['debating-models', '90 from the group', { x: 630, y: 238 }, LEANED_THAT_WAY],
    ['debating-models', '91 from the group', { x: 631, y: 238 }, HALFWAY],
    ['debating-models', '90 from the middle', { x: 240, y: 470 }, TRUSTED_TWO],
    ['debating-models', '91 from the middle', { x: 239, y: 470 }, HALFWAY],
    ['abilities-that-seem-to-jump', '210 from the middle', { x: 540, y: 470 }, 'The same zero, and hardly a word wrong.'],
    ['abilities-that-seem-to-jump', '211 from the middle', { x: 541, y: 470 }, 'You read the zero as “far away”. The bigger model had hardly a word wrong.'],
    ['choosing-few-shot-examples', '90 from the middle', { x: 420, y: 470 }, SAME_ORDER],
    ['choosing-few-shot-examples', '91 from the middle', { x: 421, y: 470 }, ORDERS_MISS],
    ['politeness-and-tone', '90 from the group', { x: 630, y: 238 }, NO_HELP],
    ['politeness-and-tone', '91 from the group', { x: 631, y: 238 }, STAYED],
    ['politeness-and-tone', '90 from the middle', { x: 420, y: 470 }, PLEASE_FIXES_IT],
    ['politeness-and-tone', '91 from the middle', { x: 421, y: 470 }, STAYED],
    ['reading-a-models-reasoning', '90 from the middle', { x: 420, y: 470 }, LISTENS],
    ['reading-a-models-reasoning', '91 from the middle', { x: 421, y: 470 }, NOT_LISTENING],
    ['prompts-do-not-travel-between-models', '90 from the group', { x: 630, y: 238 }, SAW_IT_COMING],
    ['prompts-do-not-travel-between-models', '91 from the group', { x: 631, y: 238 }, A_MISS],
    ['prompts-do-not-travel-between-models', '90 from the middle', { x: 420, y: 470 }, HITS_AGAIN],
    ['prompts-do-not-travel-between-models', '91 from the middle', { x: 421, y: 470 }, A_MISS],
    ['how-to-judge-a-retrieval-system', '90 from the middle', { x: 420, y: 470 }, SIX_AS_TESTED],
    ['how-to-judge-a-retrieval-system', '91 from the middle', { x: 421, y: 470 }, FOUR_MISSED],
    ['reading-a-vector-search-benchmark', '90 from the middle', { x: 420, y: 470 }, NEAREST_HELP],
    ['reading-a-vector-search-benchmark', '91 from the middle', { x: 421, y: 470 }, FURTHER_OUT],
    ['is-semantic-chunking-worth-it', '90 from the middle', { x: 420, y: 470 }, IN_THE_MIDDLE],
    ['is-semantic-chunking-worth-it', '91 from the middle', { x: 421, y: 470 }, ABOUT_AS_MUCH],
    ['placement-in-a-real-pipeline', '90 from the middle', { x: 420, y: 470 }, SIX_STAYED],
    ['placement-in-a-real-pipeline', '91 from the middle', { x: 421, y: 470 }, FOUR_LEFT],
    ['the-model-changes-under-its-name', '90 from the middle', { x: 240, y: 470 }, RIGHT_THERE],
    ['the-model-changes-under-its-name', '91 from the middle', { x: 239, y: 470 }, EACH_WEEK],
    ['the-model-changes-under-its-name', '90 from the group', { x: 630, y: 238 }, BY_WEEK_TEN],
    ['the-model-changes-under-its-name', '91 from the group', { x: 631, y: 238 }, EACH_WEEK],
    ['fresh-and-rewritten-test-items', '90 from the middle', { x: 420, y: 470 }, SIX_AGAIN],
    ['fresh-and-rewritten-test-items', '91 from the middle', { x: 421, y: 470 }, FOUR_OF_TEN],
    ['what-a-benchmark-measures', '90 from the middle', { x: 420, y: 470 }, THREE_JOBS],
    ['what-a-benchmark-measures', '91 from the middle', { x: 421, y: 470 }, SEVEN_MISSED],
    ['what-makes-one-call-harder', '90 from the middle', { x: 420, y: 470 }, 'Five landed in the middle, as before. The other five named some other time.'],
    ['what-makes-one-call-harder', '91 from the middle', { x: 421, y: 470 }, 'You had your doubts. Five of them missed, and five still got it right.'],
    ['an-upgrade-that-regresses', '90 from the answer', { x: 420, y: 470 }, 'Eight are still where you put them. Two used to be right, and now they go wrong.'],
    ['an-upgrade-that-regresses', '91 from the answer', { x: 421, y: 470 }, 'You had your doubts. Two go wrong now, and eight are still right.'],
    ['is-the-bigger-model-better', '90 from the answer', { x: 420, y: 470 }, 'You trusted the small one, and it did nearly as well.'],
    ['is-the-bigger-model-better', '91 from the answer', { x: 421, y: 470 }, 'You sent the small one too far out. It did nearly as well.'],
    ['choosing-the-similarity-model', '90 from the answer', { x: 420, y: 470 }, 'Four landed in the middle, like the tests. Six didn\'t fit the question.'],
    ['choosing-the-similarity-model', '91 from the answer', { x: 421, y: 470 }, 'You had your doubts. Six of ten didn\'t fit the question.'],
    ['reason-first-format-second', '90 from the answer', { x: 420, y: 470 }, 'You saw that coming. Only the order of two fields had changed.'],
    ['reason-first-format-second', '91 from the answer', { x: 421, y: 470 }, 'They landed in the middle. Only the order of two fields had changed.'],
  ])('of %s, %s', (lessonId, _place, guess, expected) => {
    const { after } = FIND_THE_TARGET[lessonId]!;

    const line = after.verdictFor(guess);

    expect(line).toBe(expected);
  });
});
