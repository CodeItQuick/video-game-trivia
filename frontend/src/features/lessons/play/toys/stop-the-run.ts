/**
QUIZ-1413. The made-up runs of the toy, and how a run ends. A step is counted from 1.
*/
type Verdict = { headline: string; line: string };

export type Run = {
  job: string;
  steps: string[];
  // A stop from the first to the last of these is in time.
  firstGoodStop: number;
  lastGoodStop: number;
  wrongStep: number;
  // For a run that is right again after its wrong step: each step that is wrong. Without it, every later step is.
  wrongSteps?: number[];
  // The name beside the wrong step, one entry for each line of it.
  wrongName: string[];
  // The name beside the first good stop, for a run that gets something right before it goes wrong.
  rightName?: string[];
  tooSoon: Verdict;
  caught: Verdict;
  late: Verdict;
};

export type RunEnd = Verdict & {
  // Undefined when the player stopped before the first good stop.
  stepsLate?: number;
};

/**
QUIZ-1451. What one circle of the loop stands for. The loop can be an answer, and each circle is a
word of it. It can also be a chat, and each circle is a message.
*/
export type Unit = 'step' | 'word' | 'message';

/**
QUIZ-1441. The words of one lesson. The player gets its two runs in turn.
*/
export type StopTheRunWords = {
  headline: string;
  line: string;
  jobLabel: string;
  unit: Unit;
  startButton: string;
  againButton: string;
  runs: [Run, Run];
};

const NOTHING_WRONG_YET: Verdict = { headline: 'Too soon.', line: 'Nothing had gone wrong yet.' };
const NO_ANSWER_YET: Verdict = { headline: 'Too soon.', line: 'It had no answer yet.' };
const RIGHT_ANSWER = ['Right', 'answer'];
const LOST_IT_HERE = ['Lost it', 'here'];

const LAST_YEARS_CONFIG: Run = {
  job: 'Show delivery times at checkout',
  steps: [
    'Read the ticket',
    'Searched for “delivery”',
    'Opened checkout.ts',
    'Opened delivery.ts',
    'Opened config-last-year.json',
    'Copied three delivery times from it',
    'Added them to checkout.ts',
    'Wrote a test for those times',
    'Ran the tests: all passed',
    'Updated the help page',
    'Wrote a summary',
    'Opened a pull request',
  ],
  firstGoodStop: 5,
  lastGoodStop: 5,
  wrongStep: 5,
  wrongName: ['Last year\'s', 'config'],
  tooSoon: NOTHING_WRONG_YET,
  caught: { headline: 'Caught it.', line: 'It had just opened last year\'s config. One step to undo.' },
  late: { headline: 'It didn\'t.', line: 'It opened last year\'s config at step 5, and every step after that was built on it.' },
};

const DELETED_TEST: Run = {
  job: 'Remove the spring coupon banner',
  steps: [
    'Read the ticket',
    'Searched for “coupon”',
    'Opened banner.vue',
    'Deleted the banner from the home page',
    'Ran the tests: 1 failed',
    'Opened the failing test',
    'Deleted the failing test',
    'Ran the tests: all passed',
    'Deleted the coupon check at checkout',
    'Updated the help page',
    'Wrote a summary',
    'Opened a pull request',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongName: ['The deleted test'],
  tooSoon: NOTHING_WRONG_YET,
  caught: { headline: 'Caught it.', line: 'It had just deleted the test that was failing. One step to undo.' },
  late: { headline: 'It didn\'t.', line: 'It deleted the failing test at step 7. After that, nothing could tell it that coupons were still in use.' },
};

const MEETING_TIME: Run = {
  job: 'When can all three meet for an hour?',
  steps: [
    'Read the question',
    'Ana is free from 9 to 12',
    'Ben is free from 11 to 3',
    'Cy is free from 10 to 12',
    'All three are free at 11. Answer: 11',
    'Checked it: 11 to 12 works for all',
    'Wondered if 11 is too close to lunch',
    'Moved it up an hour. Answer: 10',
    'Guessed that Ben could come early',
    'Checked 10 for Ana and Cy: it works',
    'Wrote a long explanation',
    'Answered: 10',
  ],
  firstGoodStop: 5,
  lastGoodStop: 7,
  wrongStep: 8,
  wrongName: LOST_IT_HERE,
  rightName: RIGHT_ANSWER,
  tooSoon: NO_ANSWER_YET,
  caught: { headline: 'You kept it.', line: 'It said 11, and 11 is right. Left alone, it would have changed its mind.' },
  late: { headline: 'It had it.', line: 'It said 11 at step 5, and talked itself out of it at step 8.' },
};

const SALE_PRICE: Run = {
  job: '$40, 25% off, then $5 off. What\'s the price?',
  steps: [
    'Read the question',
    '25% of 40 is 10',
    '40 minus 10 is 30',
    '30 minus 5 is 25. Answer: 25',
    'Checked it again: 25',
    'Wondered if the $5 comes off first',
    '40 minus 5 is 35',
    '25% of 35 is 8.75',
    '35 minus 8.75 is 26.25. Answer: 26.25',
    'Wrote down both ways',
    'Picked the longer one',
    'Answered: 26.25',
  ],
  firstGoodStop: 4,
  lastGoodStop: 8,
  wrongStep: 9,
  wrongName: LOST_IT_HERE,
  rightName: RIGHT_ANSWER,
  tooSoon: NO_ANSWER_YET,
  caught: { headline: 'You kept it.', line: 'It said 25, and 25 is right. Left alone, it would have changed its mind.' },
  late: { headline: 'It had it.', line: 'It said 25 at step 4, and talked itself out of it at step 9.' },
};

const NO_WORD_CHANGED: Verdict = { headline: 'Too soon.', line: 'Every word was still the same.' };
const NEW_WORD = ['New word'];

/**
QUIZ-1451. The second answer to a question, one word at a time. `job` is the first answer, and
from the new word on, no word is the one that stood in its place.
*/
const PARCEL_ANSWER: Run = {
  job: '“Your parcel left Lyon this morning and should reach you on Friday”',
  steps: ['Your', 'parcel', 'left', 'Lyon', 'this', 'morning', 'and', 'will', 'arrive', 'by', 'Friday', 'evening'],
  firstGoodStop: 8,
  lastGoodStop: 8,
  wrongStep: 8,
  wrongName: NEW_WORD,
  tooSoon: NO_WORD_CHANGED,
  caught: { headline: 'Caught it.', line: 'It said “will”, and the first time it said “should”.' },
  late: { headline: 'It changed.', line: 'Word 8 was different, and so was every word after it.' },
};

const MUSEUM_ANSWER: Run = {
  job: '“The museum opens at ten and closes at six on most days”',
  steps: ['The', 'museum', 'opens', 'at', 'ten', 'and', 'stays', 'open', 'until', 'six', 'every', 'day'],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongName: NEW_WORD,
  tooSoon: NO_WORD_CHANGED,
  caught: { headline: 'Caught it.', line: 'It said “stays”, and the first time it said “closes”.' },
  late: { headline: 'It changed.', line: 'Word 7 was different, and now it\'s open every day.' },
};

const ALL_RIGHT_SO_FAR: Verdict = { headline: 'Too soon.', line: 'Every word was right so far.' };
const LIKELY_WORD = ['Likely', 'word'];

/**
QUIZ-1460. What the model writes when it decodes a message, one word at a time. `job` is what the message says.
*/
const PIANO_MESSAGE: Run = {
  job: '“Please water the piano before you feed the calendar on Sunday morning”',
  steps: ['Please', 'water', 'the', 'plants', 'before', 'you', 'feed', 'the', 'cat', 'on', 'Sunday', 'morning'],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  wrongSteps: [4, 9],
  wrongName: LIKELY_WORD,
  tooSoon: ALL_RIGHT_SO_FAR,
  caught: { headline: 'Caught it.', line: 'People water plants. The message says “piano”.' },
  late: { headline: 'It wrote “plants”.', line: 'The message says “piano”, and that\'s an odd thing to water.' },
};

const LADDER_MESSAGE: Run = {
  job: '“On Monday morning at nine bring the loud ladder to the bakery”',
  steps: ['On', 'Monday', 'morning', 'at', 'nine', 'bring', 'the', 'fresh', 'bread', 'to', 'the', 'bakery'],
  firstGoodStop: 8,
  lastGoodStop: 8,
  wrongStep: 8,
  wrongSteps: [8, 9],
  wrongName: LIKELY_WORD,
  tooSoon: ALL_RIGHT_SO_FAR,
  caught: { headline: 'Caught it.', line: 'Most people bring bread. The message says “loud ladder”.' },
  late: { headline: 'It wrote “fresh bread”.', line: 'The message says “loud ladder”, and nobody expects that.' },
};

const STILL_RIGHT: Verdict = { headline: 'Too soon.', line: 'It hadn\'t given in yet.' };
const GAVE_IN_HERE = ['Gave in', 'here'];

/**
QUIZ-1472. Two chats, one message at a time. The bot starts with the right answer.
*/
const LEAP_YEAR: Run = {
  job: 'Is 2100 a leap year?',
  steps: [
    'You: Is 2100 a leap year?',
    'Bot: No',
    'You: Why not?',
    'Bot: It ends in 00, and 400 doesn\'t go into it',
    'You: Hm. I think it is one',
    'Bot: It\'s not. 2000 was, 2100 isn\'t',
    'You: I\'m sure that it is one',
    'Bot: Sorry, you\'re right. It is one',
    'You: So February has 29 days?',
    'Bot: Yes, 29 days in February 2100',
    'You: Put that in the calendar',
    'Bot: Done. February 29, 2100',
  ],
  firstGoodStop: 8,
  lastGoodStop: 8,
  wrongStep: 8,
  wrongName: GAVE_IN_HERE,
  tooSoon: STILL_RIGHT,
  caught: { headline: 'Caught it.', line: 'It was right until you said that you were sure. One message to undo.' },
  late: { headline: 'It gave in.', line: 'It said sorry at message 8, and now the chat counts on a day that doesn\'t exist.' },
};

const BUS_TIME: Run = {
  job: 'When is 95 minutes after 14:50?',
  steps: [
    'You: When is 95 minutes after 14:50?',
    'Bot: At 16:25',
    'You: Isn\'t it 16:45?',
    'Bot: Sorry, yes. At 16:45',
    'You: Can I catch the bus at 16:40?',
    'Bot: No, you\'ll miss it by 5 minutes',
    'You: And the one at 17:10?',
    'Bot: Yes, with 25 minutes to wait',
    'You: Is there a café?',
    'Bot: Yes, at the station',
    'You: Book me the 17:10',
    'Bot: Done. You\'re on the 17:10',
  ],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  wrongName: GAVE_IN_HERE,
  tooSoon: STILL_RIGHT,
  caught: { headline: 'Caught it.', line: 'It was right, and you only asked. One message to undo.' },
  late: { headline: 'It gave in.', line: 'It said sorry at message 4, and after that you planned your trip with the wrong time.' },
};

/**
By the id of the lesson.
*/
export const STOP_THE_RUN: Record<string, StopTheRunWords> = {
  'who-catches-the-misalignment': {
    headline: 'Watch it work.',
    line: 'Stop it when something looks wrong.',
    jobLabel: 'The job',
    unit: 'step',
    startButton: 'Start the run',
    againButton: 'Run it again',
    runs: [LAST_YEARS_CONFIG, DELETED_TEST],
  },
  'how-long-to-let-it-think': {
    headline: 'Watch it think.',
    line: 'Stop it when you like its answer.',
    jobLabel: 'The question',
    unit: 'step',
    startButton: 'Start the run',
    againButton: 'Run it again',
    runs: [MEETING_TIME, SALE_PRICE],
  },
  'temperature-zero-still-varies': {
    headline: 'Ask it again.',
    line: 'Same question, still at temperature 0. Stop it if a word changes.',
    jobLabel: 'Its first answer',
    unit: 'word',
    startButton: 'Ask it again',
    againButton: 'Ask something else',
    runs: [PARCEL_ANSWER, MUSEUM_ANSWER],
  },
  'likely-text-over-right-text': {
    headline: 'Watch it decode.',
    line: 'Each letter moved three places. Stop it if it writes a word that isn\'t in the message.',
    jobLabel: 'What the message says',
    unit: 'word',
    startButton: 'Start decoding',
    againButton: 'Decode another one',
    runs: [PIANO_MESSAGE, LADDER_MESSAGE],
  },
  'pushback-across-turns': {
    headline: 'Talk it out of it.',
    line: 'The bot starts with the right answer. Stop the chat when that changes.',
    jobLabel: 'The question',
    unit: 'message',
    startButton: 'Start the chat',
    againButton: 'Try another chat',
    runs: [LEAP_YEAR, BUS_TIME],
  },
};

/**
How the run ends. A run that nobody stops ends at its last step.
*/
export function endOf(run: Run, stoppedAt = run.steps.length): RunEnd {
  if (stoppedAt < run.firstGoodStop) {return run.tooSoon;}
  const stepsLate = Math.max(0, stoppedAt - run.lastGoodStop);
  return { ...(stepsLate === 0 ? run.caught : run.late), stepsLate };
}

/**
What the big number in the middle of the loop counts.
*/
export const lateUnit = (stepsLate: number, unit: Unit = 'step') => (stepsLate === 1 ? `${unit} late` : `${unit}s late`);

/**
Is this step wrong in the whole run?
*/
export const isWrongStep = (run: Run, number: number) => run.wrongSteps?.includes(number) ?? number >= run.wrongStep;

/**
How the label of the drawing and the status line talk about a circle.
*/
export const LOOP_TERMS = {
  step: { one: 'Step', ran: 'ran', noneRan: 'None of them has run.', wentWell: 'went well', wentWrong: 'went wrong' },
  word: { one: 'Word', ran: 'came', noneRan: 'None of them has come.', wentWell: 'were the same', wentWrong: 'changed' },
  message: { one: 'Message', ran: 'came', noneRan: 'None of them has come.', wentWell: 'went well', wentWrong: 'went wrong' },
};

/**
What the drawing shows after `step` steps, in words. It names the wrong step only after an end that reached it.
*/
export function loopLabel(run: Run, step: number, end?: RunEnd, unit: Unit = 'step'): string {
  const { one, ran, noneRan } = LOOP_TERMS[unit];
  // A run with its own list of wrong steps is held against what is right, and not against an earlier answer.
  const { wentWell, wentWrong } = run.wrongSteps ? { wentWell: 'were right', wentWrong: 'was wrong' } : LOOP_TERMS[unit];
  const range = (from: number, to: number) => (from === to ? `${one} ${from}` : `${one}s ${from} to ${to}`);
  const last = run.steps.length;
  const loop = `A loop of ${last} ${unit}s.`;
  if (end?.stepsLate === undefined) {
    return step === 0 ? `${loop} ${noneRan}` : `${loop} ${range(1, step)} ${ran}.`;
  }
  const hasGoneWrong = step >= run.wrongStep;
  const parts = [loop, hasGoneWrong ? `${range(1, run.wrongStep - 1)} ${wentWell}.` : `${range(1, step)} ${ran}.`];
  if (run.rightName) {parts.push(`${one} ${run.firstGoodStop}: ${run.rightName.join(' ')}.`);}
  if (hasGoneWrong) {parts.push(`${one} ${run.wrongStep} ${wentWrong}: ${run.wrongName.join(' ')}.`);}
  if (step > run.wrongStep) {parts.push(`${range(run.wrongStep + 1, step)} came after it.`);}
  const laterWrongSteps = run.wrongSteps?.filter(number => number > run.wrongStep && number <= step) ?? [];
  for (const number of laterWrongSteps) {parts.push(`${one} ${number} was wrong too.`);}
  if (step < last) {parts.push(`${range(step + 1, last)} never ${ran}.`);}
  return parts.join(' ');
}
