/**
QUIZ-1413. The two made-up runs of an agent, and how a run ends. A step is counted from 1.
*/
export type Run = {
  job: string;
  steps: string[];
  wrongStep: number;
  // The name beside the wrong step, one entry for each line of it.
  wrongName: string[];
  caughtLine: string;
  lateLine: string;
};

export type RunEnd = {
  headline: string;
  line: string;
  // Undefined when the player stopped before the wrong step.
  stepsLate?: number;
};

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
  wrongStep: 5,
  wrongName: ['Last year\'s', 'config'],
  caughtLine: 'It had just opened last year\'s config. One step to undo.',
  lateLine: 'It opened last year\'s config at step 5, and every step after that was built on it.',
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
  wrongStep: 7,
  wrongName: ['The deleted test'],
  caughtLine: 'It had just deleted the test that was failing. One step to undo.',
  lateLine: 'It deleted the failing test at step 7. After that, nothing could tell it that coupons were still in use.',
};

export const RUNS: [Run, Run] = [LAST_YEARS_CONFIG, DELETED_TEST];

/**
How the run ends. A run that nobody stops ends at its last step.
*/
export function endOf(run: Run, stoppedAt = run.steps.length): RunEnd {
  const stepsLate = stoppedAt - run.wrongStep;
  if (stepsLate < 0) {return { headline: 'Too soon.', line: 'Nothing had gone wrong yet.' };}
  if (stepsLate === 0) {return { headline: 'Caught it.', line: run.caughtLine, stepsLate };}
  return { headline: 'It didn\'t.', line: run.lateLine, stepsLate };
}

/**
What the big number in the middle of the loop counts.
*/
export const lateUnit = (stepsLate: number) => (stepsLate === 1 ? 'step late' : 'steps late');

const stepRange = (from: number, to: number) => (from === to ? `Step ${from}` : `Steps ${from} to ${to}`);

/**
What the drawing shows after `step` steps, in words. It names the wrong step only after an end that reached it.
*/
export function loopLabel(run: Run, step: number, end?: RunEnd): string {
  const last = run.steps.length;
  const loop = `A loop of ${last} steps.`;
  if (end?.stepsLate === undefined) {
    return step === 0 ? `${loop} None of them has run.` : `${loop} ${stepRange(1, step)} ran.`;
  }
  const parts = [loop, `${stepRange(1, run.wrongStep - 1)} went well.`, `Step ${run.wrongStep} went wrong: ${run.wrongName.join(' ')}.`];
  if (end.stepsLate > 0) {parts.push(`${stepRange(run.wrongStep + 1, step)} came after it.`);}
  if (step < last) {parts.push(`${stepRange(step + 1, last)} never ran.`);}
  return parts.join(' ');
}
