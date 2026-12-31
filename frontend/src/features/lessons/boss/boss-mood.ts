import type { Boss } from '../lesson-types';
import { isWon, lastRound, type Fight } from './fight';

/**
QUIZ-1429. How the boss looks and what it says, by the tables in docs/design/lessons.md.
*/
export type FightScreen = 'question' | 'result' | 'end';
export type BossMood = 'smug' | 'worried' | 'hurt' | 'laughs' | 'out';

const ALL_IN = 3;
const TIRED_AT = 2;

export const moodOf = (fight: Fight, screen: FightScreen): BossMood => {
  if (screen === 'end') {return isWon(fight) ? 'out' : 'laughs';}
  if (screen === 'result') {return lastRound(fight)?.isRight ? 'hurt' : 'laughs';}
  return fight.belief.left <= fight.belief.full / 3 ? 'worried' : 'smug';
};

/**
At the end it says nothing.
*/
export const lineOf = (fight: Fight, screen: FightScreen, boss: Boss): string => {
  if (screen === 'end') {return '';}
  if (screen === 'question') {
    if (fight.belief.left === 1) {return 'I’m fine. I’m still standing.';}
    return fight.you.left <= TIRED_AT ? 'You look tired.' : boss.belief;
  }
  const last = lastRound(fight);
  if (last?.isRight) {
    const hits = fight.rounds.filter(round => round.isRight).length;
    return boss.excuses[hits - 1] ?? boss.belief;
  }
  return last?.force === ALL_IN ? 'All in? On that?' : `See? ${boss.belief}`;
};
