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
