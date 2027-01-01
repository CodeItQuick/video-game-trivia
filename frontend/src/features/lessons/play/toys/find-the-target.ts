/**
QUIZ-1416. The words of the target toy and what it works out, in the units of its drawing. In the
first lesson `CENTER` and what follows from it give the answer away, so they come only at the end.
*/
export type Point = { x: number; y: number };
export type Label = Point & { anchor: 'start' | 'middle' | 'end' };

export const FIELD = { width: 760, height: 900 };
export const GROUP: Point = { x: 540, y: 238 };
export const CENTER: Point = { x: 330, y: 470 };
export const START: Point = { x: 380, y: 640 };
export const MARKER_RADIUS = 66;
export const STEP = 20;

/**
The ten grades, in the order they land.
*/
const OFFSETS = [[0, 0], [17, -9], [-15, 11], [9, 19], [-19, -12], [24, 13], [-4, -25], [-29, 3], [4, 34], [30, -20]] as const;
export const SHOTS: Point[] = OFFSETS.map(([x, y]) => ({ x: GROUP.x + x, y: GROUP.y + y }));

const ARROWS: Record<string, Point> = {
  ArrowLeft: { x: -STEP, y: 0 },
  ArrowRight: { x: STEP, y: 0 },
  ArrowUp: { x: 0, y: -STEP },
  ArrowDown: { x: 0, y: STEP },
};

const clamp = (value: number, size: number, edge: number) => Math.min(Math.max(value, edge), size - edge);

/**
The nearest place where the whole marker is on the drawing, in whole units.
*/
export const keepOnField = ({ x, y }: Point): Point => ({
  x: Math.round(clamp(x, FIELD.width, MARKER_RADIUS)),
  y: Math.round(clamp(y, FIELD.height, MARKER_RADIUS)),
});

/**
Where an arrow key moves the marker. Undefined for every other key.
*/
export function movedBy(key: string, from: Point): Point | undefined {
  const arrow = ARROWS[key];
  return arrow && keepOnField({ x: from.x + arrow.x, y: from.y + arrow.y });
}

export type Region = 'group' | 'center' | 'elsewhere';

export function regionOf(guess: Point): Region {
  if (Math.hypot(guess.x - GROUP.x, guess.y - GROUP.y) <= 90) {return 'group';}
  if (Math.hypot(guess.x - CENTER.x, guess.y - CENTER.y) <= 60) {return 'center';}
  return 'elsewhere';
}

const VERDICTS: Record<Region, string> = {
  group: 'You put the bullseye on the group. Matching grades show you a habit. They don\'t show you the target.',
  center: 'Lucky guess. Nothing in those ten grades told you to look there.',
  elsewhere: 'You didn\'t trust the group, and that was right. But the grades couldn\'t tell you where to look instead.',
};

export const verdictFor = (guess: Point) => VERDICTS[regionOf(guess)];

const stepsAway = (distance: number, back: string, on: string) => {
  const steps = Math.round(Math.abs(distance) / STEP);
  if (steps === 0) {return [];}
  return [`${steps} ${steps === 1 ? 'step' : 'steps'} ${distance < 0 ? back : on}`];
};

/**
Where the marker is, in presses of an arrow key from the group.
*/
export function placeInWords(guess: Point): string {
  const away = [...stepsAway(guess.x - GROUP.x, 'left', 'right'), ...stepsAway(guess.y - GROUP.y, 'up', 'down')];
  return away.length === 0 ? 'Your bullseye is on the group.' : `Your bullseye is ${away.join(' and ')} from the group.`;
}

/**
The room that each label takes on a phone, where its text is largest against the drawing.
*/
const MARKER_LABEL = { width: 212, height: 72 };
const CENTER_LABEL = { width: 230, height: 38 };

type Box = { left: number; right: number; top: number; bottom: number };

const boxAround = ({ x, y }: Point, width: number, height: number): Box => ({
  left: x - width / 2,
  right: x + width / 2,
  top: y - height / 2,
  bottom: y + height / 2,
});

const isApart = (one: Box, other: Box) =>
  one.left >= other.right || other.left >= one.right || one.top >= other.bottom || other.top >= one.bottom;

/**
The middle of the text `The right grade`: under the center, or where the marker leaves room.
*/
export function centerLabelFor(guess: Point): Label {
  const marker = boxAround(guess, 2 * MARKER_RADIUS, 2 * MARKER_RADIUS);
  const pastMarker = MARKER_RADIUS + 26;
  const heights = [CENTER.y + 46, CENTER.y - 46, guess.y > CENTER.y ? guess.y - pastMarker : guess.y + pastMarker];
  const y = heights.find(height => {
    const label = boxAround({ x: CENTER.x, y: height }, CENTER_LABEL.width, CENTER_LABEL.height);
    return isApart(label, marker);
  })!;
  return { x: CENTER.x, y, anchor: 'middle' };
}

/**
Where the label of the marker starts, ends or has its middle: beside the marker, or over or
under it. It covers no grade, not the center, and no other label.
*/
export function markerLabelFor(guess: Point): Label {
  const { width, height } = MARKER_LABEL;
  const beside = MARKER_RADIUS + 18;
  const past = MARKER_RADIUS + 12 + height / 2;
  // Over or under a marker at the edge, the label moves in.
  const middleX = clamp(guess.x, FIELD.width, width / 2);
  const places: Label[] = [
    { x: guess.x - beside, y: guess.y, anchor: 'end' },
    { x: guess.x + beside, y: guess.y, anchor: 'start' },
    { x: middleX, y: guess.y + past, anchor: 'middle' },
    { x: middleX, y: guess.y - past, anchor: 'middle' },
    { x: guess.x - beside, y: guess.y - height / 2, anchor: 'end' },
  ];
  const taken = [
    boxAround(GROUP, 100, 100),
    boxAround(CENTER, 44, 44),
    boxAround(centerLabelFor(guess), CENTER_LABEL.width, CENTER_LABEL.height),
  ];
  const toMiddle = { start: width / 2, middle: 0, end: -width / 2 };
  return places.find(({ x, y, anchor }) => {
    const box = boxAround({ x: x + toMiddle[anchor], y }, width, height);
    const isOnField = box.left >= 0 && box.right <= FIELD.width && box.top >= 0 && box.bottom <= FIELD.height;
    return isOnField && taken.every(other => isApart(box, other));
  })!;
}

const GUESSED: Record<Region, string> = {
  group: 'You put the bullseye on the group. The right grade was in the middle.',
  center: 'You put the bullseye near the middle, where the right grade was.',
  elsewhere: 'You put the bullseye away from the group. The right grade was in the middle.',
};
const GROUP_IN_WORDS = 'Ten grades sit in one tight group near the top right edge.';

type Screen = { headline: string; line: string; button: string; picture: string };

/**
The words, the dots and the verdicts of one lesson. A `picture` is what a screen reader hears for the drawing.
*/
export type FindTheTargetWords = {
  before: Screen;
  aiming: Screen;
  markerName: string;
  shots: Point[];
  // Where `Show me the answer` puts the marker.
  answer: Point;
  placeInWords: (guess: Point) => string;
  after: {
    headline: string;
    verdictFor: (guess: Point) => string;
    statusFor: (guess: Point) => string;
    pictureFor: (guess: Point) => string;
    // One entry for each line of the name beside the marker.
    labels: { center: string; marker: [string, string] };
  };
};

/**
By the id of the lesson.
*/
export const FIND_THE_TARGET: Record<string, FindTheTargetWords> = {
  'when-judges-agree-with-each-other': {
    before: {
      headline: 'Ten grades for one answer.',
      line: 'Each dot is one grade from the same AI grader.',
      button: 'Fire ten grades',
      picture: 'An empty field, before the first grade.',
    },
    aiming: {
      headline: 'Where\'s the bullseye?',
      line: 'Put it where you think the right grade is.',
      button: 'Show the target',
      picture: GROUP_IN_WORDS,
    },
    markerName: 'Your bullseye',
    shots: SHOTS,
    answer: GROUP,
    placeInWords,
    after: {
      headline: 'Ten times wrong.',
      verdictFor,
      statusFor: guess => GUESSED[regionOf(guess)],
      pictureFor: guess => `A target. ${GROUP_IN_WORDS} ${GUESSED[regionOf(guess)]}`,
      labels: { center: 'The right grade', marker: ['You put the', 'bullseye here'] },
    },
  },
};
