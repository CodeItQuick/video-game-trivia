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
Ten dots close together, in the order they land.
*/
const OFFSETS = [[0, 0], [17, -9], [-15, 11], [9, 19], [-19, -12], [24, 13], [-4, -25], [-29, 3], [4, 34], [30, -20]] as const;
const tenAround = (middle: Point): Point[] => OFFSETS.map(([x, y]) => ({ x: middle.x + x, y: middle.y + y }));
export const SHOTS = tenAround(GROUP);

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
How far the marker is from a place, in presses of an arrow key. Undefined when it stands there.
*/
function stepsFrom(place: Point, guess: Point): string | undefined {
  const away = [...stepsAway(guess.x - place.x, 'left', 'right'), ...stepsAway(guess.y - place.y, 'up', 'down')];
  return away.length === 0 ? undefined : away.join(' and ');
}

export function placeInWords(guess: Point): string {
  const away = stepsFrom(GROUP, guess);
  return away ? `Your bullseye is ${away} from the group.` : 'Your bullseye is on the group.';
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

/**
QUIZ-1449. The ten tries of the request in six messages, in the order they land.
*/
const SPREAD: Point[] = [
  { x: 318, y: 452 }, { x: 352, y: 505 }, { x: 140, y: 250 }, { x: 560, y: 180 }, { x: 620, y: 560 },
  { x: 210, y: 700 }, { x: 470, y: 760 }, { x: 90, y: 520 }, { x: 450, y: 330 }, { x: 300, y: 130 },
];
const MIDDLE_IN_WORDS = 'A target. Ten tries with one message sit close together in the middle.';
const SPREAD_IN_WORDS = 'Two of ten tries landed in the middle. The other eight are spread over the whole field.';

/**
QUIZ-1532. The pages that helped. Two of them are among the nearest ten, so they land on those dots.
The other eight are the far tries of `SPREAD`.
*/
const HELPED = [...tenAround(CENTER).slice(1, 3), ...SPREAD.slice(2)];

const isNear = (place: Point, guess: Point, distance: number) => Math.hypot(guess.x - place.x, guess.y - place.y) <= distance;

const circleInWords = (guess: Point): string => {
  const away = stepsFrom(CENTER, guess);
  return away ? `Your circle is ${away} from the middle.` : 'Your circle is on the middle.';
};

/**
QUIZ-1469. Nine more answers to one sum, the first right on the one before them, so ten tries stand
in nine places. The other eight are the far tries of `SPREAD`.
*/
const NINE_MORE = [CENTER, ...SPREAD.slice(2)];
const FIRST_ANSWER_IN_WORDS = 'A target. Its first answer is in the middle.';
const NINE_MORE_IN_WORDS = 'One of nine new tries landed on the first answer. The other eight are spread over the whole field.';

/**
QUIZ-1473. What ten copies think before they argue. Six lean to `GROUP`, two have it right, and two stand alone.
*/
const BEFORE_THE_ARGUMENT: Point[] = [
  { x: 540, y: 238 }, { x: 604, y: 290 }, { x: 478, y: 186 }, { x: 590, y: 160 }, { x: 486, y: 318 },
  { x: 650, y: 232 }, { x: 322, y: 452 }, { x: 348, y: 492 }, { x: 160, y: 640 }, { x: 230, y: 200 },
];
const LEANING_IN_WORDS = 'A target. Ten copies answered. Six stand near the top right edge, two in the middle, and two somewhere else.';
const AGREED_IN_WORDS = 'All ten copies ended up in one tight group near the top right edge, away from the right answer.';

/**
QUIZ-1474. Ten crosswords of a small model, far out, and ten of a bigger one in a ring around the
bullseye. None is in it, and the inner ring of the drawing has a radius of 120.
*/
const FAR_OUT: Point[] = [
  { x: 330, y: 120 }, { x: 610, y: 260 }, { x: 680, y: 470 }, { x: 590, y: 720 }, { x: 380, y: 830 },
  { x: 150, y: 760 }, { x: 60, y: 660 }, { x: 130, y: 180 }, { x: 500, y: 160 }, { x: 700, y: 600 },
];
const JUST_OUTSIDE: Point[] = [
  { x: 330, y: 305 }, { x: 455, y: 360 }, { x: 490, y: 480 }, { x: 440, y: 600 }, { x: 345, y: 640 },
  { x: 215, y: 595 }, { x: 165, y: 500 }, { x: 190, y: 375 }, { x: 260, y: 310 }, { x: 400, y: 320 },
];
const FAR_OUT_IN_WORDS = 'A target. Ten crosswords of a small model lie far from the bullseye.';
const JUST_OUTSIDE_IN_WORDS = 'The ten crosswords of the bigger model landed in a ring right around the bullseye. None of them is in it.';

/**
QUIZ-1490. Ten tests of a prompt with its examples in one order, and then in ten orders, at the places of `SPREAD`.
*/
const ONE_ORDER_IN_WORDS = 'A target. Ten tests with the examples in one order sit close together in the middle.';
const TEN_ORDERS_IN_WORDS = 'Two of ten orders landed in the middle. The other eight are spread over the whole field.';

/**
QUIZ-1497. Ten polite tries around `GROUP`. They are `SHOTS` mirrored from left to right, and the one
in the middle is moved, so that none has the place of an old one.
*/
const mirroredAround = (place: Point): Point[] =>
  OFFSETS.map(([x, y], index) => (index === 0 ? { x: place.x + 8, y: place.y + 6 } : { x: place.x - x, y: place.y + y }));
const POLITE = mirroredAround(GROUP);
const FIRST_TEN_MISS_IN_WORDS = 'A target. Ten tries sit in one tight group near the top right edge, away from the right answer.';
const POLITE_IN_WORDS = 'All ten polite tries landed near the top right edge, where the first ten are.';

/**
QUIZ-1505. Ten final answers, of which six kept the rule, and ten texts of thinking, of which none did.
QUIZ-1546 and QUIZ-1569 have their later dots at the places of `SIX_OF_TEN`, too.
*/
const SIX_OF_TEN: Point[] = [
  ...tenAround(CENTER).slice(0, 6),
  { x: 600, y: 700 }, { x: 120, y: 360 }, { x: 500, y: 250 }, { x: 240, y: 190 },
];
const THOUGHTS: Point[] = [
  { x: 560, y: 180 }, { x: 140, y: 250 }, { x: 620, y: 560 }, { x: 210, y: 700 }, { x: 470, y: 760 },
  { x: 90, y: 520 }, { x: 300, y: 130 }, { x: 650, y: 330 }, { x: 110, y: 760 }, { x: 540, y: 380 },
];
const FINAL_ANSWERS_IN_WORDS = 'A target. Six of ten answers are in the middle. The other four are far from it.';
const THOUGHTS_IN_WORDS = 'None of the ten thoughts landed in the middle. They\'re spread over the whole field.';

/**
QUIZ-1511. Ten answers of the old model in the middle, and ten of the new one at the places of `SHOTS`.
*/
const OLD_MODEL_IN_WORDS = 'A target. Ten answers of the old model sit close together in the middle.';
const NEW_MODEL_IN_WORDS = 'All ten answers of the new model landed near the top right edge, away from the right answer.';

/**
QUIZ-1525. Ten answers for real users. Six land where the tests did, and four at the far places of `SIX_OF_TEN`.
*/
const REAL_USERS: Point[] = [...mirroredAround(CENTER).slice(0, 6), ...SIX_OF_TEN.slice(6)];
const TESTS_IN_WORDS = 'A target. Ten test questions sit close together in the middle.';
const REAL_USERS_IN_WORDS = 'Six of ten answers for real users landed in the middle. The other four are far from it.';

/**
QUIZ-1532. The ten pages nearest to a question, and the ten that helped, at the places of `HELPED`.
*/
const NEAREST_IN_WORDS = 'A target. The ten nearest pages sit close together in the middle.';
const HELPED_IN_WORDS = 'Two of the ten pages that helped are in the middle. The other eight are spread over the whole field.';

/**
QUIZ-1537. Ten tests with smart cuts, in the same ring as the ten with plain ones at `JUST_OUTSIDE`.
*/
const SAME_RING: Point[] = [
  { x: 295, y: 330 }, { x: 430, y: 335 }, { x: 510, y: 425 }, { x: 465, y: 545 }, { x: 395, y: 655 },
  { x: 280, y: 605 }, { x: 170, y: 555 }, { x: 200, y: 440 }, { x: 225, y: 340 }, { x: 365, y: 290 },
];
const PLAIN_CUTS_IN_WORDS = 'A target. Ten tests with plain cuts landed in a ring around the middle.';
const SMART_CUTS_IN_WORDS = 'The ten new tests landed in the same ring as the first ten, about as far from the middle.';

/**
QUIZ-1565. One answer a week, for ten weeks. Each lies further from the middle than the one before.
*/
const DRIFT: Point[] = [
  { x: 340, y: 456 }, { x: 346, y: 436 }, { x: 366, y: 428 }, { x: 374, y: 400 }, { x: 402, y: 388 },
  { x: 414, y: 356 }, { x: 444, y: 340 }, { x: 464, y: 304 }, { x: 506, y: 284 }, GROUP,
];
const MARCH_IN_WORDS = 'A target. Ten answers from March sit close together in the middle.';
const DRIFT_IN_WORDS = 'The ten weekly answers left the middle step by step. The last one landed near the top right edge, away from the right answer.';

/**
QUIZ-1569. Ten famous problems, and the same ten in other words at the places of `SIX_OF_TEN`.
*/
const FAMOUS_IN_WORDS = 'A target. Ten famous problems sit close together in the middle.';
const REWORDED_IN_WORDS = 'Six of the ten problems landed in the middle again. The other four are far from it.';

/**
QUIZ-1570. Ten different jobs for the top model. Three are in the middle, and seven are all over the field.
*/
const TEN_JOBS: Point[] = [
  { x: 348, y: 452 }, { x: 306, y: 486 }, { x: 322, y: 514 }, { x: 560, y: 180 }, { x: 620, y: 560 },
  { x: 210, y: 700 }, { x: 470, y: 760 }, { x: 90, y: 520 }, { x: 300, y: 130 }, { x: 150, y: 250 },
];
const WINNER_IN_WORDS = 'A target. The top model is in the middle.';
const TEN_JOBS_IN_WORDS = 'Three of ten jobs landed in the middle. The other seven are spread over the whole field.';

/**
QUIZ-1585. Ten answers from a short reply, and ten more from the whole program.
*/
const WHOLE_PROGRAM: Point[] = [...mirroredAround(CENTER).slice(0, 5), ...SPREAD.slice(5)];
const SHORT_REPLY_IN_WORDS = 'A target. Ten answers from the short reply sit close together in the middle.';
const WHOLE_PROGRAM_IN_WORDS = 'Five of the ten answers from the whole program landed in the middle. The other five are far from it.';

/**
QUIZ-1591. Ten tries with the reasoning in the first field. One of them still misses.
*/
const SWAPPED_FIELDS: Point[] = [...mirroredAround(CENTER).slice(0, 9), { x: 600, y: 700 }];
const SWAPPED_FIELDS_IN_WORDS = 'After the swap, nine of ten tries landed in the middle. One is far from it.';

/**
QUIZ-1603. Ten answers that a cache reused with the top model of a ranking. Four of them fit.
*/
const PUT_TO_WORK: Point[] = [...mirroredAround(CENTER).slice(0, 4), ...FAR_OUT.slice(4)];
const PUT_TO_WORK_IN_WORDS = 'Four of ten reused answers landed in the middle. The other six are far from it.';

/**
QUIZ-1609. Ten reminders by a small model. One of them still misses.
*/
const SMALL_WRITER: Point[] = [...mirroredAround(CENTER).slice(0, 9), { x: 600, y: 700 }];
const SMALL_WRITER_IN_WORDS = 'Nine of ten reminders by the small model landed in the middle. One is far from it.';

/**
QUIZ-1622. Ten questions that the old model got right, asked of a new one with a higher score. Two of them go wrong.
*/
const AFTER_UPGRADE: Point[] = [...mirroredAround(CENTER).slice(0, 8), ...FAR_OUT.slice(8)];
const AFTER_UPGRADE_IN_WORDS = 'Eight of ten questions still land in the middle with the new model. Two are far from it.';

type Screen = { headline: string; line: string; button: string; picture: string };

/**
The words, the dots and the verdicts of one lesson. A `picture` is what a screen reader hears for the drawing.
*/
export type FindTheTargetWords = {
  before: Screen;
  aiming: Screen;
  markerName: string;
  shots: Point[];
  // More dots that land at the end. The target of such a lesson is no secret, and stands there from the start.
  laterShots?: Point[];
  // The later dots are the first ones after a move, so the first ones go away.
  haveShotsMoved?: boolean;
  // Where `Show me the answer` puts the marker.
  answer: Point;
  placeInWords: (guess: Point) => string;
  after: {
    headline: string;
    verdictFor: (guess: Point) => string;
    // The line under each verdict.
    reason?: string;
    statusFor: (guess: Point) => string;
    pictureFor: (guess: Point) => string;
    // The names on the drawing. The one beside the marker has an entry for each line of it.
    labels?: { center: string; marker: [string, string] };
  };
};

const STILL_RIGHT_IN_WORDS = 'Six of ten answers are still in the middle. The other four are far from it.';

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
  'lost-across-turns': {
    before: {
      headline: 'Ten tries, one message.',
      line: 'The middle is what you asked for. Each dot is one try at the same request.',
      button: 'Send it in one message',
      picture: 'A target, before the first try.',
    },
    aiming: {
      headline: 'Now send it in six.',
      line: 'The same request, in six pieces. Put the circle where you think the next ten will land.',
      button: 'Send the six messages',
      picture: MIDDLE_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: SPREAD,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'All over the place.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'You expected the same as before. Two landed in the middle, and eight didn\'t.'
        : 'You expected them to miss. They did, but each in its own direction.'),
      reason: 'After the first piece it guessed the rest, and it mostly stuck to its guess.',
      statusFor: () => SPREAD_IN_WORDS,
      pictureFor: () => `${MIDDLE_IN_WORDS} Then it came in six. ${SPREAD_IN_WORDS}`,
    },
  },
  'better-signals-of-confidence': {
    before: {
      headline: '“I\'m 95% sure.”',
      line: 'The middle is its first answer to a long sum.',
      button: 'Show its first answer',
      picture: 'A target, before its first answer.',
    },
    aiming: {
      headline: 'Now ask nine more times.',
      line: 'The same sum, each time in a new chat. Put the circle where you think the answers will land.',
      button: 'Ask nine more times',
      picture: FIRST_ANSWER_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: [CENTER],
    laterShots: NINE_MORE,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Ten tries, nine answers.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'One more try landed on its first answer, and eight didn\'t.'
        : 'You had your doubts. Eight of nine missed its first answer, each in its own direction.'),
      reason: 'If they had all agreed, that would be a better sign. It still wouldn\'t be proof.',
      statusFor: () => NINE_MORE_IN_WORDS,
      pictureFor: () => `${FIRST_ANSWER_IN_WORDS} ${NINE_MORE_IN_WORDS}`,
    },
  },
  'debating-models': {
    before: {
      headline: 'Ten copies, one question.',
      line: 'The middle is the right answer. Each dot is what one copy thinks.',
      button: 'Ask the ten copies',
      picture: 'A target, before the first answer.',
    },
    aiming: {
      headline: 'Now let them argue.',
      line: 'Two copies have it right. Put the circle where you think all ten will end up.',
      button: 'Let them argue',
      picture: LEANING_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: BEFORE_THE_ARGUMENT,
    laterShots: SHOTS,
    haveShotsMoved: true,
    answer: GROUP,
    placeInWords: circleInWords,
    after: {
      headline: 'They agree. They\'re wrong.',
      verdictFor: guess => {
        if (isNear(GROUP, guess, 90)) {return 'Six of them leaned that way before the first word.';}
        if (isNear(CENTER, guess, 90)) {return 'You trusted the two that had it right. The others talked them out of it.';}
        return 'They didn\'t meet halfway. They all went to where most of them stood.';
      },
      reason: 'Nobody looked anything up. They only had each other.',
      statusFor: () => AGREED_IN_WORDS,
      pictureFor: () => `${LEANING_IN_WORDS} Then they argued. ${AGREED_IN_WORDS}`,
    },
  },
  'abilities-that-seem-to-jump': {
    before: {
      headline: 'Only a bullseye counts.',
      line: 'Each dot is a crossword that a small model filled in. With one wrong word, it scores nothing.',
      button: 'Hand out ten crosswords',
      picture: 'A target, before the first crossword.',
    },
    aiming: {
      headline: 'Zero out of ten.',
      line: 'A bigger model gets ten, and it scores zero, too. Put the circle where you think its crosswords land.',
      button: 'Show the bigger model',
      picture: FAR_OUT_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: FAR_OUT,
    laterShots: JUST_OUTSIDE,
    // On the ring where the new dots land.
    answer: { x: 330, y: 305 },
    placeInWords: circleInWords,
    after: {
      headline: 'Zero again. But look how close.',
      verdictFor: guess => (isNear(CENTER, guess, 210)
        ? 'The same zero, and hardly a word wrong.'
        : 'You read the zero as “far away”. The bigger model had hardly a word wrong.'),
      reason: 'The score is the same for both. It can\'t tell you which one is nearly there.',
      statusFor: () => JUST_OUTSIDE_IN_WORDS,
      pictureFor: () => `${FAR_OUT_IN_WORDS} ${JUST_OUTSIDE_IN_WORDS}`,
    },
  },
  'choosing-few-shot-examples': {
    before: {
      headline: 'Six good examples.',
      line: 'Each dot is one test of your prompt. The closer to the middle, the better the score.',
      button: 'Test it ten times',
      picture: 'A target, before the first test.',
    },
    aiming: {
      headline: 'Now shuffle them.',
      line: 'The same six examples, in ten new orders. Put the circle where you think the ten scores will land.',
      button: 'Test ten orders',
      picture: ONE_ORDER_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: SPREAD,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'The order did that.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Two orders did as well as before, and eight didn\'t.'
        : 'You expected them to miss. Eight of ten did, some by a little and some by a lot.'),
      reason: 'The same six examples, and all of them correct.',
      statusFor: () => TEN_ORDERS_IN_WORDS,
      pictureFor: () => `${ONE_ORDER_IN_WORDS} Then the order changed. ${TEN_ORDERS_IN_WORDS}`,
    },
  },
  'politeness-and-tone': {
    before: {
      headline: 'Just ask.',
      line: 'The middle is the right answer. Each dot is one try.',
      button: 'Ask ten times',
      picture: 'A target, before the first try.',
    },
    aiming: {
      headline: 'Now ask nicely.',
      line: 'The same question, with “please” and “thank you”. Put the circle where you think the next ten will land.',
      button: 'Ask politely',
      picture: FIRST_TEN_MISS_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: SHOTS,
    laterShots: POLITE,
    answer: GROUP,
    placeInWords: circleInWords,
    after: {
      headline: 'The same place.',
      verdictFor: guess => {
        if (isNear(GROUP, guess, 90)) {return 'The “please” didn\'t help. Nothing moved.';}
        if (isNear(CENTER, guess, 90)) {return 'You expected “please” to fix it. It missed in the same way as before.';}
        return 'You expected it to move. It stayed where it was.';
      },
      reason: 'The question had the same facts in it. Only the tone was new.',
      statusFor: () => POLITE_IN_WORDS,
      pictureFor: () => `${FIRST_TEN_MISS_IN_WORDS} ${POLITE_IN_WORDS}`,
    },
  },
  'reading-a-models-reasoning': {
    before: {
      headline: '“Use only French.”',
      line: 'The middle is your rule. Each dot is one final answer.',
      button: 'Show ten answers',
      picture: 'A target, before the first answer.',
    },
    aiming: {
      headline: 'Now look at its thinking.',
      line: 'You gave its thinking the same rule. Put the circle where you think those ten will land.',
      button: 'Show its thinking',
      picture: FINAL_ANSWERS_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: SIX_OF_TEN,
    laterShots: THOUGHTS,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Not one of ten.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Its answers mostly listened, and its thinking didn\'t.'
        : 'You didn\'t expect it to listen, and it didn\'t.'),
      reason: 'It\'s the same model and the same rule.',
      statusFor: () => THOUGHTS_IN_WORDS,
      pictureFor: () => `${FINAL_ANSWERS_IN_WORDS} ${THOUGHTS_IN_WORDS}`,
    },
  },
  'prompts-do-not-travel-between-models': {
    before: {
      headline: 'Your best prompt.',
      line: 'The middle is the right answer. Each dot is one answer from your old model.',
      button: 'Ask the old model',
      picture: 'A target, before the first answer.',
    },
    aiming: {
      headline: 'Now a new model.',
      line: 'It gets the same prompt, word for word. Put the circle where you think its ten answers will land.',
      button: 'Ask the new model',
      picture: OLD_MODEL_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: SHOTS,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Same prompt, and it missed.',
      verdictFor: guess => {
        if (isNear(CENTER, guess, 90)) {return 'It was the best prompt for the old model. The new one missed every time.';}
        if (isNear(GROUP, guess, 90)) {return 'You saw that coming. All ten are off in the same way.';}
        return 'You expected a miss, and it was one. All ten are off in the same way.';
      },
      reason: 'Nobody had changed a word. The prompt was tuned to another model.',
      statusFor: () => NEW_MODEL_IN_WORDS,
      pictureFor: () => `${OLD_MODEL_IN_WORDS} ${NEW_MODEL_IN_WORDS}`,
    },
  },
  'how-to-judge-a-retrieval-system': {
    before: {
      headline: 'Test your bot.',
      line: 'The middle is a good answer. Each dot is one of your test questions.',
      button: 'Run your ten tests',
      picture: 'A target, before the first test.',
    },
    aiming: {
      headline: 'Ten out of ten.',
      line: 'Now ten real users ask what they like. Put the circle where you think the answers will land.',
      button: 'Let the users in',
      picture: TESTS_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: REAL_USERS,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Six good, four far off.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Six landed in the middle, as in your tests. Four didn\'t come close.'
        : 'Six were as good as in your tests. The other four missed, each in its own direction.'),
      reason: 'You wrote the tests, so they only asked what you had thought of.',
      statusFor: () => REAL_USERS_IN_WORDS,
      pictureFor: () => `${TESTS_IN_WORDS} ${REAL_USERS_IN_WORDS}`,
    },
  },
  'reading-a-vector-search-benchmark': {
    before: {
      headline: 'Find the nearest ten.',
      line: 'The middle is a question. Each dot is a page, and the nearest ones are closest to the middle.',
      button: 'Run the search',
      picture: 'A target, before the search.',
    },
    aiming: {
      headline: 'Ten out of ten.',
      line: 'It found the ten nearest pages, and that\'s all that this benchmark counts. Ten customers asked this. Put the circle where you think the pages are that helped them.',
      button: 'Show what helped',
      picture: NEAREST_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: HELPED,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Near, but not much help.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Two of the pages that helped were among the nearest, and eight weren\'t.'
        : 'Eight of the pages that helped were further out, each in its own direction. Two were among the nearest.'),
      reason: 'The search did its job. Nobody had counted whether the nearest pages helped.',
      statusFor: () => HELPED_IN_WORDS,
      pictureFor: () => `${NEAREST_IN_WORDS} ${HELPED_IN_WORDS}`,
    },
  },
  'is-semantic-chunking-worth-it': {
    before: {
      headline: 'Plain cuts first.',
      line: 'Each dot is one test of a search. The closer to the middle, the more answers it found.',
      button: 'Run ten tests',
      picture: 'A target, before the first test.',
    },
    aiming: {
      headline: 'Now the smart splitter.',
      line: 'It cuts where the topic changes, and it costs six times as much. Put the circle where you think its ten tests will land.',
      button: 'Pay for the smart cuts',
      picture: PLAIN_CUTS_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: JUST_OUTSIDE,
    laterShots: SAME_RING,
    // On the ring where the new dots land.
    answer: { x: 330, y: 305 },
    placeInWords: circleInWords,
    after: {
      headline: 'The same ring.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'You put it in the middle. The dots stayed about as far out as before.'
        : 'Some landed a bit closer, and some a bit further out. Together, they found about as much.'),
      reason: 'It was the same search, with the same questions. Only the cuts and the bill had changed.',
      statusFor: () => SMART_CUTS_IN_WORDS,
      pictureFor: () => `${PLAIN_CUTS_IN_WORDS} ${SMART_CUTS_IN_WORDS}`,
    },
  },
  'placement-in-a-real-pipeline': {
    before: {
      headline: 'Ten right answers.',
      line: 'Each dot is the answer to one question. The middle is right. The bot gets five pages each time, with the right one on top.',
      button: 'Ask ten questions',
      picture: 'A target, before the first answer.',
    },
    aiming: {
      headline: 'Shuffle the other four.',
      line: 'The right page stays on top. The questions stay the same. Put the circle where you think the ten answers will land.',
      button: 'Ask them again',
      picture: 'A target. Ten answers sit close together in the middle.',
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: SIX_OF_TEN,
    // The later dots are the same ten questions.
    haveShotsMoved: true,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Four answers moved.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Six stayed right, and four didn\'t.'
        : 'Six stayed in the middle, and four landed far from it.'),
      reason: 'The right page was on top each time. Only the four under it had changed places.',
      statusFor: () => STILL_RIGHT_IN_WORDS,
      pictureFor: () => `A target. ${STILL_RIGHT_IN_WORDS}`,
    },
  },
  'the-model-changes-under-its-name': {
    before: {
      headline: 'Your test in March.',
      line: 'The middle is the right answer. Each dot is one answer from the AI.',
      button: 'Ask it ten times',
      picture: 'A target, before the first answer.',
    },
    aiming: {
      headline: 'Now ten weeks go by.',
      line: 'The same name and the same prompt, and one question a week. Put the circle where you think the answer of week ten will land.',
      button: 'Show the ten weeks',
      picture: MARCH_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: DRIFT,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'It wandered off.',
      verdictFor: guess => {
        if (isNear(CENTER, guess, 90)) {return 'In March it was right there. Then it moved, a little further each week.';}
        if (isNear(GROUP, guess, 90)) {return 'That\'s where it was by week ten, a long way from March.';}
        return 'It moved a little further each week, toward the top right edge.';
      },
      reason: 'The name and the prompt were the same all along. Nobody told you that anything had changed.',
      statusFor: () => DRIFT_IN_WORDS,
      pictureFor: () => `${MARCH_IN_WORDS} ${DRIFT_IN_WORDS}`,
    },
  },
  'fresh-and-rewritten-test-items': {
    before: {
      headline: 'Ten famous problems.',
      line: 'The middle is the right answer. Each dot is one problem that everybody tests with.',
      button: 'Hand them out',
      picture: 'A target, before the first problem.',
    },
    aiming: {
      headline: 'Now in other words.',
      line: 'The same ten problems, with new names and a new story. Put the circle where you think they will land.',
      button: 'Hand them out again',
      picture: FAMOUS_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: SIX_OF_TEN,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Four of them missed.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Six landed in the middle again, and four didn\'t.'
        : 'You had your doubts. Four of ten missed, and six didn\'t.'),
      reason: 'They were the same ten problems. Only the words were new.',
      statusFor: () => REWORDED_IN_WORDS,
      pictureFor: () => `${FAMOUS_IN_WORDS} ${REWORDED_IN_WORDS}`,
    },
  },
  'what-a-benchmark-measures': {
    before: {
      headline: 'The winner.',
      line: 'The middle is a perfect score. The dot is the top model on a public test.',
      button: 'Show the winner',
      picture: 'A target, before the winner.',
    },
    aiming: {
      headline: 'Now your own work.',
      line: 'It gets ten different jobs from your company. Put the circle where you think they will land.',
      button: 'Give it ten jobs',
      picture: WINNER_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: [CENTER],
    laterShots: TEN_JOBS,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Three of ten.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Three jobs landed in the middle, like the test. Seven didn\'t.'
        : 'You had your doubts. Seven of ten missed, each in its own way.'),
      reason: 'The test had asked about things like those three. It had never asked about the rest.',
      statusFor: () => TEN_JOBS_IN_WORDS,
      pictureFor: () => `${WINNER_IN_WORDS} ${TEN_JOBS_IN_WORDS}`,
    },
  },
  'what-makes-one-call-harder': {
    before: {
      headline: 'When does the band play?',
      line: 'The middle is the right time. Each dot is one answer from your bot. Its tool sends back one line, with the time in it.',
      button: 'Ask it ten times',
      picture: 'A target, before the first answer.',
    },
    aiming: {
      headline: 'Ten out of ten.',
      line: 'Now the tool sends the whole program. That\'s 200 lines, and the same time is in there. Put the circle where you think the answers will land.',
      button: 'Send the whole program',
      picture: SHORT_REPLY_IN_WORDS,
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: WHOLE_PROGRAM,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Five out of ten.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Five landed in the middle, as before. The other five named some other time.'
        : 'You had your doubts. Five of them missed, and five still got it right.'),
      reason: 'The time was in there on every try, with 199 other lines around it.',
      statusFor: () => WHOLE_PROGRAM_IN_WORDS,
      pictureFor: () => `${SHORT_REPLY_IN_WORDS} ${WHOLE_PROGRAM_IN_WORDS}`,
    },
  },
  'reason-first-format-second': {
    before: {
      headline: 'The answer comes first.',
      line: 'The middle is the right answer. Each dot is one try. The model fills in the answer, and then the field with its reasoning.',
      button: 'Ask it ten times',
      picture: 'A target, before the first try.',
    },
    aiming: {
      headline: 'All ten missed.',
      line: 'Now swap the two fields, and change nothing else. Put the circle where you think the next ten will land.',
      button: 'Swap the fields',
      picture: 'A target. Ten tries sit close together near the top right edge, away from the middle.',
    },
    markerName: 'Your circle',
    shots: tenAround(GROUP),
    laterShots: SWAPPED_FIELDS,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Nine of ten.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'You saw that coming. Only the order of two fields had changed.'
        : 'They landed in the middle. Only the order of two fields had changed.'),
      reason: 'This time it had worked out the answer before it filled it in.',
      statusFor: () => SWAPPED_FIELDS_IN_WORDS,
      pictureFor: () => 'A target. Ten tries sit close together near the top right edge, away from the middle. After the swap, nine of ten tries landed in the middle. One is far from it.',
    },
  },
  'choosing-the-similarity-model': {
    before: {
      headline: 'First in the ranking.',
      line: 'The middle is right. Each dot is a test in which this model says which of two questions is more like a third.',
      button: 'Run ten tests',
      picture: 'A target, before the first test.',
    },
    aiming: {
      headline: 'Ten out of ten.',
      line: 'Now it works in your cache, which reuses each answer with a score above 0.90. Put the circle where you think the reused answers will land.',
      button: 'Put it to work',
      picture: 'A target. Ten tests of the ranking sit close together in the middle.',
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: PUT_TO_WORK,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Four of ten.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Four landed in the middle, like the tests. Six didn\'t fit the question.'
        : 'You had your doubts. Six of ten didn\'t fit the question.'),
      reason: 'It had put each pair in the right order. But in the cache, wrong matches scored above 0.90, too.',
      statusFor: () => PUT_TO_WORK_IN_WORDS,
      pictureFor: () => 'A target. Ten tests of the ranking sit close together in the middle. Four of ten reused answers landed in the middle. The other six are far from it.',
    },
  },
  'is-the-bigger-model-better': {
    before: {
      headline: 'Take the biggest one.',
      line: 'The middle is a perfect reminder for a dentist appointment. Each dot is one reminder by the biggest model.',
      button: 'Write ten reminders',
      picture: 'A target, before the first reminder.',
    },
    aiming: {
      headline: 'Ten out of ten.',
      line: 'Now a small model writes them, for a tenth of the money. Put the circle where you think its ten will land.',
      button: 'Ask the small one',
      picture: 'A target. Ten reminders by the biggest model sit close together in the middle.',
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: SMALL_WRITER,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Nine of ten.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'You trusted the small one, and it did nearly as well.'
        : 'You sent the small one too far out. It did nearly as well.'),
      reason: 'A reminder is an everyday task. For a hard one, the biggest may still be worth its price.',
      statusFor: () => SMALL_WRITER_IN_WORDS,
      pictureFor: () => 'A target. Ten reminders by the biggest model sit close together in the middle. Nine of ten reminders by the small model landed in the middle. One is far from it.',
    },
  },
  'an-upgrade-that-regresses': {
    before: {
      headline: 'The old model.',
      line: 'The middle is a right answer. Each dot is one question that it always gets right.',
      button: 'Ask all ten',
      picture: 'A target, before the first question.',
    },
    aiming: {
      headline: 'All ten are right.',
      line: 'The new model scores 7 points higher on the whole test. It gets the same ten questions. Put the circle where you think they will land.',
      button: 'Switch to the new one',
      picture: 'A target. Ten answers of the old model sit close together in the middle.',
    },
    markerName: 'Your circle',
    shots: tenAround(CENTER),
    laterShots: AFTER_UPGRADE,
    answer: CENTER,
    placeInWords: circleInWords,
    after: {
      headline: 'Two got worse.',
      verdictFor: guess => (isNear(CENTER, guess, 90)
        ? 'Eight are still where you put them. Two used to be right, and now they go wrong.'
        : 'You had your doubts. Two go wrong now, and eight are still right.'),
      reason: 'It got more of the other questions right. So the score went up, and it hid these two.',
      statusFor: () => AFTER_UPGRADE_IN_WORDS,
      pictureFor: () => 'A target. Ten answers of the old model sit close together in the middle. Eight of ten questions still land in the middle with the new model. Two are far from it.',
    },
  },
};
