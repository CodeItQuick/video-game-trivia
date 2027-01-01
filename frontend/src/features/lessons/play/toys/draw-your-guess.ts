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
One bar that the player did not draw. A bar below 0 hangs from the line.
*/
export type KnownBar = { kind: 'expected' | 'felt' | 'clock' | 'march' | 'june'; percent: number; label: string; caption: string };

/**
The words and the numbers of the toy in one lesson. `fromGround` is for a chart whose bars all
stand on the ground, and the others go up and down from a middle line.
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
    given: [{ kind: 'march', percent: PRIMES.march, label: `${PRIMES.march}%`, caption: 'March 2023' }],
    revealed: [{ kind: 'june', percent: PRIMES.june, label: `${PRIMES.june}%`, caption: 'June 2023' }],
    guessCaption: 'June 2023',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: primesLineFor,
    pictureFor: guess => `March 2023: ${PRIMES.march}%. Your bar for June 2023: ${guess}%.`,
    resultFor: guess => `In March 2023, GPT-4 was right about prime numbers ${PRIMES.march}% of the time. You drew ${guess}% for June 2023. It was right ${PRIMES.june}% of the time.`,
  },
};
