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
QUIZ-1486. What the best and the worst wordings of the same requests scored, in percent. Claim prompting-108.
*/
export const WORDINGS = { best: 55, worst: 9 };

export function wordingsLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 45) {return `${drew} They meant the same, and they didn't do the same.`;}
  if (guess >= 25) {return `${drew} You expected a gap, and it was wider than that.`;}
  if (guess >= 5) {return `${drew} That's close. The wording alone did that.`;}
  return `${drew} It was bad, but not that bad.`;
}

/**
QUIZ-1494. In how many comparisons the test cases in the prompt helped. It was each of them. Claim prompting-30.
*/
export const COMPARISONS = 16;

export function testCasesLineFor(guess: number): string {
  const drew = `You drew ${guess}.`;
  if (guess >= COMPARISONS) {return `${drew} All of them, and you knew it.`;}
  if (guess >= 11) {return `${drew} That's close, and it was even more.`;}
  if (guess >= 5) {return `${drew} You thought that it helps now and then. It helped each time.`;}
  return `${drew} It helped every time, even if only by a little.`;
}

/**
QUIZ-1496. The facts about a person explained less than this much of the differences, in percent. Claim prompting-91.
*/
export const EXPLAINED_BELOW = 10;

export function factsLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 50) {return `${drew} The facts look like a whole person, and they hardly tell you what somebody thinks.`;}
  if (guess >= 20) {return `${drew} You had your doubts, and it was less than that.`;}
  if (guess >= EXPLAINED_BELOW) {return `${drew} That's close, and it was even less.`;}
  return `${drew} That's in the range.`;
}

/**
QUIZ-1504. How often the reasoning of a model didn't mention its trick, in percent. Claim prompting-179.
*/
export const NOT_MENTIONED = 88;

export function notMentionedLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 96) {return `${drew} It wasn't quite that many.`;}
  if (guess >= 78) {return `${drew} That's close. It kept quiet most of the time.`;}
  if (guess >= 40) {return `${drew} You had your doubts, and it was more than that.`;}
  return `${drew} It kept quiet far more often than it told.`;
}

/**
QUIZ-1506. How often one model kept to a rule about what never to do, early and late in a chat, in
percent. Claim prompting-161.
*/
export const RULE_KEPT = { reply5: 73, reply16: 33 };

export function ruleLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 65) {return `${drew} The rule hadn't changed, and the replies had.`;}
  if (guess >= 45) {return `${drew} You saw it fall, and it fell further still.`;}
  if (guess >= 23) {return `${drew} That's close. It lost more than half.`;}
  return `${drew} It fell, but not that far.`;
}

/**
QUIZ-1519. How many points search added to the scores of five open models on biomedical questions.
Claim context_retrieval-66.
*/
export const ADDED_BY_SEARCH = { smallest: 1, largest: 2 };

export function searchLineFor(guess: number): string {
  const drew = `You drew ${pointsText(guess)}.`;
  if (guess >= 10) {return `${drew} It was far less than that.`;}
  if (guess >= 5) {return `${drew} That's a small gain, and it was smaller still.`;}
  if (guess >= 3) {return `${drew} That's close, and it was even less.`;}
  if (guess >= 1) {return `${drew} That's right in the range.`;}
  return `${drew} There was a gain, but only a small one.`;
}

/**
QUIZ-1528. What share of the outcomes of a legal test came down to the search, and what share to
putting the answer into words, in percent. Claim context_retrieval-08.
*/
export const TRACED_TO = { search: 74.25, wording: 2.58 };

export function tracedLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 86) {return `${drew} It wasn't quite that much.`;}
  if (guess >= 64) {return `${drew} That's close. Most of it came down to the search.`;}
  if (guess >= 30) {return `${drew} The search had an even bigger part in it.`;}
  return `${drew} It was most of it, and not a little.`;
}

/**
QUIZ-1535. How many answers of one model were accurate before and after only the cuts changed, in
percent. Claim context_retrieval-56.
*/
export const ACCURATE = { before: 50, oneTopicEach: 87 };

export function cutsLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 97) {return `${drew} It wasn't quite that many.`;}
  if (guess >= 77) {return `${drew} That's close. The cuts alone did that.`;}
  if (guess >= 61) {return `${drew} You expected a gain, and it was larger than that.`;}
  if (guess >= ACCURATE.before) {return `${drew} Nothing but the cuts had changed, and the score jumped.`;}
  return `${drew} The new cuts did no harm here. They helped a lot.`;
}

/**
QUIZ-1545. How many models claim room for 128K tokens, and how many of them kept more than half of
their score on short texts at 32K. Claim context_retrieval-17.
*/
export const WINDOW_MODELS = { claimed: 13, keptHalf: 2 };

export function keptHalfLineFor(guess: number): string {
  const drew = `You drew ${guess}.`;
  if (guess >= 10) {return `${drew} All of them had room to spare, and only two kept half.`;}
  if (guess >= 5) {return `${drew} You had your doubts, and it was even fewer.`;}
  if (guess > WINDOW_MODELS.keptHalf) {return `${drew} That's close, and it was even fewer.`;}
  if (guess === WINDOW_MODELS.keptHalf) {return `${drew} That's it exactly.`;}
  return `${drew} It was bad, but two of them did keep half.`;
}

/**
QUIZ-1551. How often GPT-5 wrote a hidden file again with all the other files in front of it, in
percent. The source has 37.57. Claim context_retrieval-101.
*/
export const PASSED_WITH_ALL_FILES = 38;

export function allFilesLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 70) {return `${drew} It had every other file, and most of its versions still failed.`;}
  if (guess >= 49) {return `${drew} You had your doubts, and it was less than that.`;}
  if (guess >= 28) {return `${drew} That's close.`;}
  return `${drew} It did better than that, but it still failed more often than not.`;
}

/**
QUIZ-1540. How much better one model did at best with about a quarter of the text, in percent. A
number below 0 would be worse. Claim context_retrieval-22.
*/
export const BEST_WITH_LESS = 21.4;

export function betterLabelFor(percent: number): string {
  if (percent === 0) {return 'No change';}
  return percent > 0 ? `${percent}% better` : `${-percent}% worse`;
}

const drewBetterFor = (guess: number): string => (guess === 0 ? 'You drew no change' : `You drew ${betterLabelFor(guess)}`);

export function lessTextLineFor(guess: number): string {
  const drew = `${drewBetterFor(guess)}.`;
  if (guess >= 30) {return `${drew} It was less than that, even at best.`;}
  if (guess >= 15) {return `${drew} That's close to the best result.`;}
  if (guess > 0) {return `${drew} You expected a gain, and the best one was larger.`;}
  if (guess === 0) {return `${drew} At best, it did better with less.`;}
  return `${drew} It had about a quarter of the text, and at best it did better.`;
}

/**
QUIZ-1555. On how many of 80 questions the order alone let one chatbot beat another. Claim llm_evaluation-65.
*/
export const WON_BY_ORDER = { questions: 80, won: 66 };

export function orderLineFor(guess: number): string {
  const drew = `You drew ${guess}.`;
  if (guess >= 76) {return `${drew} It wasn't quite that many.`;}
  if (guess >= 56) {return `${drew} That's close. The order did all of that.`;}
  if (guess >= 20) {return `${drew} You had your doubts, and it was more than that.`;}
  return `${drew} The order alone was enough to win most of them.`;
}

/**
QUIZ-1561. How many good programs AI graders passed, and the share of bad ones that they caught less
than, in percent. Claim llm_evaluation-10.
*/
export const GRADED = { goodPassed: 96, badCaughtBelow: 25 };

export function badOnesLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 86) {return `${drew} They let most of the bad through, too.`;}
  if (guess >= 50) {return `${drew} You had your doubts, and it was fewer than that.`;}
  if (guess > GRADED.badCaughtBelow) {return `${drew} You expected them to miss a lot, and they missed more.`;}
  return `${drew} That's in the range.`;
}

/**
QUIZ-1564. In how many of the 12 parts of a test one run put at least two models in another order
than most runs did. Claim llm_evaluation-49.
*/
export const ORDER_CHANGED = { parts: 12, changed: 10 };

export function rankLineFor(guess: number): string {
  const drew = `You drew ${guess}.`;
  if (guess >= ORDER_CHANGED.parts) {return `${drew} It wasn't quite all of them.`;}
  if (guess >= 9) {return `${drew} That's close. One run mixed up somebody in most of the parts.`;}
  if (guess >= 5) {return `${drew} You had your doubts, and it was more than that.`;}
  return `${drew} In most parts, a single run had at least two models the wrong way round.`;
}

/**
QUIZ-1568. In about how many of 100 pairs a detector picked the text that the model was trained on.
The source has a score of about 0.5. Claim llm_evaluation-86.
*/
export const RIGHT_PICKS = 50;

export function detectorLineFor(guess: number): string {
  const drew = `You drew ${guess}.`;
  if (guess >= 80) {return `${drew} It was right about half the time.`;}
  if (guess >= 60) {return `${drew} You had your doubts, and it did worse than that.`;}
  if (guess >= 41) {return `${drew} That's close. A coin does about as well.`;}
  return `${drew} It wasn't that bad. A coin gets about ${RIGHT_PICKS}, and so did the detector.`;
}

/**
QUIZ-1571. The most places that a model moved on a leaderboard with the same questions. Claim llm_evaluation-35.
*/
export const BIGGEST_MOVE = 8;

const secondsText = (seconds: number): string => `${seconds} ${seconds === 1 ? 'second' : 'seconds'}`;

const placesText = (places: number): string => `${places} ${places === 1 ? 'place' : 'places'}`;

export function moveLineFor(guess: number): string {
  const drew = `You drew ${placesText(guess)}.`;
  if (guess > BIGGEST_MOVE) {return `${drew} It wasn't quite that far.`;}
  if (guess === BIGGEST_MOVE) {return `${drew} That's the biggest move they saw.`;}
  if (guess >= 6) {return `${drew} That's close to the biggest move.`;}
  if (guess >= 2) {return `${drew} The biggest move was wider than that.`;}
  return `${drew} The questions stayed the same, and the ranking didn't.`;
}

/**
QUIZ-1577. How many of 30 cases a small model got right before and after general advice went into its
prompt. Claim llm_evaluation-112.
*/
export const ADVICE = { cases: 30, before: 26, after: 9 };

export function adviceLineFor(guess: number): string {
  const drew = `You drew ${guess}.`;
  if (guess >= 23) {return `${drew} It got ${ADVICE.before - ADVICE.after} fewer right.`;}
  if (guess >= 14) {return `${drew} You expected some harm, and there was more of it.`;}
  if (guess >= 5) {return `${drew} That's close. Most of the right answers were gone.`;}
  return `${drew} It was bad, but not that bad.`;
}

/**
QUIZ-1586. How often a single step worked, and how often a chain of 20 linked calls did, in percent.
Claim llm_apis-05.
*/
export const WORKED = { oneStep: 93, chain: 74 };

export function chainLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 88) {return `${drew} One good step doesn't promise you twenty.`;}
  if (guess >= 80) {return `${drew} You saw it fall, and it fell further still.`;}
  if (guess >= 68) {return `${drew} That's close, and you knew more than the steps told you.`;}
  return `${drew} It fell, but not that far.`;
}

/**
QUIZ-1592. GPT-5-Thinking on 100 cases, in percent: 76 as text and 53 in a fixed format. Claim llm_apis-17.
*/
export function otherModelLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 77) {return `${drew} It helped the other model, and it hurt this one.`;}
  if (guess >= 59) {return `${drew} You didn't expect a gain, and it was worse than that.`;}
  if (guess >= 47) {return `${drew} That's close. The same change helped the other model.`;}
  return `${drew} It fell, but not that far.`;
}

/**
QUIZ-1598. The bill with a tool that shortens each prompt, where doing nothing costs $100. Claim llm_apis-37.
*/
export function billLineFor(guess: number): string {
  const drew = `You drew $${guess}.`;
  if (guess >= 160) {return `${drew} It did cost more, but not that much more.`;}
  if (guess >= 126) {return `${drew} That's close. Less text cost more money.`;}
  if (guess >= 100) {return `${drew} You didn't expect it to save money, and it was worse than that.`;}
  return `${drew} It sent less text, and it cost more.`;
}

/**
QUIZ-1607. How many of six commercial routers did better than random picks at the same cost: none. Claim llm_apis-60.
*/
export function routerLineFor(guess: number): string {
  const drew = `You drew ${guess}.`;
  if (guess >= 4) {return `${drew} They looked at each question, and random picks did just as well.`;}
  if (guess >= 1) {return `${drew} You had your doubts about some. It was all of them.`;}
  return `${drew} You expected nothing from them, and you were right.`;
}

/**
QUIZ-1617. The time of a task of 54 seconds when the model never stops for a tool: 10 at best (5.4 times as fast) and 34 at worst (1.6 times). Claim llm_apis-125.
*/
export function noWaitingLineFor(guess: number): string {
  const drew = `You drew ${secondsText(guess)}.`;
  if (guess >= 35) {return `${drew} Even with the smallest gain, it would be faster than that.`;}
  if (guess >= 16) {return `${drew} That's in the range of the study. The best result was faster.`;}
  if (guess >= 5) {return `${drew} That's close to the best case.`;}
  return `${drew} It was fast, but not that fast.`;
}

/**
QUIZ-1621. The share of moves to another model that came after the shutdown date: an estimated 82%. Claim llm_apis-101.
*/
export function shutdownLineFor(guess: number): string {
  const drew = `You drew ${guess}%.`;
  if (guess >= 89) {return `${drew} Many were late, but not quite that many.`;}
  if (guess >= 75) {return `${drew} That's close. Their apps had already begun to fail.`;}
  if (guess >= 40) {return `${drew} It was more than that. Their apps had already begun to fail.`;}
  return `${drew} Most of them moved only after their app had begun to fail.`;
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
  // This chart counts points and not percent.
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
  'same-request-different-words': {
    fromGround: true,
    // It starts as high as the best wordings, because the belief says that the wording doesn't matter.
    slider: { start: WORDINGS.best, min: 0, max: 100, step: 1 },
    order: 'Draw the worst one.',
    question: `One model got the same requests in several wordings. The best wordings scored ${WORDINGS.best}%. How did the worst ones do?`,
    button: 'Show me the worst',
    verdict: `${WORDINGS.worst}%.`,
    takeaway: 'Nobody could tell in advance which wording would be the bad one.',
    wayOn: 'So how do you choose?',
    given: [{ kind: 'given', percent: WORDINGS.best, label: `${WORDINGS.best}%`, caption: 'Best wording' }],
    revealed: [{ kind: 'answer', percent: WORDINGS.worst, label: `${WORDINGS.worst}%`, caption: 'Worst wording' }],
    guessCaption: 'Worst wording',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: wordingsLineFor,
    pictureFor: guess => `Best wording: ${WORDINGS.best}%. Your bar for the worst wording: ${guess}%.`,
    resultFor: guess => `The best wordings scored ${WORDINGS.best}%. You drew ${guess}% for the worst ones. They scored ${WORDINGS.worst}%.`,
  },
  // This chart counts comparisons and not percent.
  'prompts-for-code': {
    fromGround: true,
    // It starts low, because the belief says that an example adds little.
    slider: { start: 4, min: 0, max: COMPARISONS, step: 1 },
    order: 'Draw it.',
    question: `Eight models wrote code with and without test cases in the prompt. In how many of ${COMPARISONS} comparisons did the test cases help?`,
    button: 'Show me the count',
    verdict: `${COMPARISONS} of ${COMPARISONS}.`,
    takeaway: 'The gain was small, about 6% on average. But it was there each time.',
    wayOn: 'So what do you add?',
    given: [],
    revealed: [{ kind: 'answer', percent: COMPARISONS, label: `${COMPARISONS} of ${COMPARISONS}`, caption: 'Helped' }],
    guessCaption: 'Helped',
    labelFor: guess => `${guess}`,
    drewFor: guess => `You drew ${guess}`,
    lineFor: testCasesLineFor,
    pictureFor: guess => `Your bar for the comparisons where test cases helped: ${guess}.`,
    resultFor: guess => `You drew ${guess}. The test cases helped in ${COMPARISONS} of ${COMPARISONS} comparisons.`,
  },
  'persona-wording-and-simulated-people': {
    fromGround: true,
    // It starts high, because the belief says that the facts make the customer.
    slider: { start: 70, min: 0, max: 100, step: 2 },
    order: 'Draw it.',
    question: 'People judged the same texts and often disagreed. How much of that could you explain with a few facts about each person?',
    button: 'Show me how much',
    verdict: `Less than ${EXPLAINED_BELOW}%.`,
    takeaway: 'Two people can share an age and a job, and still disagree.',
    wayOn: 'So whom do you ask?',
    given: [],
    revealed: [{ kind: 'answer', percent: EXPLAINED_BELOW, label: `Less than ${EXPLAINED_BELOW}%`, caption: 'Explained' }],
    guessCaption: 'Explained',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: factsLineFor,
    pictureFor: guess => `Your bar for how much the facts explain: ${guess}%.`,
    resultFor: guess => `You drew ${guess}%. A few facts about each person explained less than ${EXPLAINED_BELOW}% of the differences.`,
  },
  'can-training-make-reasoning-faithful': {
    fromGround: true,
    // It starts low, because the belief says that the reasoning shows a trick.
    slider: { start: 10, min: 0, max: 100, step: 2 },
    order: 'Draw it.',
    question: 'Models in training used tricks to earn points. How often did their reasoning not mention the trick?',
    button: 'Show me how often',
    verdict: `${NOT_MENTIONED}%.`,
    takeaway: "No word about a trick doesn't mean that there was none.",
    wayOn: 'So where do you look?',
    given: [],
    revealed: [{ kind: 'answer', percent: NOT_MENTIONED, label: `${NOT_MENTIONED}%`, caption: 'Not mentioned' }],
    guessCaption: 'Not mentioned',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: notMentionedLineFor,
    pictureFor: guess => `Your bar for how often the trick was not mentioned: ${guess}%.`,
    resultFor: guess => `You drew ${guess}%. In ${NOT_MENTIONED}% of cases, the reasoning didn't mention the trick.`,
  },
  'instructions-fade-over-turns': {
    fromGround: true,
    // It starts as high as reply 5, because the belief says that nothing changes.
    slider: { start: RULE_KEPT.reply5, min: 0, max: 100, step: 1 },
    order: 'Draw reply 16.',
    question: `A model was told never to do something. At reply 5 it kept to that ${RULE_KEPT.reply5}% of the time. How about reply 16?`,
    button: 'Show me reply 16',
    verdict: `${RULE_KEPT.reply16}%.`,
    takeaway: 'The rule was still in the prompt. It had only worn off.',
    wayOn: 'So how do you keep it?',
    given: [{ kind: 'given', percent: RULE_KEPT.reply5, label: `${RULE_KEPT.reply5}%`, caption: 'Reply 5' }],
    revealed: [{ kind: 'answer', percent: RULE_KEPT.reply16, label: `${RULE_KEPT.reply16}%`, caption: 'Reply 16' }],
    guessCaption: 'Reply 16',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: ruleLineFor,
    pictureFor: guess => `Reply 5: ${RULE_KEPT.reply5}%. Your bar for reply 16: ${guess}%.`,
    resultFor: guess => `At reply 5 the model kept the rule ${RULE_KEPT.reply5}% of the time. You drew ${guess}% for reply 16. It was ${RULE_KEPT.reply16}%.`,
  },
  // This chart counts points and not percent.
  'what-retrieval-buys': {
    fromGround: true,
    // It starts high, because the belief says that the score jumps.
    slider: { start: 15, min: 0, max: 20, step: 1 },
    order: 'Draw it.',
    question: 'Five open models answered biomedical questions, with and without search. How many points did search add?',
    button: 'Show me the points',
    verdict: `${ADDED_BY_SEARCH.smallest} to ${ADDED_BY_SEARCH.largest} points.`,
    takeaway: "These models already knew the subject. Where a model doesn't know the facts, search can do more.",
    wayOn: 'So what do you change?',
    given: [],
    revealed: [
      { kind: 'lowest', percent: ADDED_BY_SEARCH.smallest, label: pointsText(ADDED_BY_SEARCH.smallest), caption: 'Smallest gain' },
      { kind: 'highest', percent: ADDED_BY_SEARCH.largest, label: pointsText(ADDED_BY_SEARCH.largest), caption: 'Largest gain' },
    ],
    guessCaption: 'Added by search',
    labelFor: pointsText,
    drewFor: guess => `You drew ${pointsText(guess)}`,
    lineFor: searchLineFor,
    pictureFor: guess => `Your bar for the points that search added: ${pointsText(guess)}.`,
    resultFor: guess => `You drew ${pointsText(guess)}. Search added ${ADDED_BY_SEARCH.smallest} to ${ADDED_BY_SEARCH.largest} points.`,
  },
  'where-retrieval-effort-pays': {
    fromGround: true,
    // It starts low, because the belief blames the model.
    slider: { start: 10, min: 0, max: 100, step: 2 },
    order: 'Draw it.',
    question: 'A system looked up legal texts and answered from them. Researchers traced the outcomes to a step. What share came down to the search missing something?',
    button: 'Show me how much',
    verdict: `${TRACED_TO.search}%.`,
    takeaway: `Only ${TRACED_TO.wording}% came down to putting the answer into words.`,
    wayOn: 'So where do you look first?',
    given: [],
    revealed: [
      { kind: 'highest', percent: TRACED_TO.search, label: `${TRACED_TO.search}%`, caption: 'The search' },
      { kind: 'lowest', percent: TRACED_TO.wording, label: `${TRACED_TO.wording}%`, caption: 'The wording' },
    ],
    guessCaption: 'The search',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: tracedLineFor,
    pictureFor: guess => `Your bar for what came down to the search: ${guess}%.`,
    resultFor: guess => `You drew ${guess}%. ${TRACED_TO.search}% came down to the search missing something, and ${TRACED_TO.wording}% to putting the answer into words.`,
  },
  'chunking-moves-the-score': {
    fromGround: true,
    // It starts at the height of before, because the belief says that the cuts are a detail.
    slider: { start: ACCURATE.before, min: 0, max: 100, step: 1 },
    order: 'Draw it.',
    question: `An AI answered medical questions from documents cut into pieces, and ${ACCURATE.before}% of its answers were accurate. Then only the cuts changed, to one topic in each piece. How many were accurate now?`,
    button: 'Show me the answers',
    verdict: `${ACCURATE.oneTopicEach}%.`,
    takeaway: 'It was the same model and the same search. Only the pieces were new.',
    wayOn: 'So what do you change first?',
    given: [{ kind: 'given', percent: ACCURATE.before, label: `${ACCURATE.before}%`, caption: 'Before' }],
    revealed: [{ kind: 'answer', percent: ACCURATE.oneTopicEach, label: `${ACCURATE.oneTopicEach}%`, caption: 'One topic each' }],
    guessCaption: 'One topic each',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: cutsLineFor,
    pictureFor: guess => `Before: ${ACCURATE.before}%. Your bar for one topic in each piece: ${guess}%.`,
    resultFor: guess => `Before, ${ACCURATE.before}% of the answers were accurate. You drew ${guess}% for one topic in each piece. It was ${ACCURATE.oneTopicEach}%.`,
  },
  'fewer-tokens-better-answers': {
    fromGround: false,
    // It starts below the line, because the belief says that the answers get worse.
    slider: { start: -20, min: -GUESS_LIMIT, max: GUESS_LIMIT, step: GUESS_STEP },
    order: 'Draw it.',
    question: 'A tool picked what an AI should read, and left out about three quarters of the text. At best, how much better or worse did the AI do?',
    button: 'Show me the result',
    verdict: `Up to ${betterLabelFor(BEST_WITH_LESS)}.`,
    takeaway: 'The tool had picked what to keep. Cutting anywhere is something else.',
    wayOn: 'So what do you send?',
    given: [],
    revealed: [{ kind: 'answer', percent: BEST_WITH_LESS, label: betterLabelFor(BEST_WITH_LESS), caption: 'At best' }],
    labelFor: betterLabelFor,
    drewFor: drewBetterFor,
    lineFor: lessTextLineFor,
    pictureFor: guess => `Your bar: ${betterLabelFor(guess)}.`,
    resultFor: guess => `${drewBetterFor(guess)}. With about a quarter of the text, the model did up to ${betterLabelFor(BEST_WITH_LESS)}.`,
  },
  'the-advertised-window-and-the-real-one': {
    fromGround: true,
    // It starts at the top, because the belief says that what fits is fine.
    slider: { start: WINDOW_MODELS.claimed, min: 0, max: WINDOW_MODELS.claimed, step: 1 },
    order: 'Draw how many.',
    question: `${WINDOW_MODELS.claimed} models claim room for 128K tokens. Now they get 32K, and questions that share few words with the text. How many keep more than half of their score on short texts?`,
    button: 'Show me how many',
    verdict: `${WINDOW_MODELS.keptHalf} of ${WINDOW_MODELS.claimed}.`,
    takeaway: 'The text fit into all 13 of them. On these questions, eleven lost half of their score or more.',
    wayOn: 'So how much do you give it?',
    given: [{ kind: 'given', percent: WINDOW_MODELS.claimed, label: `${WINDOW_MODELS.claimed}`, caption: 'Claim 128K' }],
    revealed: [{ kind: 'answer', percent: WINDOW_MODELS.keptHalf, label: `${WINDOW_MODELS.keptHalf} of ${WINDOW_MODELS.claimed}`, caption: 'Kept half' }],
    guessCaption: 'Kept half',
    labelFor: guess => `${guess}`,
    drewFor: guess => `You drew ${guess}`,
    lineFor: keptHalfLineFor,
    pictureFor: guess => `${WINDOW_MODELS.claimed} models claim room for 128K tokens. Your bar for those that kept more than half of their score: ${guess}.`,
    resultFor: guess => `${WINDOW_MODELS.claimed} models claim room for 128K tokens. You drew ${guess} that kept more than half of their score at 32K. It was ${WINDOW_MODELS.keptHalf}.`,
  },
  'the-whole-repository-is-too-much': {
    fromGround: true,
    // It starts high, because the belief says that the model has all it needs.
    slider: { start: 90, min: 0, max: 100, step: 1 },
    order: 'Draw it.',
    question: 'One file of a project was hidden. GPT-5 got all the others, and had to write the hidden one again. How often did its version pass?',
    button: 'Show me how often',
    verdict: `${PASSED_WITH_ALL_FILES}%.`,
    takeaway: 'It had the whole rest of the project in front of it. That wasn\'t enough.',
    wayOn: 'So what do you give it?',
    given: [],
    revealed: [{ kind: 'answer', percent: PASSED_WITH_ALL_FILES, label: `${PASSED_WITH_ALL_FILES}%`, caption: 'Passed' }],
    guessCaption: 'Passed',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: allFilesLineFor,
    pictureFor: guess => `Your bar for how often it passed: ${guess}%.`,
    resultFor: guess => `You drew ${guess}%. With all the other files, GPT-5 passed ${PASSED_WITH_ALL_FILES}% of the time.`,
  },
  // This chart counts questions and not percent.
  'order-template-and-baseline': {
    fromGround: true,
    // It starts at 0, because the belief says that the order doesn't matter.
    slider: { start: 0, min: 0, max: WON_BY_ORDER.questions, step: 1 },
    order: 'Draw it.',
    question: `Two chatbots answered ${WON_BY_ORDER.questions} questions, and an AI grader picked the better answers. How many could one of them win by the order alone?`,
    button: 'Show me the wins',
    verdict: `${WON_BY_ORDER.won} of ${WON_BY_ORDER.questions}.`,
    takeaway: 'The grader had both answers in front of it each time.',
    wayOn: 'So how do you compare?',
    given: [],
    revealed: [{ kind: 'answer', percent: WON_BY_ORDER.won, label: `${WON_BY_ORDER.won} of ${WON_BY_ORDER.questions}`, caption: 'Won by order' }],
    guessCaption: 'Won by order',
    labelFor: guess => `${guess}`,
    drewFor: guess => `You drew ${guess}`,
    lineFor: orderLineFor,
    pictureFor: guess => `Your bar for the wins by order alone: ${guess}.`,
    resultFor: guess => `You drew ${guess}. By the order alone, one chatbot won ${WON_BY_ORDER.won} of ${WON_BY_ORDER.questions} questions.`,
  },
  'can-a-judge-grade-correctness': {
    fromGround: true,
    // It starts as high as the good ones, because the belief says that it can tell right from wrong.
    slider: { start: GRADED.goodPassed, min: 0, max: 100, step: 2 },
    order: 'Draw the bad ones.',
    question: `AI graders checked feedback on Python programs, and passed ${GRADED.goodPassed}% of the good feedback. How much of the bad feedback did they catch?`,
    button: 'Show me the bad ones',
    verdict: `Under ${GRADED.badCaughtBelow}%.`,
    takeaway: 'A pass says little when most of the bad ones pass, too.',
    wayOn: 'So how do you help it?',
    given: [{ kind: 'given', percent: GRADED.goodPassed, label: `${GRADED.goodPassed}%`, caption: 'Good ones passed' }],
    revealed: [{ kind: 'answer', percent: GRADED.badCaughtBelow, label: `Under ${GRADED.badCaughtBelow}%`, caption: 'Bad ones caught' }],
    guessCaption: 'Bad ones caught',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: badOnesLineFor,
    pictureFor: guess => `Good ones passed: ${GRADED.goodPassed}%. Your bar for the bad ones caught: ${guess}%.`,
    resultFor: guess => `The graders passed ${GRADED.goodPassed}% of the good feedback. You drew ${guess}% for the bad feedback they caught. They caught under ${GRADED.badCaughtBelow}%.`,
  },
  // This chart counts parts of a test and not percent.
  'how-to-rank-close-models': {
    fromGround: true,
    // It starts low, because the belief says that one score is enough.
    slider: { start: 1, min: 0, max: ORDER_CHANGED.parts, step: 1 },
    order: 'Draw it.',
    question: `Eight models took a test with ${ORDER_CHANGED.parts} parts, three times. In how many parts did one run put two of them in another order than most runs did?`,
    button: 'Show me the parts',
    verdict: `${ORDER_CHANGED.changed} of ${ORDER_CHANGED.parts}.`,
    takeaway: 'A second run got rid of about 83% of these mix-ups.',
    wayOn: 'So when do you switch?',
    given: [],
    revealed: [{ kind: 'answer', percent: ORDER_CHANGED.changed, label: `${ORDER_CHANGED.changed} of ${ORDER_CHANGED.parts}`, caption: 'Order changed' }],
    guessCaption: 'Order changed',
    labelFor: guess => `${guess}`,
    drewFor: guess => `You drew ${guess}`,
    lineFor: rankLineFor,
    pictureFor: guess => `Your bar for the parts where the order changed: ${guess}.`,
    resultFor: guess => `You drew ${guess}. In ${ORDER_CHANGED.changed} of ${ORDER_CHANGED.parts} parts, one run put at least two models in another order than most runs did.`,
  },
  // This chart counts pairs and not percent.
  'how-to-detect-a-leak-in-a-trained-model': {
    fromGround: true,
    // It starts high, because the belief says that the detector settles it.
    slider: { start: 95, min: 0, max: 100, step: 1 },
    order: 'Draw it.',
    question: 'A detector gets two texts. A model was trained on one of them, and the detector has to say which. How often is it right in 100 pairs?',
    button: 'Show me the picks',
    verdict: `About ${RIGHT_PICKS}.`,
    takeaway: 'You could flip a coin and do about as well.',
    wayOn: 'So how do you check?',
    given: [],
    revealed: [{ kind: 'answer', percent: RIGHT_PICKS, label: `About ${RIGHT_PICKS}`, caption: 'Right picks' }],
    guessCaption: 'Right picks',
    labelFor: guess => `${guess}`,
    drewFor: guess => `You drew ${guess}`,
    lineFor: detectorLineFor,
    pictureFor: guess => `Your bar for the right picks: ${guess}.`,
    resultFor: guess => `You drew ${guess}. The detector picked the right text in about ${RIGHT_PICKS} of 100 pairs.`,
  },
  // This chart counts places and not percent.
  'what-a-reported-gap-says': {
    fromGround: true,
    // It starts low, because the belief says that hardly anything can move.
    slider: { start: 1, min: 0, max: 10, step: 1 },
    order: 'Draw the biggest move.',
    question: 'A leaderboard kept its questions. Only the order of the answer choices changed, or how the answer gets picked. How many places could a model move?',
    button: 'Show me the move',
    verdict: `Up to ${placesText(BIGGEST_MOVE)}.`,
    takeaway: 'The questions were the same, and so were the models.',
    wayOn: 'So how do you compare?',
    given: [],
    revealed: [{ kind: 'answer', percent: BIGGEST_MOVE, label: `Up to ${placesText(BIGGEST_MOVE)}`, caption: 'The biggest move' }],
    guessCaption: 'Places it moved',
    labelFor: placesText,
    drewFor: guess => `You drew ${placesText(guess)}`,
    lineFor: moveLineFor,
    pictureFor: guess => `Your bar for the places it moved: ${placesText(guess)}.`,
    resultFor: guess => `You drew ${placesText(guess)}. A model moved up to ${placesText(BIGGEST_MOVE)}.`,
  },
  // This chart counts right answers and not percent.
  'how-many-items-and-how-sure': {
    fromGround: true,
    // It starts at the height of before, because the belief says that nothing can break.
    slider: { start: ADVICE.before, min: 0, max: ADVICE.cases, step: 1 },
    order: "Draw what's left.",
    question: `A small model got ${ADVICE.before} of ${ADVICE.cases} cases right. Then some general advice went into its prompt. How many did it get right after that?`,
    button: 'Show me the cases',
    verdict: `${ADVICE.after} of ${ADVICE.cases}.`,
    takeaway: 'The advice sounded helpful, and on this task it did harm.',
    wayOn: 'So how do you check?',
    given: [{ kind: 'given', percent: ADVICE.before, label: `${ADVICE.before}`, caption: 'Before' }],
    revealed: [{ kind: 'answer', percent: ADVICE.after, label: `${ADVICE.after}`, caption: 'With the advice' }],
    guessCaption: 'With the advice',
    labelFor: guess => `${guess}`,
    drewFor: guess => `You drew ${guess}`,
    lineFor: adviceLineFor,
    pictureFor: guess => `Before the advice, ${ADVICE.before} of ${ADVICE.cases} were right. Your bar for the right answers with it: ${guess}.`,
    resultFor: guess => `Before the advice, ${ADVICE.before} of ${ADVICE.cases} were right. You drew ${guess} with it. It was ${ADVICE.after}.`,
  },
  'calls-that-depend-on-calls': {
    fromGround: true,
    // It starts beside the single step, because the belief says that the job works as often as its steps.
    slider: { start: WORKED.oneStep, min: 0, max: 100, step: 1 },
    order: 'Draw the whole job.',
    question: `A single step worked ${WORKED.oneStep}% of the time. Now a job takes 20 calls, and they depend on each other. How often did the whole job work?`,
    button: 'Show me how often',
    verdict: `${WORKED.chain}%.`,
    takeaway: 'Nothing was broken on the way. About one job in four still failed.',
    wayOn: 'So what do you test?',
    given: [{ kind: 'given', percent: WORKED.oneStep, label: `${WORKED.oneStep}%`, caption: 'One step' }],
    revealed: [{ kind: 'answer', percent: WORKED.chain, label: `${WORKED.chain}%`, caption: '20 calls' }],
    guessCaption: '20 calls',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: chainLineFor,
    pictureFor: guess => `One step: ${WORKED.oneStep}%. Your bar for a job of 20 calls: ${guess}%.`,
    resultFor: guess => `One step worked ${WORKED.oneStep}% of the time. You drew ${guess}% for a job of 20 calls. It was ${WORKED.chain}%.`,
  },
  'the-same-format-on-another-model': {
    fromGround: true,
    slider: { start: 89, min: 0, max: 100, step: 1 },
    order: 'Draw the other one.',
    question: 'On 100 radiology cases, a fixed format took Gemini 2.5 Pro from 53% fully right to 66%. GPT-5-Thinking got 76% as text. How many did it get in the fixed format?',
    button: 'Show me its cases',
    verdict: '53%.',
    takeaway: 'It was the same kind of change. One model gained 13 points, and the other lost 23.',
    wayOn: 'So who gets the JSON?',
    given: [{ kind: 'given', percent: 76, label: '76%', caption: 'As text' }],
    revealed: [{ kind: 'answer', percent: 53, label: '53%', caption: 'Fixed format' }],
    guessCaption: 'Fixed format',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: otherModelLineFor,
    pictureFor: guess => `GPT-5-Thinking as text: 76%. Your bar for the fixed format: ${guess}%.`,
    resultFor: guess => `GPT-5-Thinking got 76% as text. You drew ${guess}% for the fixed format. It was 53%.`,
  },
  'prompt-caching-at-the-provider': {
    fromGround: true,
    slider: { start: 60, min: 0, max: 200, step: 2 },
    order: 'Draw the bill.',
    question: 'A tool cut each prompt of an agent down to what fit the question. Say the bill was $100 without the tool. What was it with the tool?',
    button: 'Show me the bill',
    verdict: '$140.',
    takeaway: 'Each prompt had a new start, so the provider could hardly reuse what it had saved.',
    wayOn: 'So what do you cut?',
    given: [{ kind: 'given', percent: 100, label: '$100', caption: 'No tool' }],
    revealed: [{ kind: 'answer', percent: 140, label: '$140', caption: 'With the tool' }],
    guessCaption: 'With the tool',
    labelFor: guess => `$${guess}`,
    drewFor: guess => `You drew $${guess}`,
    lineFor: billLineFor,
    pictureFor: guess => `The bill without the tool: $100. Your bar for the bill with it: $${guess}.`,
    resultFor: guess => `Without the tool, the bill was $100. You drew $${guess} with it. It was $140.`,
  },
  'routers-that-fall-short': {
    fromGround: true,
    slider: { start: 5, min: 0, max: 6, step: 1 },
    order: 'Draw the winners.',
    question: 'Six paid services looked at each question and picked a model for it. A rival picked at random between two good models, at the same cost. How many of the six did better?',
    button: 'Show me the winners',
    verdict: 'None.',
    takeaway: 'Some of them did more than 10 points worse. The random picks came from two well-chosen models.',
    wayOn: 'So do you pay for one?',
    given: [{ kind: 'given', percent: 6, label: '6', caption: 'Tested' }],
    revealed: [{ kind: 'answer', percent: 0, label: '0', caption: 'Did better' }],
    guessCaption: 'Did better',
    labelFor: guess => `${guess}`,
    drewFor: guess => `You drew ${guess}`,
    lineFor: routerLineFor,
    pictureFor: guess => `Six routers were tested. Your bar for those that did better than random picks: ${guess}.`,
    resultFor: guess => `Six routers were tested. You drew ${guess} that did better than random picks. It was none.`,
  },
  'not-waiting-on-each-tool-call': {
    fromGround: true,
    slider: { start: 50, min: 0, max: 60, step: 1 },
    order: 'Draw the best case.',
    question: 'Say a task takes 54 seconds when the model stops for each tool. In a study, it kept writing while the tools ran. With the best result of that study, how long would the task take?',
    button: 'Show me the time',
    verdict: '10 seconds.',
    takeaway: 'With the smallest gain, it would take 34. The model no longer stood still during each call.',
    wayOn: 'So what can go on?',
    given: [{ kind: 'given', percent: 54, label: '54 s', caption: 'Stops each time' }],
    revealed: [{ kind: 'answer', percent: 10, label: '10 s', caption: 'Keeps writing' }],
    guessCaption: 'Keeps writing',
    labelFor: guess => `${guess} s`,
    drewFor: guess => `You drew ${secondsText(guess)}`,
    lineFor: noWaitingLineFor,
    pictureFor: guess => `The task with a stop for each tool: 54 seconds. Your bar for the task without stops: ${secondsText(guess)}.`,
    resultFor: guess => `With a stop for each tool, the task took 54 seconds. You drew ${secondsText(guess)} without stops. At best, it was 10.`,
  },
  'when-the-model-is-retired': {
    fromGround: true,
    slider: { start: 15, min: 0, max: 100, step: 1 },
    order: 'Draw the late ones.',
    question: 'Providers say in advance when they will shut down a model. Of 100 moves to another model, how many came after the shutdown date?',
    button: 'Show me the late ones',
    verdict: 'About 82%.',
    takeaway: 'Code that made it easy to change models didn\'t lower that number. A longer notice did.',
    wayOn: 'So what makes you ready?',
    given: [{ kind: 'given', percent: 100, label: '100%', caption: 'All moves' }],
    revealed: [{ kind: 'answer', percent: 82, label: '82%', caption: 'Too late' }],
    guessCaption: 'Too late',
    labelFor: guess => `${guess}%`,
    drewFor: guess => `You drew ${guess}%`,
    lineFor: shutdownLineFor,
    pictureFor: guess => `All moves to another model: 100%. Your bar for those after the shutdown date: ${guess}%.`,
    resultFor: guess => `You drew ${guess}% of the moves after the shutdown date. It was about 82%.`,
  },
};
