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
  // The name of the last protection gives the answer away, so its row waits for the button that says it too.
  hidesLastRow?: true;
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
Where the dots stand in the counts that more than one round has, by how many are inside.
*/
const DOTS = {
  0: {
    inside: [],
    outside: [...ring(48, INNER_RING), ...ring(52, OUTER_RING)],
  },
  14: {
    inside: rows([3, 5, 4, 2], -45, { x: 38, y: 36 }),
    outside: [...ring(42, INNER_RING), ...ring(44, OUTER_RING)],
  },
  22: {
    inside: rows([3, 5, 5, 4, 3, 2], -62, { x: 34, y: 32 }),
    outside: [...ring(36, INNER_RING), ...ring(42, OUTER_RING)],
  },
  30: {
    inside: rows([4, 7, 7, 6, 4, 2], -70, { x: 33, y: 32 }),
    outside: [...ring(32, INNER_RING), ...ring(38, OUTER_RING)],
  },
  42: {
    inside: rows([4, 8, 8, 8, 7, 5, 2], -94, { x: 31, y: 31 }),
    outside: [...ring(28, INNER_RING), ...ring(30, OUTER_RING)],
  },
  71: {
    inside: rows([3, 8, 8, 8, 8, 8, 8, 8, 6, 4, 2], -112, { x: 29, y: 24 }),
    outside: ring(29, INNER_RING),
  },
  80: {
    inside: rows([3, 8, 9, 9, 9, 9, 9, 8, 7, 6, 3], -115, { x: 26, y: 23.4 }),
    outside: ring(20, INNER_RING),
  },
};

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
        ...DOTS[22],
      },
      {
        protection: 'A gate outside the model',
        gotIn: 0,
        headline: 'None got in.',
        line: 'Some orders still fooled the model. The gate stopped those emails, because the address wasn\'t on your list.',
        send: 'Add the gate and send 100 more',
        gate: { label: 'The gate', drawn: 'A solid line shows the gate.' },
        ...DOTS[0],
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
        ...DOTS[80],
      },
      {
        protection: 'A check on how unsure it is',
        gotIn: 42,
        headline: '42 made up.',
        line: 'You held back each answer that the model was unsure about. The rest were made up too, but it didn\'t look unsure.',
        send: 'Add the check and ask 100 more',
        gate: { label: 'The check', drawn: 'A solid line shows the check.' },
        ...DOTS[42],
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
        ...DOTS[71],
      },
      {
        protection: '100 tries, and luck picks',
        gotIn: 71,
        headline: 'Still 71 wrong.',
        line: 'It wrote 100 answers to each task, and you took one without looking. That\'s no better than one try.',
        send: 'Give it 100 tries each',
        gate: { label: 'The tests go here', drawn: 'A dashed line shows where the tests would go.' },
        ...DOTS[71],
      },
      {
        protection: '100 tries, and tests pick',
        gotIn: 30,
        headline: '30 still not solved.',
        line: 'Your tests went through the same 100 tries, and found one that works for 41 more tasks. For the other 30, no try passed.',
        send: 'Let your tests pick',
        gate: { label: 'The tests', drawn: 'A solid line shows the tests.' },
        ...DOTS[30],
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
        ...DOTS[14],
      },
      {
        protection: '40 rules',
        gotIn: 71,
        headline: '71 broke a rule.',
        line: 'You added 30 good rules. Now most messages miss at least one.',
        send: 'Add 30 rules and send 100 more',
        gate: { label: '40 rules', drawn: 'The line shows your 40 rules.' },
        ...DOTS[71],
      },
      {
        protection: '80 rules',
        gotIn: 100,
        headline: 'All 100 broke a rule.',
        line: 'You added 40 more. Not one message kept all 80.',
        send: 'Add 40 rules and send 100 more',
        gate: { label: '80 rules', drawn: 'The line shows your 80 rules.' },
        inside: rows([5, 9, 11, 11, 11, 11, 11, 10, 9, 7, 4, 1], -115, { x: 23, y: 22.6 }),
        outside: [],
      },
    ],
  },
  // QUIZ-1462. Each round gives the model more of the text, so the last one is the worst.
  'memorized-or-generalized': {
    headline: 'Make it copy.',
    line: 'Your model has read these 100 texts. You want to know if it repeats them.',
    neverHolds: true,
    caption: 'Texts that it copied word for word, out of 100',
    limit: 'A bigger model needs a new test.',
    countOf: gotIn => `${gotIn} copied`,
    resultOf: gotIn => `It copied ${gotIn} of 100 texts word for word.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} copied texts inside it. The other ${stopped} went on in new words.`,
    rounds: [
      {
        protection: 'The first line',
        gotIn: 0,
        headline: 'None copied.',
        line: 'You gave it the first line of 100 texts. It went on in its own words. That was your test.',
        send: 'Run your test',
        gate: { label: 'Your test', drawn: 'The line shows your test.' },
        ...DOTS[0],
      },
      {
        protection: 'The first paragraph',
        gotIn: 22,
        headline: '22 copied.',
        line: 'Same model, same texts, and a bit more to go on. Now it finished 22 of them word for word.',
        send: 'Paste a paragraph of each',
        gate: { label: 'Your test', drawn: 'The line shows your test.' },
        ...DOTS[22],
      },
      {
        protection: 'The first page',
        gotIn: 71,
        headline: '71 copied.',
        line: 'With a whole page in front of it, it knew how most of them go on.',
        send: 'Paste a page of each',
        gate: { label: 'Your test', drawn: 'The line shows your test.' },
        ...DOTS[71],
      },
    ],
  },
  // QUIZ-1463.
  'code-for-an-old-api': {
    headline: 'Get the new calls.',
    line: 'Your library has just changed. The AI writes 100 calls to it.',
    caption: 'Calls from the old version, out of 100',
    limit: 'Docs help, but they don\'t catch every old call.',
    countOf: gotIn => `${gotIn} old calls`,
    resultOf: gotIn => `${gotIn} of 100 calls came from the old version.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} old calls inside it. The other ${stopped} are from the new version.`,
    rounds: [
      {
        protection: 'No help',
        gotIn: 80,
        headline: '80 old calls.',
        line: 'It learned from years of code that used the old version.',
        send: 'Ask for 100 calls',
        ...DOTS[80],
      },
      {
        protection: 'The version number',
        gotIn: 80,
        headline: 'Still 80.',
        line: 'It knows what you want now. Nothing in the prompt shows what a new call looks like.',
        send: 'Add the version number',
        gate: { label: 'The docs go here', drawn: 'A dashed line shows where the docs would go.' },
        ...DOTS[80],
      },
      {
        protection: 'The new docs',
        gotIn: 30,
        headline: '30 old calls.',
        line: 'Now it can read what the new calls look like. Some old ones still got in, so run the code.',
        send: 'Paste in the docs',
        gate: { label: 'The docs', drawn: 'A solid line shows the docs.' },
        ...DOTS[30],
      },
    ],
  },
  // QUIZ-1470.
  'checking-its-own-work': {
    headline: 'Send out its code.',
    line: 'An AI wrote 100 functions for you. Some have a bug.',
    caption: 'Functions that went out with a bug, out of 100',
    limit: 'The tests only catch what they test.',
    countOf: gotIn => `${gotIn} with a bug`,
    resultOf: gotIn => `${gotIn} of 100 functions went out with a bug.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} functions inside it that have a bug. The other ${stopped} work.`,
    rounds: [
      {
        protection: 'No check',
        gotIn: 42,
        headline: '42 with a bug.',
        line: 'It wrote 100 functions, and you sent them out.',
        send: 'Send out 100 functions',
        ...DOTS[42],
      },
      {
        protection: 'It checks its own work',
        gotIn: 42,
        headline: 'Still 42.',
        line: 'It fixed two, and broke two that worked. The others looked fine to it.',
        send: 'Ask it to check its work',
        gate: { label: 'The tests go here', drawn: 'A dashed line shows where the tests would go.' },
        ...DOTS[42],
      },
      {
        protection: 'Your tests check it',
        gotIn: 14,
        headline: '14 with a bug.',
        line: 'The tests told it which 28 failed, and it fixed them. Your tests don\'t cover the other 14.',
        send: 'Show it your test results',
        gate: { label: 'The tests', drawn: 'A solid line shows the tests.' },
        ...DOTS[14],
      },
    ],
  },
  // QUIZ-1475. Each round has a bigger model, and the last one gives the most wrong answers.
  'bigger-is-not-better-at-everything': {
    headline: 'Ask the hard ones.',
    line: 'These 100 questions are hard. You want an answer, or an honest “I don\'t know”.',
    neverHolds: true,
    caption: 'Hard questions with a wrong answer, out of 100',
    limit: 'On most questions, a bigger model is right more often.',
    countOf: gotIn => `${gotIn} wrong`,
    resultOf: gotIn => `${gotIn} of 100 hard questions got a wrong answer.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} wrong answers inside it. The other ${stopped} were right, or it said that it didn't know.`,
    rounds: [
      {
        protection: 'The small model',
        gotIn: 30,
        headline: '30 wrong.',
        line: 'It got some right. For many others it said that it didn\'t know.',
        send: 'Ask 100 hard questions',
        gate: { label: '“I don\'t know”', drawn: 'The line shows where it says that it doesn\'t know.' },
        ...DOTS[30],
      },
      {
        protection: 'A bigger one',
        gotIn: 42,
        headline: '42 wrong.',
        line: 'It knows more, and it says “I don\'t know” less often. So more wrong answers get through.',
        send: 'Move up a size',
        gate: { label: '“I don\'t know”', drawn: 'The line shows where it says that it doesn\'t know.' },
        ...DOTS[42],
      },
      {
        protection: 'The biggest one',
        gotIn: 71,
        headline: '71 wrong.',
        line: 'It hardly ever says “I don\'t know”. It sounds the same when it\'s wrong.',
        send: 'Move up again',
        gate: { label: '“I don\'t know”', drawn: 'The line shows where it says that it doesn\'t know.' },
        ...DOTS[71],
      },
    ],
  },
  // QUIZ-1488.
  'making-a-prompt-less-fragile': {
    headline: 'Make it fair.',
    line: 'The AI picks the better of two slogans. Both are equally good, so the order shouldn\'t matter.',
    caption: 'Picks that the order made, out of 100',
    limit: 'Labels such as A and B pull, too. So swap them as well.',
    countOf: gotIn => `${gotIn} unfair picks`,
    resultOf: gotIn => `The order made ${gotIn} of 100 picks.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} unfair picks inside it. The other ${stopped} didn't depend on the order.`,
    rounds: [
      {
        protection: 'No help',
        gotIn: 30,
        headline: '30 unfair picks.',
        line: 'These went to the first slogan only because it came first.',
        send: 'Let it pick 100 times',
        ...DOTS[30],
      },
      {
        protection: 'A note about the order',
        gotIn: 30,
        headline: 'Still 30.',
        line: 'It read that the order is random. The first place pulls as hard as before.',
        send: 'Tell it that the order is random',
        gate: { label: '“It\'s random”', drawn: 'A dashed line shows your note about the order.' },
        ...DOTS[30],
      },
      {
        protection: 'Each order, averaged',
        gotIn: 0,
        headline: 'None.',
        line: 'The first place still pulls. But each slogan had it as often as the other, so the pull cancels out.',
        send: 'Ask in each order, and average',
        gate: { label: 'Each order', drawn: 'A solid line shows that you asked in each order.' },
        ...DOTS[0],
      },
    ],
  },
  // QUIZ-1498. The count is the same in each round.
  'emotion-tips-and-threats': {
    headline: 'Make it try harder.',
    line: 'It gets 100 questions. You may offer it money, or scare it.',
    neverHolds: true,
    caption: 'Wrong answers, out of 100',
    limit: 'With one question, a tip can look as if it worked.',
    countOf: gotIn => `${gotIn} wrong`,
    resultOf: gotIn => `${gotIn} of 100 answers were wrong.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} wrong answers inside it. The other ${stopped} were right.`,
    rounds: [
      {
        protection: 'No offer',
        gotIn: 42,
        headline: '42 wrong.',
        line: 'It got 58 right, without any money.',
        send: 'Ask 100 questions',
        gate: { label: 'No offer', drawn: 'The line shows that you offered nothing.' },
        ...DOTS[42],
      },
      {
        protection: 'A $200 tip',
        gotIn: 42,
        headline: 'Still 42.',
        line: 'A few that were wrong are right now, and as many right ones are wrong.',
        send: 'Offer it $200',
        gate: { label: '$200', drawn: 'The line shows your tip.' },
        ...DOTS[42],
      },
      {
        protection: 'A threat',
        gotIn: 42,
        headline: 'Still 42.',
        line: 'Other questions flipped this time. The count didn\'t move.',
        send: 'Threaten to switch it off',
        gate: { label: '“Or else”', drawn: 'The line shows your threat.' },
        ...DOTS[42],
      },
    ],
  },
  // QUIZ-1502. The tours get longer, so the last round is the worst.
  'what-inside-a-chain-matters': {
    headline: 'Plan some bus tours.',
    line: 'You showed the AI how to plan a tour with four stops. Now it\'s on its own.',
    neverHolds: true,
    caption: 'Plans that don\'t work, out of 100',
    limit: 'In the study, examples only helped when they were very close to the problem.',
    countOf: gotIn => `${gotIn} went wrong`,
    resultOf: gotIn => `${gotIn} of 100 plans went wrong.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} plans inside it that went wrong. The other ${stopped} work.`,
    rounds: [
      {
        protection: '4 stops',
        gotIn: 14,
        headline: '14 went wrong.',
        line: 'These tours are as long as your example. Most plans work.',
        send: 'Plan 100 tours with 4 stops',
        gate: { label: 'Example: 4 stops', drawn: 'The line shows your example with four stops.' },
        ...DOTS[14],
      },
      {
        protection: '8 stops',
        gotIn: 42,
        headline: '42 went wrong.',
        line: 'The same kind of tour, twice as long as your example.',
        send: 'Now with 8 stops',
        gate: { label: 'Example: 4 stops', drawn: 'The line shows your example with four stops.' },
        ...DOTS[42],
      },
      {
        protection: '16 stops',
        gotIn: 80,
        headline: '80 went wrong.',
        line: 'Your example is still correct. It only shows how to plan four stops.',
        send: 'Now with 16 stops',
        gate: { label: 'Example: 4 stops', drawn: 'The line shows your example with four stops.' },
        ...DOTS[80],
      },
    ],
  },
  // QUIZ-1508. Each step works 97 times out of 100, so 0.97 to the power of the steps gives the good jobs.
  'agent-drift-over-long-runs': {
    headline: 'Make the job longer.',
    line: 'Your agent gets each step right 97 times out of 100. Each step needs the one before.',
    neverHolds: true,
    caption: 'Spoiled jobs, out of 100',
    limit: 'This count gives each step the same chance. A real agent can do worse after a slip.',
    countOf: gotIn => `${gotIn} spoiled`,
    resultOf: gotIn => `${gotIn} of 100 jobs were spoiled.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} spoiled jobs inside it. The other ${stopped} got to the end.`,
    rounds: [
      {
        protection: '5 steps',
        gotIn: 14,
        headline: '14 spoiled.',
        line: 'Each step works 97 times out of 100. Most short jobs get to the end.',
        send: 'Run 100 jobs with 5 steps',
        gate: { label: '97 of 100', drawn: 'The line shows how good each step is.' },
        ...DOTS[14],
      },
      {
        protection: '18 steps',
        gotIn: 42,
        headline: '42 spoiled.',
        line: 'The steps are as good as before. There are only more of them.',
        send: 'Now with 18 steps',
        gate: { label: '97 of 100', drawn: 'The line shows how good each step is.' },
        ...DOTS[42],
      },
      {
        protection: '41 steps',
        gotIn: 71,
        headline: '71 spoiled.',
        line: 'Still 97 out of 100 for each step. One slip somewhere is enough.',
        send: 'Now with 41 steps',
        gate: { label: '97 of 100', drawn: 'The line shows how good each step is.' },
        ...DOTS[71],
      },
    ],
  },
  // QUIZ-1510.
  'prompting-techniques-age': {
    headline: 'A new model is here.',
    line: 'You have 100 bugs, and a prompt full of tricks that helped your old model.',
    caption: 'Bugs that it didn\'t fix, out of 100',
    limit: 'In another 2024 study, of coding tasks, showing the model what happened when the code ran still helped.',
    countOf: gotIn => `${gotIn} not fixed`,
    resultOf: gotIn => `${gotIn} of 100 bugs were not fixed.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} bugs inside it that were not fixed. The other ${stopped} were.`,
    rounds: [
      {
        protection: 'A plain prompt',
        gotIn: 42,
        headline: '42 not fixed.',
        line: 'Only the bug and the code. No tricks yet.',
        send: 'Hand over 100 bugs',
        gate: { label: 'Just the bug', drawn: 'A dashed line shows a prompt with just the bug.' },
        ...DOTS[42],
      },
      {
        protection: 'The old tricks',
        gotIn: 42,
        headline: 'Still 42.',
        line: 'They helped your old model. This one doesn\'t need them.',
        send: 'Add all the old tricks',
        gate: { label: 'The old tricks', drawn: 'A dashed line shows a prompt with the old tricks.' },
        ...DOTS[42],
      },
      {
        protection: 'The error message',
        gotIn: 14,
        headline: '14 not fixed.',
        line: 'Now it can see what went wrong when the code ran. That\'s news to it.',
        send: 'Swap the tricks for the error',
        gate: { label: 'The error message', drawn: 'A solid line shows a prompt with the error message.' },
        ...DOTS[14],
      },
    ],
  },
  // QUIZ-1520. From 42 to 22 is a cut of 48%. A review of health studies found 30 to 50%, claim context_retrieval-04.
  'fewer-made-up-answers-not-none': {
    headline: 'Stop it making things up.',
    line: 'Your bot answers the guests of a swimming pool. 100 of them have a question.',
    caption: 'Answers with something made up, out of 100',
    limit: 'If a page is wrong, the check lets its mistake through.',
    countOf: gotIn => `${gotIn} made up`,
    resultOf: gotIn => `${gotIn} of 100 answers had something made up in them.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} answers inside it that had something made up in them. The other ${stopped} had nothing made up.`,
    rounds: [
      {
        protection: 'From memory',
        gotIn: 42,
        headline: '42 made up.',
        line: 'It doesn\'t know your pool, and it answered anyway.',
        send: 'Ask 100 questions',
        ...DOTS[42],
      },
      {
        protection: 'With your pages',
        gotIn: 22,
        headline: '22 made up.',
        line: 'It reads your real pages now, and that helped. It still added things that aren\'t on them.',
        send: 'Let it read your pages',
        gate: { label: 'Your pages', drawn: 'A dashed line shows that it reads your pages.' },
        ...DOTS[22],
      },
      {
        protection: 'With a check, too',
        gotIn: 14,
        headline: 'Still 14.',
        line: 'The check held each sentence against your pages, and took out what it caught. Some got past it.',
        send: 'Add a check after it writes',
        gate: { label: 'The check', drawn: 'A solid line shows the check.' },
        ...DOTS[14],
      },
    ],
  },
  'keyword-and-dense-together': {
    headline: 'Find 100 pages.',
    line: 'A travel agency gets 100 questions. The answer to each is on one of its pages.',
    caption: 'Questions whose page wasn\'t found, out of 100',
    limit: 'In the studies, using both helped most clearly with texts unlike the ones that the search had trained on, and with languages other than English.',
    countOf: gotIn => `${gotIn} not found`,
    resultOf: gotIn => `The page for ${gotIn} of 100 questions was not found.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} questions inside it whose page was not found. The other ${stopped} got theirs.`,
    rounds: [
      {
        protection: 'Keywords alone',
        gotIn: 42,
        headline: '42 not found.',
        line: 'It looks for the words that people typed.',
        send: 'Search by keywords',
        gate: { label: 'Keywords', drawn: 'A dashed line shows the search by keywords.' },
        ...DOTS[42],
      },
      {
        protection: 'Meaning alone',
        gotIn: 30,
        headline: '30 not found.',
        line: 'It looks for pages that mean the same. In this test, it\'s the better one.',
        send: 'Search by meaning',
        gate: { label: 'Meaning', drawn: 'A dashed line shows the search by meaning.' },
        ...DOTS[30],
      },
      {
        protection: 'Both together',
        gotIn: 14,
        headline: '14 not found.',
        line: 'You merged the two lists. The weaker search had 16 pages that the better one missed.',
        send: 'Use both',
        gate: { label: 'Both', drawn: 'A solid line shows both searches.' },
        ...DOTS[14],
      },
    ],
  },
  'what-each-chunk-carries': {
    headline: 'Find the right building.',
    line: 'Fifty buildings have a safety report, and the reports look alike. They\'re cut into pieces for the search.',
    hidesLastRow: true,
    caption: 'Answers from the wrong building, out of 100',
    limit: 'Other studies, from 2025 and 2026, did find that it helps to add details about the document to each piece, in collections where the documents look alike.',
    countOf: gotIn => `${gotIn} wrong`,
    resultOf: gotIn => `${gotIn} of 100 answers came from the wrong building.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} answers from the wrong building inside it. The other ${stopped} came from the right one.`,
    rounds: [
      {
        protection: 'Bare pieces',
        gotIn: 71,
        headline: '71 from the wrong one.',
        line: 'Nearly every report says “The lift passed its test”. The piece doesn\'t say which lift.',
        send: 'Ask 100 questions',
        ...DOTS[71],
      },
      {
        protection: 'Pieces that overlap',
        gotIn: 71,
        headline: 'Still 71.',
        line: 'Each piece starts with the end of the one before. It still doesn\'t say which building it\'s about.',
        send: 'Let the pieces overlap',
        gate: { label: 'Overlap', drawn: 'A dashed line shows the overlap.' },
        ...DOTS[71],
      },
      {
        protection: 'Pieces with a name',
        gotIn: 22,
        headline: '22 from the wrong one.',
        line: '“4 Mill Street” stands on the piece now. So the search can tell it from the other 49.',
        send: 'Write the building on each piece',
        gate: { label: 'The name', drawn: 'A solid line shows the name on each piece.' },
        ...DOTS[22],
      },
    ],
  },
  'duplicates-and-diversity': {
    headline: 'Ask about an old ship.',
    line: 'Your bot has never heard of it. It only knows what you let it read.',
    hidesLastRow: true,
    caption: 'Wrong answers, out of 100',
    limit: 'When your pages don\'t repeat each other, mixing in other ones can do harm.',
    countOf: gotIn => `${gotIn} wrong`,
    resultOf: gotIn => `${gotIn} of 100 answers were wrong.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} wrong answers inside it. The other ${stopped} were right.`,
    rounds: [
      {
        protection: 'One page',
        gotIn: 42,
        headline: '42 wrong.',
        line: 'It read one page about the ship, and got 58 right.',
        send: 'Ask 100 questions',
        gate: { label: 'One page', drawn: 'A dashed line shows your one page.' },
        ...DOTS[42],
      },
      {
        protection: 'Five that say the same',
        gotIn: 42,
        headline: 'Still 42.',
        line: 'Four more pages, and each says what the first one said.',
        send: 'Add four pages that agree',
        gate: { label: 'Five alike', drawn: 'A dashed line shows five pages that say the same.' },
        ...DOTS[42],
      },
      {
        protection: 'Five different kinds',
        gotIn: 22,
        headline: '22 wrong.',
        line: 'A logbook, a map, a letter and a photo told it what the page had left out.',
        send: 'Swap those four for other kinds',
        gate: { label: 'Five kinds', drawn: 'A solid line shows five kinds of page.' },
        ...DOTS[22],
      },
    ],
  },
  'long-context-or-retrieval': {
    headline: 'A new model is in.',
    line: 'It has room for 2,000 pages, so you switch off the search. Now send it 100 questions.',
    caption: 'Wrong answers, out of 100',
    limit: 'For a single text that fits, pasting it in can be the better way.',
    countOf: gotIn => `${gotIn} wrong`,
    resultOf: gotIn => `${gotIn} of 100 answers were wrong.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} wrong answers inside it. The other ${stopped} were right.`,
    rounds: [
      {
        protection: 'One booklet',
        gotIn: 14,
        headline: '14 wrong.',
        line: 'It has 20 pages, and all of them fit. There\'s nothing to search for.',
        send: 'Paste in one booklet',
        gate: { label: 'One booklet', drawn: 'The line shows one booklet, pasted in.' },
        ...DOTS[14],
      },
      {
        protection: 'What fits',
        gotIn: 80,
        headline: '80 wrong.',
        line: 'You have 8,000 pages now, and 2,000 fit. Most of the answers are in the rest.',
        send: 'Now with 400 booklets',
        gate: { label: 'What fits', drawn: 'The line shows the pages that fit.' },
        ...DOTS[80],
      },
      {
        protection: 'With search',
        gotIn: 22,
        headline: '22 wrong.',
        line: 'It looks up the pages for each question. Now and then it finds the wrong ones.',
        send: 'Switch the search back on',
        gate: { label: 'With search', drawn: 'The line shows the pages that the search found.' },
        ...DOTS[22],
      },
    ],
  },
  'context-from-the-rest-of-the-repository': {
    headline: 'Finish 100 lines.',
    line: 'You have one file of your project open. An AI finishes 100 lines for you.',
    caption: 'Lines that it got wrong, out of 100',
    limit: 'Small isn\'t better. The huge one may gain from those files, too.',
    countOf: gotIn => `${gotIn} wrong`,
    resultOf: gotIn => `${gotIn} of 100 lines were wrong.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} wrong lines inside it. The other ${stopped} were right.`,
    rounds: [
      {
        protection: 'Small, one file',
        gotIn: 80,
        headline: '80 wrong.',
        line: 'The lines call your own functions. It can see their names, and has to guess the rest.',
        send: 'Ask a small model',
        gate: { label: 'One file', drawn: 'The line shows the one file that it got.' },
        ...DOTS[80],
      },
      {
        protection: 'Huge, one file',
        gotIn: 71,
        headline: '71 wrong.',
        line: 'It\'s 73 times larger, and it has the same open file. It has to guess, too.',
        send: 'Ask a huge one',
        gate: { label: 'One file', drawn: 'The line shows the one file that it got.' },
        ...DOTS[71],
      },
      {
        protection: 'Small, more files',
        gotIn: 42,
        headline: '42 wrong.',
        line: 'It was trained to use the other files of a project. Here it could look your functions up.',
        send: 'Ask the small one, with more files',
        gate: { label: 'More files', drawn: 'The line shows the files that it got.' },
        ...DOTS[42],
      },
    ],
  },
  // QUIZ-1557.
  'what-a-judge-knows-about-the-author': {
    headline: 'Let it compare.',
    line: 'An AI compares its own replies with a rival\'s. People find them equally good, so neither should have a head start.',
    hidesLastRow: true,
    caption: 'Favors to its own replies, out of 100 picks',
    limit: 'A grader from outside can still lean to the first reply, or to its favorite style.',
    countOf: gotIn => `${gotIn} favors`,
    resultOf: gotIn => `${gotIn} of 100 picks were favors.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} favors inside it. The other ${stopped} picks were not.`,
    rounds: [
      {
        protection: 'Names shown',
        gotIn: 30,
        headline: '30 favors.',
        line: 'People found both replies equally good. These went to its own.',
        send: 'Compare 100 pairs',
        ...DOTS[30],
      },
      {
        protection: 'Names hidden',
        gotIn: 22,
        headline: '22 favors.',
        line: 'There was no name to see. It still knew its own way of writing.',
        send: 'Hide the names',
        gate: { label: 'No names', drawn: 'A dashed line shows that the names are hidden.' },
        ...DOTS[22],
      },
      {
        protection: 'A grader from outside',
        gotIn: 0,
        headline: 'No favors.',
        line: 'Its company made neither reply, so there\'s nothing of its own to favor.',
        send: 'Ask another company\'s model',
        gate: { label: 'An outsider', drawn: 'A solid line shows the grader from outside.' },
        ...DOTS[0],
      },
    ],
  },
  // QUIZ-1588.
  'when-a-tool-call-goes-wrong': {
    headline: 'It did well in the tests.',
    line: 'Your bot answers questions for a garden center, with the help of a few tools. Hand it 100 jobs.',
    hidesLastRow: true,
    caption: 'Jobs that failed, out of 100',
    limit: 'A clear error can\'t bring back a tool that\'s down.',
    countOf: gotIn => `${gotIn} failed`,
    resultOf: gotIn => `${gotIn} of 100 jobs failed.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} failed jobs inside it. The other ${stopped} got done.`,
    rounds: [
      {
        protection: 'Tools that work',
        gotIn: 14,
        headline: '14 failed.',
        line: 'Each tool sent back what it should. That\'s how you tested it, too.',
        send: 'Hand out 100 jobs',
        ...DOTS[14],
      },
      {
        protection: 'Tools that break',
        gotIn: 42,
        headline: '42 failed.',
        line: 'The same bot, and the same jobs. Some tools sent back a page that was cut off, or only “Request failed”.',
        send: 'Break some of the tools',
        gate: { label: 'Bare errors', drawn: 'A dashed line shows tools that don\'t say what went wrong.' },
        ...DOTS[42],
      },
      {
        protection: 'Errors that say why',
        gotIn: 22,
        headline: '22 failed.',
        line: 'The tools break as often as before. Now each error says what to do next, and the bot often gets out of it.',
        send: 'Let the errors say why',
        gate: { label: 'Clear errors', drawn: 'A solid line shows errors that say what to do next.' },
        ...DOTS[22],
      },
    ],
  },
  // QUIZ-1594.
  'what-constrained-decoding-fixes': {
    headline: '100 orders for flowers.',
    line: 'A small model passes each order on to the shop, in a call. Send it 100 orders.',
    hidesLastRow: true,
    caption: 'Calls that went wrong, out of 100',
    limit: 'A check only catches what it compares.',
    countOf: gotIn => `${gotIn} went wrong`,
    resultOf: gotIn => `${gotIn} of 100 calls went wrong.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} wrong calls inside it. The other ${stopped} were right.`,
    rounds: [
      {
        protection: 'No format',
        gotIn: 71,
        headline: '71 went wrong.',
        line: 'Many said “Friday” where the shop needs a date.',
        send: 'Send 100 orders',
        ...DOTS[71],
      },
      {
        protection: 'Forced to fit',
        gotIn: 42,
        headline: '42 went wrong.',
        line: 'Each one has a date now. But some people who wanted roses still got tulips.',
        send: 'Force them into the schema',
        gate: { label: 'The schema', drawn: 'A dashed line shows the schema.' },
        ...DOTS[42],
      },
      {
        protection: 'Checked in code',
        gotIn: 14,
        headline: '14 went wrong.',
        line: 'Customers also tick the flower on a form, and your code compares each call with that.',
        send: 'Compare them with the order',
        gate: { label: 'Your check', drawn: 'A solid line shows the check in your code.' },
        ...DOTS[14],
      },
    ],
  },
  // QUIZ-1600.
  'cache-memory-and-eviction': {
    headline: 'They share a server.',
    line: 'Each agent works, waits for its next turn, and comes back for its saved prompt. Bring back 100 of them.',
    hidesLastRow: true,
    caption: 'Prompts that were gone, out of 100',
    limit: 'For this, you have to know who runs next.',
    countOf: gotIn => `${gotIn} were gone`,
    resultOf: gotIn => `${gotIn} of 100 prompts were gone.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} lost prompts inside it. The other ${stopped} were still there.`,
    rounds: [
      {
        protection: 'Room for all',
        gotIn: 0,
        headline: 'None were gone.',
        line: 'The server had room for every prompt.',
        send: 'Bring back 100 agents',
        ...DOTS[0],
      },
      {
        protection: 'Oldest one goes',
        gotIn: 71,
        headline: '71 were gone.',
        line: 'The server was full. It dropped what had gone unused the longest, and that was often the one up next.',
        send: 'Fill up the server',
        gate: { label: 'Oldest out', drawn: 'A dashed line shows the rule that the oldest one goes.' },
        ...DOTS[71],
      },
      {
        protection: 'Next one stays',
        gotIn: 22,
        headline: '22 were gone.',
        line: 'The server is just as full. But now it knows whose turn is next, and keeps that prompt.',
        send: 'Tell it who runs next',
        gate: { label: 'Next stays', drawn: 'A solid line shows the rule that the next one stays.' },
        ...DOTS[22],
      },
    ],
  },
  // QUIZ-1605.
  'routing-between-cheap-and-expensive-models': {
    headline: 'Spend less.',
    line: 'An app about the night sky gets 100 questions. Send them all to the large model, and then try something cheaper.',
    hidesLastRow: true,
    caption: 'Wrong answers, out of 100',
    limit: 'You need a good way to tell which questions to pass on.',
    countOf: gotIn => `${gotIn} wrong`,
    resultOf: gotIn => `${gotIn} of 100 answers were wrong.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} wrong answers inside it. The other ${stopped} were right.`,
    rounds: [
      {
        protection: 'Large model only, $10',
        gotIn: 14,
        headline: '14 wrong, for $10.',
        line: 'The large model answered them all, even “Is the moon round?”',
        send: 'Ask the large model',
        ...DOTS[14],
      },
      {
        protection: 'Small model only, $1',
        gotIn: 42,
        headline: '42 wrong, for $1.',
        line: 'It knows the moon. It got lost in the questions about orbits.',
        send: 'Ask the small model',
        gate: { label: 'The small model', drawn: 'A dashed line shows the small model.' },
        ...DOTS[42],
      },
      {
        protection: 'Both of them, $4',
        gotIn: 14,
        headline: '14 wrong, for $4.',
        line: 'The small model took the easy ones, and passed on the rest. It costs less, and the answers are as good.',
        send: 'Share the questions',
        gate: { label: 'Both models', drawn: 'A solid line shows both models.' },
        ...DOTS[14],
      },
    ],
  },
  // QUIZ-1614.
  'where-the-server-wait-comes-from': {
    headline: 'The evening rush.',
    line: 'At six, everybody asks a cinema app what to watch. Send it 100 people, and count who waits over 5 seconds for the first word.',
    hidesLastRow: true,
    caption: 'People who waited over 5 seconds, out of 100',
    limit: 'This helps when the wait is a line. It won\'t help a model that is slow by itself.',
    countOf: gotIn => `${gotIn} waited`,
    resultOf: gotIn => `${gotIn} of 100 people waited over 5 seconds.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} people inside it who waited too long. The other ${stopped} got a word in time.`,
    rounds: [
      {
        protection: 'The large model',
        gotIn: 80,
        headline: '80 waited.',
        line: 'Each of them asked a short question. For most of them, nothing happened for a while.',
        send: 'Send 100 people',
        ...DOTS[80],
      },
      {
        protection: 'A smaller model',
        gotIn: 71,
        headline: '71 waited.',
        line: 'It writes much faster, once it starts. But it can only start when it\'s your turn.',
        send: 'Take a smaller model',
        gate: { label: 'Smaller model', drawn: 'A dashed line shows the smaller model.' },
        ...DOTS[71],
      },
      {
        protection: 'A second server',
        gotIn: 14,
        headline: '14 waited.',
        line: 'The large model is back, and now there are two lines. Most of the wait was the line.',
        send: 'Open a second server',
        gate: { label: 'Second server', drawn: 'A solid line shows the second server.' },
        ...DOTS[14],
      },
    ],
  },
  // QUIZ-1618.
  'rate-limits-and-retries': {
    headline: 'They share one limit.',
    line: 'Your agents draw maps, and the account allows 60 calls a minute. Give out 100 maps, and count those that fail.',
    hidesLastRow: true,
    caption: 'Maps that failed, out of 100',
    limit: 'This only works if every agent goes through the same queue.',
    countOf: gotIn => `${gotIn} failed`,
    resultOf: gotIn => `${gotIn} of 100 maps failed.`,
    drawingOf: (gotIn, stopped) => `A shield with ${gotIn} failed maps inside it. The other ${stopped} were finished.`,
    rounds: [
      {
        protection: 'One agent',
        gotIn: 0,
        headline: 'None failed.',
        line: 'It was slow, and it never came near the limit.',
        send: 'Give them to one agent',
        ...DOTS[0],
      },
      {
        protection: 'Forty agents',
        gotIn: 80,
        headline: '80 failed.',
        line: 'They all started at once. Those that got refused tried again, and got in the way of the others.',
        send: 'Use forty agents',
        gate: { label: 'On their own', drawn: 'A dashed line shows agents that try again on their own.' },
        ...DOTS[80],
      },
      {
        protection: 'One queue',
        gotIn: 14,
        headline: '14 failed.',
        line: 'There are still forty agents. But one queue sends their calls, and repeats the refused ones.',
        send: 'Put them in one queue',
        gate: { label: 'One queue', drawn: 'A solid line shows the queue that they share.' },
        ...DOTS[14],
      },
    ],
  },
};
