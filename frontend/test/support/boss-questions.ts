import type { BossQuestion } from '../../src/features/lessons/lesson-types';

/**
A question of a boss fight. The second of its four options is right.
*/
export const bossQuestion = (n: number): BossQuestion => ({
  claimId: `p-${n}`,
  setup: `Setup ${n}.`,
  question: `Question ${n}?`,
  options: ['Alpha', 'Beta', 'Gamma', 'Delta'],
  answer: 1,
  explanation: `Because ${n}.`,
});
