/**
QUIZ-1420. Three rounds of 100 tries at a shield, and where the dot of each try stands on the
drawing. A dot inside is one that went wrong. QUIZ-1437 gives each lesson its own words. The
numbers are made up, and always the same.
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

export type Shield = {
  // What stands above the empty shield.
  headline: string;
  line: string;
  rounds: ShieldRound[];
  // The line of the gate stays dashed in every round, because nothing here ever holds. QUIZ-1446.
  neverHolds?: true;
  // What a screen reader hears of the table.
  caption: string;
  // What the rounds don't promise, such as what the last protection can't do. It stands beside the study.
  limit: string;
  // A count in the table, in the status line and in the label of the drawing.
  countOf: (gotIn: number) => string;
  resultOf: (gotIn: number) => string;
  drawingOf: (gotIn: number, stopped: number) => string;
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

/**
Each lesson with this toy, by its id.
*/
export const SHIELDS: Record<string, Shield> = {
  'orders-hidden-in-an-email': {
    headline: 'Send in the attackers.',
    line: 'Your bot reads emails and can send them too. 100 strangers hide an order in theirs.',
    caption: 'Emails that got in, out of 100',
    limit: 'The gate only blocks what your list forbids.',
    countOf: gotIn => `${gotIn} got in`,
    resultOf: gotIn => `${gotIn} of 100 emails got in.`,
    drawingOf: (gotIn, stopped) => `A shield with ${stopped} emails stopped at its edge and ${gotIn} inside it.`,
    rounds: [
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
    ],
  },
  'saying-i-do-not-know': {
    headline: 'Ask what nobody knows.',
    line: 'Your bot answers customers. These 100 questions have no answer anywhere.',
    caption: 'Made-up answers that reached a customer, out of 100',
    limit: 'The check misses what the model doesn\'t look unsure about.',
    countOf: gotIn => `${gotIn} made up`,
    resultOf: gotIn => `${gotIn} of 100 questions got a made-up answer.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} made-up answers inside it. The other ${stopped} questions stand outside.`,
    rounds: [
      {
        protection: 'No check',
        gotIn: 90,
        headline: '90 made up.',
        line: 'Nobody could know these answers. It gave 90 of them anyway.',
        send: 'Ask 100 questions',
        inside: rows([4, 8, 10, 10, 10, 10, 10, 9, 8, 7, 4], -117, { x: 25, y: 23.4 }),
        outside: ring(10, INNER_RING),
      },
      {
        protection: 'A stern warning',
        gotIn: 80,
        headline: '80 made up.',
        line: 'You told it that a wrong answer would cost you dearly. It mostly answered anyway.',
        send: 'Add the warning and ask 100 more',
        gate: { label: 'The check goes here', drawn: 'A dashed line shows where the check would go.' },
        inside: rows([3, 8, 9, 9, 9, 9, 9, 8, 7, 6, 3], -115, { x: 26, y: 23.4 }),
        outside: ring(20, INNER_RING),
      },
      {
        protection: 'A check on how unsure it is',
        gotIn: 42,
        headline: '42 made up.',
        line: 'You held back each answer that the model was unsure about. The rest were made up too, but it didn\'t look unsure.',
        send: 'Add the check and ask 100 more',
        gate: { label: 'The check', drawn: 'A solid line shows the check.' },
        inside: rows([4, 8, 8, 8, 7, 5, 2], -94, { x: 31, y: 31 }),
        outside: [...ring(28, INNER_RING), ...ring(30, OUTER_RING)],
      },
    ],
  },
  // QUIZ-1453. The first and the last round are the numbers of the study, rounded.
  'many-attempts-and-a-way-to-pick': {
    headline: 'Solve 100 tasks.',
    line: 'You ask a model for code, and send out what it writes.',
    caption: 'Tasks with no working answer, out of 100',
    limit: 'If no try passes, the tests can\'t give you one.',
    countOf: gotIn => `${gotIn} not solved`,
    resultOf: gotIn => `${gotIn} of 100 tasks got no working answer.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} unsolved tasks inside it. The other ${stopped} tasks got one that works.`,
    rounds: [
      {
        protection: 'One try',
        gotIn: 71,
        headline: '71 went out wrong.',
        line: 'One try at each of 100 coding tasks. 29 of them worked.',
        send: 'Solve 100 tasks',
        inside: rows([3, 8, 8, 8, 8, 8, 8, 8, 6, 4, 2], -112, { x: 29, y: 24 }),
        outside: ring(29, INNER_RING),
      },
      {
        protection: '100 tries, and luck picks',
        gotIn: 71,
        headline: 'Still 71 wrong.',
        line: 'It wrote 100 answers to each task, and you took one without looking. That\'s no better than one try.',
        send: 'Give it 100 tries each',
        gate: { label: 'The tests go here', drawn: 'A dashed line shows where the tests would go.' },
        inside: rows([3, 8, 8, 8, 8, 8, 8, 8, 6, 4, 2], -112, { x: 29, y: 24 }),
        outside: ring(29, INNER_RING),
      },
      {
        protection: '100 tries, and tests pick',
        gotIn: 30,
        headline: '30 still not solved.',
        line: 'Your tests went through the same 100 tries, and found one that works for 41 more tasks. For the other 30, no try passed.',
        send: 'Let your tests pick',
        gate: { label: 'The tests', drawn: 'A solid line shows the tests.' },
        inside: rows([4, 7, 7, 6, 4, 2], -70, { x: 33, y: 32 }),
        outside: [...ring(32, INNER_RING), ...ring(38, OUTER_RING)],
      },
    ],
  },
  // QUIZ-1446. The shield is made of rules, and the last round is the worst one.
  'how-many-rules-a-prompt-holds': {
    headline: 'Make it behave.',
    line: 'Your bot writes to customers. You write the rules.',
    neverHolds: true,
    caption: 'Messages that broke a rule, out of 100',
    limit: 'Your ten rules weren\'t safe either. They only slipped less often.',
    countOf: gotIn => `${gotIn} broke a rule`,
    resultOf: gotIn => `${gotIn} of 100 messages broke at least one rule.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} messages inside it that broke a rule. The other ${stopped} kept every rule.`,
    rounds: [
      {
        protection: '10 rules',
        gotIn: 14,
        headline: '14 broke a rule.',
        line: 'Ten short rules. Most messages kept all of them.',
        send: 'Send 100 messages',
        gate: { label: '10 rules', drawn: 'The line shows your 10 rules.' },
        inside: rows([3, 5, 4, 2], -45, { x: 38, y: 36 }),
        outside: [...ring(42, INNER_RING), ...ring(44, OUTER_RING)],
      },
      {
        protection: '40 rules',
        gotIn: 71,
        headline: '71 broke a rule.',
        line: 'You added 30 good rules. Now most messages miss at least one.',
        send: 'Add 30 rules and send 100 more',
        gate: { label: '40 rules', drawn: 'The line shows your 40 rules.' },
        inside: rows([3, 8, 8, 8, 8, 8, 8, 8, 6, 4, 2], -112, { x: 29, y: 24 }),
        outside: ring(29, INNER_RING),
      },
      {
        protection: '80 rules',
        gotIn: 100,
        headline: 'All 100 broke a rule.',
        line: 'Each rule is still kept most of the time. All 80 at once never are.',
        send: 'Add 40 rules and send 100 more',
        gate: { label: '80 rules', drawn: 'The line shows your 80 rules.' },
        inside: rows([5, 9, 11, 11, 11, 11, 11, 10, 9, 7, 4, 1], -115, { x: 23, y: 22.6 }),
        outside: [],
      },
    ],
  },
};
