/**
QUIZ-1418. What the developers of the trial said and what the clock said, in percent faster.
A number below 0 is slower. Claim ai_workflow-06.
*/
export const TRIAL = { expected: 24, felt: 20, clock: -19 };

/**
The furthest that a player can draw, either way, and how far one press of a key goes.
*/
export const GUESS_LIMIT = 40;
export const GUESS_STEP = 5;

export function labelFor(percent: number): string {
  if (percent === 0) {return 'No change';}
  return percent > 0 ? `${percent}% faster` : `${-percent}% slower`;
}

export function drewFor(guess: number): string {
  return guess === 0 ? 'You drew no change' : `You drew ${labelFor(guess)}`;
}

/**
How the guess stands against the developers, who were wrong about their own work.
*/
export function lineFor(guess: number): string {
  const drew = drewFor(guess);
  if (guess > 0) {return `${drew}. The developers got it wrong too, even after they'd finished.`;}
  if (guess === 0) {return `${drew}. The developers were further off than you, even after they'd finished.`;}
  return `${drew}. That's closer than the developers got, even after they'd finished.`;
}

/**
QUIZ-1440. How often GPT-4 was right about prime numbers, in percent. Claim llm_fundamentals-28.
*/
export const PRIMES = { march: 84, june: 51 };

/**
How the guess stands against June. The line never says that the model got worse as a whole.
*/
export function primesLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 76) {return `${drew} The name hadn't changed, but the answers had.`;}
  if (guess >= 64) {return `${drew} You saw it fall, and it fell further still.`;}
  if (guess >= 42) {return `${drew} That's close, and you knew more than the name told you.`;}
  return `${drew} It fell, but not that far.`;
}

/**
QUIZ-1452. On how many coding tasks no two tries had the same test results, in percent. The study
had three sets of tasks, and these are the lowest set and the highest. Claim llm_fundamentals-10.
*/
export const NO_TWO_ALIKE = { lowest: 48, highest: 76 };

export function noTwoAlikeLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess > NO_TWO_ALIKE.highest) {return `${drew} It wasn't quite that many.`;}
  if (guess >= NO_TWO_ALIKE.lowest) {return `${drew} That's right in the range.`;}
  if (guess >= 20) {return `${drew} You had your doubts, and it was more than that.`;}
  return `${drew} One good try says less than it seems to.`;
}

/**
QUIZ-1450. How much better the prompts of 30 beginners got after each training, in percent. Claim prompting-132.
*/
export const TRAINING = { requirements: 20, tricks: 1 };

export function tricksLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= TRAINING.requirements) {return `${drew} The training sounded better than it was.`;}
  if (guess >= 10) {return `${drew} You had your doubts, and it was less than that.`;}
  if (guess >= 4) {return `${drew} That's close, and it was even less.`;}
  return `${drew} You didn't fall for it.`;
}

/**
QUIZ-1461. How often GPT-4 named a celebrity's parent, and how often it named the celebrity from the
parent, in percent. Claim llm_fundamentals-97.
*/
export const PARENTS = { parent: 79, celebrity: 33 };

export function celebrityLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 70) {return `${drew} It's the same fact, and it was much harder to reach from the other side.`;}
  if (guess >= 45) {return `${drew} You expected it to fall, and it fell further still.`;}
  if (guess >= 23) {return `${drew} That's close. Knowing one side often didn\'t give it the other.`;}
  return `${drew} It fell, but not that far.`;
}

/**
QUIZ-1464. How many of 100 AI-written files had at least one mistake with a library. Claim llm_fundamentals-82.
*/
export const FILES_WITH_A_MISTAKE = 84;

export function filesLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 96) {return `${drew} It wasn't quite that many.`;}
  if (guess >= 74) {return `${drew} That's close. Most files had something wrong.`;}
  if (guess >= 40) {return `${drew} You had your doubts, and it was more than that.`;}
  return `${drew} It was most of the files, not a few.`;
}

/**
QUIZ-1467. How many points surer 12 models were when they were right than when they were wrong: the
smallest gap of a model and the largest. Claim llm_fundamentals-24.
*/
export const SURER_WHEN_RIGHT = { smallest: 0.6, largest: 5.4 };

const pointsText = (points: number): string => `${points} ${points === 1 ? 'point' : 'points'}`;

export function gapLineFor(guess: number): string {
  const drew = `You drew ${pointsText(guess)}.`;
  if (guess >= 20) {return `${drew} It sounded almost as sure when it was wrong.`;}
  if (guess >= 6) {return `${drew} You had your doubts, and the gap was smaller still.`;}
  if (guess >= 1) {return `${drew} That's right in the range.`;}
  return `${drew} There was a gap, but only a small one.`;
}

/**
One bar that the player did not draw. A bar below 0 hangs from the line.
*/
export type KnownBar = { kind: 'expected' | 'felt' | 'clock' | 'given' | 'answer' | 'lowest' | 'highest'; percent: number; label: string; caption: string };

/**
The words and the numbers of the toy in one lesson. `fromGround` is for a chart whose bars all
stand on the ground, and the others go up and down from a middle line. The chart reaches up to the
`max` of the slider.
*/
export type Drawing = {
  fromGround: boolean;
  slider: { start: number; min: number; max: number; step: number };
  order: string;
  question: string;
  button: string;
  verdict: string;
  takeaway?: string;
  wayOn: string;
  /**
  The bars that stand there from the start, and the ones that come with the answer.
  */
  given: KnownBar[];
  revealed: KnownBar[];
  guessCaption?: string;
  labelFor: (guess: number) => string;
  drewFor: (guess: number) => string;
  lineFor: (guess: number) => string;
  /**
  What a screen reader hears about the chart, before the answer and after it.
  */
  pictureFor: (guess: number) => string;
  resultFor: (guess: number) => string;
};

/**
By the id of the lesson.
*/
export const DRAWINGS: Record<string, Drawing> = {
  'what-developers-think-they-gained': {
    fromGround: false,
    slider: { start: 0, min: -GUESS_LIMIT, max: GUESS_LIMIT, step: GUESS_STEP },
    order: 'Draw it.',
    question: 'Experienced developers did real tasks, some with AI and some without. How much faster were they with it?',
    button: 'Show me the clock',
    verdict: `${labelFor(TRIAL.clock)}.`,
    wayOn: 'So how would you check?',
    given: [],
    revealed: [
      { kind: 'expected', percent: TRIAL.expected, label: labelFor(TRIAL.expected), caption: 'They expected' },
      { kind: 'felt', percent: TRIAL.felt, label: labelFor(TRIAL.felt), caption: 'They felt, after' },
      { kind: 'clock', percent: TRIAL.clock, label: labelFor(TRIAL.clock), caption: 'The stopwatch' },
    ],
    labelFor,
    drewFor,
    lineFor,
    pictureFor: guess => `Your bar: ${labelFor(guess)}.`,
    resultFor: guess => `Developers expected to be ${labelFor(TRIAL.expected)}, and afterwards felt ${labelFor(TRIAL.felt)}. ${drewFor(guess)}. The clock said ${labelFor(TRIAL.clock)}.`,
  },
  'the-same-name-a-different-model': {
    fromGround: true,
    // It starts where March was, because that is what the belief says.
    slider: { start: PRIMES.march, min: 0, max: 100, step: 2 },
    order: 'Draw June.',
    question: 'In March 2023, GPT-4 was right about prime numbers 84% of the time. How often was it right in June, under the same name?',
    button: 'Show me June',
    verdict: `${PRIMES.june}%.`,
    takeaway: 'A provider can change the model and keep its name.',
    wayOn: 'So how would you notice?',
    given: [{ kind: 'given', percent: PRIMES.march, label: `${PRIMES.march}%`, caption: 'March 2023' }],
    revealed: [{ kind: 'answer', percent: PRIMES.june, label: `${PRIMES.june}%`, caption: 'June 2023' }],
    guessCaption: 'June 2023',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: primesLineFor,
    pictureFor: guess => `March 2023: ${PRIMES.march}%. Your bar for June 2023: ${guess}%.`,
    resultFor: guess => `In March 2023, GPT-4 was right about prime numbers ${PRIMES.march}% of the time. You drew ${guess}% for June 2023. It was right ${PRIMES.june}% of the time.`,
  },
  'one-run-is-one-draw': {
    fromGround: true,
    // It starts at 0, because the belief says that a second try does the same.
    slider: { start: 0, min: 0, max: 100, step: 2 },
    order: 'Draw it.',
    question: 'ChatGPT got the same coding task more than once, and each try was tested. On how many tasks did no two tries have the same test results?',
    button: 'Show me the tests',
    verdict: `${NO_TWO_ALIKE.lowest} to ${NO_TWO_ALIKE.highest}%.`,
    takeaway: 'The same request can get different test results the next time.',
    wayOn: 'So how do you test it?',
    given: [],
    revealed: [
      { kind: 'lowest', percent: NO_TWO_ALIKE.lowest, label: `${NO_TWO_ALIKE.lowest}%`, caption: 'Lowest set' },
      { kind: 'highest', percent: NO_TWO_ALIKE.highest, label: `${NO_TWO_ALIKE.highest}%`, caption: 'Highest set' },
    ],
    guessCaption: 'No two alike',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: noTwoAlikeLineFor,
    pictureFor: guess => `Your bar for tasks where no two tries were alike: ${guess}%.`,
    resultFor: guess => `You drew ${guess}%. On ${NO_TWO_ALIKE.lowest} to ${NO_TWO_ALIKE.highest}% of the coding tasks, depending on the set, no two tries had the same test results.`,
  },
  'what-makes-someone-good-at-prompting': {
    fromGround: true,
    // It starts as high as the other group, because the belief says that tricks are what you learn.
    slider: { start: TRAINING.requirements, min: 0, max: 40, step: 1 },
    order: 'Draw the tricks.',
    question: `Thirty beginners were split at random. Training in clear requirements made their prompts ${TRAINING.requirements}% better. How much did training in prompting tricks do?`,
    button: 'Show me the tricks',
    verdict: `${TRAINING.tricks}%.`,
    takeaway: "A trick can't tell the model what you want.",
    wayOn: 'So what do you write?',
    given: [{ kind: 'given', percent: TRAINING.requirements, label: `${TRAINING.requirements}%`, caption: 'Clear requirements' }],
    revealed: [{ kind: 'answer', percent: TRAINING.tricks, label: `${TRAINING.tricks}%`, caption: 'Tricks' }],
    guessCaption: 'Tricks',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: tricksLineFor,
    pictureFor: guess => `Clear requirements: ${TRAINING.requirements}%. Your bar for tricks: ${guess}%.`,
    resultFor: guess => `Training in clear requirements made prompts ${TRAINING.requirements}% better. You drew ${guess}% for training in prompting tricks. It made prompts ${TRAINING.tricks}% better.`,
  },
  'a-is-b-but-not-b-is-a': {
    fromGround: true,
    // It starts as high as the other way round, because that is what the belief says.
    slider: { start: PARENTS.parent, min: 0, max: 100, step: 1 },
    order: 'Turn it around.',
    question: `GPT-4 could name a celebrity's parent ${PARENTS.parent}% of the time. Now it gets the parent. How often did it name the celebrity?`,
    button: 'Ask for the celebrity',
    verdict: `${PARENTS.celebrity}%.`,
    takeaway: 'It had learned many of these facts from one side only.',
    wayOn: 'So how do you ask?',
    given: [{ kind: 'given', percent: PARENTS.parent, label: `${PARENTS.parent}%`, caption: 'Asked for the parent' }],
    revealed: [{ kind: 'answer', percent: PARENTS.celebrity, label: `${PARENTS.celebrity}%`, caption: 'Asked for the celebrity' }],
    guessCaption: 'Asked for the celebrity',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: celebrityLineFor,
    pictureFor: guess => `Asked for the parent: ${PARENTS.parent}%. Your bar for the celebrity: ${guess}%.`,
    resultFor: guess => `GPT-4 named the parent ${PARENTS.parent}% of the time. You drew ${guess}% for the celebrity. It named the celebrity ${PARENTS.celebrity}% of the time.`,
  },
  'apis-your-project-does-not-have': {
    fromGround: true,
    // It starts low, because the belief says that nearly every file is fine.
    slider: { start: 4, min: 0, max: 100, step: 2 },
    order: 'Draw it.',
    question: 'An AI wrote 100 files that use libraries. How many of them had at least one mistake with a library?',
    button: 'Show me the files',
    verdict: `${FILES_WITH_A_MISTAKE}%.`,
    takeaway: 'One wrong call is enough to spoil a file.',
    wayOn: 'So how do you catch it?',
    given: [],
    revealed: [{ kind: 'answer', percent: FILES_WITH_A_MISTAKE, label: `${FILES_WITH_A_MISTAKE}%`, caption: 'Files with a mistake' }],
    guessCaption: 'Files with a mistake',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: filesLineFor,
    pictureFor: guess => `Your bar for files with a mistake: ${guess}%.`,
    resultFor: guess => `You drew ${guess}%. Of 100 files, ${FILES_WITH_A_MISTAKE} had at least one mistake with a library.`,
  },
  // The only chart that counts points and not percent.
  'how-sure-a-model-says-it-is': {
    fromGround: true,
    // It starts high, because the belief says that the number tells right from wrong.
    slider: { start: 40, min: 0, max: 50, step: 1 },
    order: 'Draw the gap.',
    question: 'Twelve models said how sure they were of each answer. How many points surer were they when they were right?',
    button: 'Show me the gap',
    verdict: `${SURER_WHEN_RIGHT.smallest} to ${SURER_WHEN_RIGHT.largest} points.`,
    takeaway: 'The number hardly tells a right answer from a wrong one.',
    wayOn: 'So what do you check?',
    given: [],
    revealed: [
      { kind: 'lowest', percent: SURER_WHEN_RIGHT.smallest, label: pointsText(SURER_WHEN_RIGHT.smallest), caption: 'Smallest gap' },
      { kind: 'highest', percent: SURER_WHEN_RIGHT.largest, label: pointsText(SURER_WHEN_RIGHT.largest), caption: 'Largest gap' },
    ],
    guessCaption: 'Surer when right',
    labelFor: pointsText,
    drewFor: guess => `You drew ${pointsText(guess)}`,
    lineFor: gapLineFor,
    pictureFor: guess => `Your bar for how much surer they were when right: ${pointsText(guess)}.`,
    resultFor: guess => `You drew ${pointsText(guess)}. Depending on the model, the gap was ${SURER_WHEN_RIGHT.smallest} to ${SURER_WHEN_RIGHT.largest} points.`,
  },
};
