import { startFight, strike, type Fight } from '../../src/features/lessons/boss/fight';

export type Hit = [answer: 'right' | 'wrong', force: number];

/**
A fight after these hits, in order.
*/
export const fightOf = (questionCount: number, hits: Hit[]): Fight => {
  let fight = startFight(questionCount);
  for (const [answer, force] of hits) {
    fight = strike(fight, { pick: 0, force, isRight: answer === 'right' });
  }
  return fight;
};
