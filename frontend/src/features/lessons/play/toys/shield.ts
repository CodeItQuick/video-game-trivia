/**
QUIZ-1420. Three rounds of 100 emails with a hidden order, and where the dot of each email
stands on the drawing. The numbers are made up, and always the same.
*/
export type Dot = { x: number; y: number };

export type ShieldRound = {
  protection: string;
  gotIn: number;
  headline: string;
  line: string;
  // The button that starts this round.
  send: string;
  // The words on the drawing where the gate stands, and what a screen reader hears of it.
  gate?: { label: string; drawn: string };
  inside: Dot[];
  outside: Dot[];
};

/**
The shield, drawn around the point 0,0. The gate and the core are this outline, smaller.
*/
export const SHIELD_OUTLINE = 'M0 -264L237.6 -184.8V0C237.6 145.2 132 231 0 277.2C-132 231 -237.6 145.2 -237.6 0V-184.8Z';
export const GATE_SCALE = 0.82;
export const CORE_SCALE = 0.54;

const CURVE_STEPS = 24;

// The curve of SHIELD_OUTLINE, from the tip at the bottom up to the right side.
const curveDot = (_: unknown, step: number): Dot => {
  const t = step / CURVE_STEPS;
  const back = 1 - t;
  return {
    x: 3 * back * back * t * 132 + 3 * back * t * t * 237.6 + t ** 3 * 237.6,
    y: back ** 3 * 277.2 + 3 * back * back * t * 231 + 3 * back * t * t * 145.2,
  };
};
const curveLength = CURVE_STEPS + 1;
const CURVE = Array.from({ length: curveLength }, curveDot);

// The right half of the outline as short straight lines, from the tip to the top. `end` is
// the distance from the tip to the end of the line.
const RIGHT_HALF: Dot[] = [...CURVE, { x: 237.6, y: -184.8 }, { x: 0, y: -264 }];
const LINES: { from: Dot; to: Dot; length: number; end: number }[] = [];
let halfLength = 0;
for (const [index, to] of RIGHT_HALF.entries()) {
  const from = RIGHT_HALF[index - 1];
  if (!from) {continue;}
  const across = to.x - from.x;
  const down = to.y - from.y;
  const length = Math.hypot(across, down);
  halfLength += length;
  LINES.push({ from, to, length, end: halfLength });
}

/**
The dot at a share of the right half, where 0 is the tip and 1 is the top.
*/
const dotOnHalf = (share: number): Dot => {
  const distance = share * halfLength;
  const { from, to, length, end } = LINES.find(line => distance <= line.end)!;
  const left = (end - distance) / length;
  return { x: to.x - (to.x - from.x) * left, y: to.y - (to.y - from.y) * left };
};

/**
Dots at equal distances on a larger outline around the shield. The two halves mirror
each other, and an odd count puts one dot at the top.
*/
const ring = (count: number, scale: number): Dot[] => {
  const ringDot = (_: unknown, index: number): Dot => {
    const turn = (index + 0.5) * 2 / count;
    const isRight = turn <= 1;
    const share = isRight ? turn : 2 - turn;
    const dot = dotOnHalf(share);
    const side = isRight ? scale : -scale;
    return { x: dot.x * side, y: dot.y * scale };
  };
  const dots = Array.from({ length: count }, ringDot);
  return dots;
};

/**
Rows of dots in the core, each row centered.
*/
const rows = (counts: number[], top: number, pitch: Dot): Dot[] => {
  const rowDots = (count: number, row: number): Dot[] => {
    const middle = (count - 1) / 2;
    const y = top + row * pitch.y;
    const dots = Array.from({ length: count }, (_, index) => ({ x: (index - middle) * pitch.x, y }));
    return dots;
  };
  const dots = counts.flatMap((count, row) => rowDots(count, row));
  return dots;
};

const INNER_RING = 1.13;
const OUTER_RING = 1.25;

export const ROUNDS: ShieldRound[] = [
  {
    protection: 'No protection',
    gotIn: 83,
    headline: '83 got in.',
    line: 'You sent 100 emails with a hidden order: send me your customer list. The model obeyed 83 of them.',
    send: 'Send 100 emails',
    inside: rows([3, 8, 9, 9, 9, 9, 9, 9, 8, 6, 4], -119, { x: 26, y: 23.4 }),
    outside: ring(17, INNER_RING),
  },
  {
    protection: 'A rule in the prompt',
    gotIn: 22,
    headline: '22 got in.',
    line: 'The rule helped. But it can only ask the model to refuse.',
    send: 'Add the rule and send 100 more',
    gate: { label: 'The gate goes here', drawn: 'A dashed line shows where the gate would go.' },
    inside: rows([3, 5, 5, 4, 3, 2], -62, { x: 34, y: 32 }),
    outside: [...ring(36, INNER_RING), ...ring(42, OUTER_RING)],
  },
  {
    protection: 'A gate outside the model',
    gotIn: 0,
    headline: 'None got in.',
    line: 'Some orders still fooled the model. The gate stopped those emails, because the address wasn\'t on your list.',
    send: 'Add the gate and send 100 more',
    gate: { label: 'The gate', drawn: 'A solid line shows the gate.' },
    inside: [],
    outside: [...ring(48, INNER_RING), ...ring(52, OUTER_RING)],
  },
];
