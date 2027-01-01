/**
QUIZ-1428. The rules of the boss fight, in docs/design/lessons.md. The belief loses what the
player hits it with after a right answer, and the player loses it after a wrong one.
*/

/**
`before` is what was left before the last hit, so the screen can show what just went.
*/
export type Life = { full: number; left: number; before: number };
export type Round = { pick: number; force: number; isRight: boolean };
/**
`isHeld`: the last hit would have ended the belief before the last round.
*/
export type Fight = { questionCount: number; rounds: Round[]; belief: Life; you: Life; isHeld: boolean };

export const ALL_IN = 3;
export const FORCES = [{ name: 'Poke', size: 1 }, { name: 'Hit', size: 2 }, { name: 'All in', size: ALL_IN }];

const fullLife = (full: number): Life => ({ full, left: full, before: full });

export const startFight = (questionCount: number): Fight => ({
  questionCount,
  rounds: [],
  belief: fullLife(2 * questionCount),
  you: fullLife(questionCount + 2),
  isHeld: false,
});

const lose = (life: Life, force: number, floor: number): Life => {
  const left = Math.max(floor, life.left - force);
  return { full: life.full, left, before: life.left };
};

export const strike = (fight: Fight, round: Round): Fight => {
  const rounds = [...fight.rounds, round];
  // It stands until the last round, so every question is asked.
  const isLast = rounds.length === fight.questionCount;
  const floor = isLast ? 0 : 1;
  const beliefForce = round.isRight ? round.force : 0;
  const yourForce = round.isRight ? 0 : round.force;
  return {
    questionCount: fight.questionCount,
    rounds,
    belief: lose(fight.belief, beliefForce, floor),
    you: lose(fight.you, yourForce, 0),
    isHeld: !isLast && fight.belief.left - beliefForce < floor,
  };
};

/**
The same fight with the last hit shown and done, so the next screen does not play it again.
*/
export const settle = (fight: Fight): Fight => ({
  ...fight,
  belief: { ...fight.belief, before: fight.belief.left },
  you: { ...fight.you, before: fight.you.left },
  isHeld: false,
});

export const isOver = (fight: Fight) => fight.you.left === 0 || fight.rounds.length === fight.questionCount;
export const isWon = (fight: Fight) => fight.belief.left === 0;

/**
The round that was just played.
*/
export const lastRound = (fight: Fight): Round | undefined => {
  const [last] = fight.rounds.slice(-1);
  return last;
};

export const resultHeading = (fight: Fight) => {
  const { belief, you } = fight;
  if (lastRound(fight)?.isRight) {
    const lost = belief.before - belief.left;
    return lost > 0 ? `Right. ${lost} off it.` : 'Right. It’s barely standing.';
  }
  return you.left === 0 ? 'Wrong. That was your last one.' : `Wrong. ${you.before - you.left} off you.`;
};

export type EndWords = { heading: string; line?: string };

/**
A fight that is won says no line here, because the screen shows what the player leaves with.
*/
export const endWords = (fight: Fight): EndWords => {
  if (isWon(fight)) {return { heading: 'Gone.' };}
  const { left } = fight.belief;
  if (fight.you.left === 0) {return { heading: 'It got you.', line: `It had ${left} left.` };}
  const wasAlwaysRight = fight.rounds.every(round => round.isRight);
  const advice = wasAlwaysRight ? 'You were right every time, so hit harder.' : 'You can miss one, but not the last one.';
  return { heading: 'Still up.', line: `It has ${left} left. ${advice}` };
};

const times = (count: number) => {
  const named = ['never', 'once', 'twice'][count];
  return named ?? `${count} times`;
};

/**
QUIZ-1430. Whether being sure went with being right.
*/
export const sureLine = (rounds: Round[]) => {
  const allIn = rounds.filter(round => round.force === ALL_IN);
  const rightAllIn = allIn.filter(round => round.isRight);
  if (allIn.length === 0) {
    const wasAlwaysRight = rounds.every(round => round.isRight);
    return wasAlwaysRight ? 'You never went all in, and you were right every time. Trust yourself more.' : 'You never went all in.';
  }
  const start = `You went all in ${times(allIn.length)}, and you were`;
  const isMixed = rightAllIn.length > 0 && rightAllIn.length < allIn.length;
  if (isMixed) {return `${start} right ${times(rightAllIn.length)}.`;}
  const verdict = rightAllIn.length > 0 ? 'right' : 'wrong';
  return allIn.length === 1 ? `${start} ${verdict}.` : `${start} ${verdict} every time.`;
};
