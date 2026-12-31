import { describe, it, expect } from 'vitest';
import { lineOf, moodOf, type BossMood, type FightScreen } from '../../../src/features/lessons/boss/boss-mood';
import { fightOf, type Hit } from '../../support/fights';

const BOSS = {
  belief: 'Low means smarter.',
  leaving: 'Low means steadier.',
  excuses: ['Everybody sets it to 0.', 'It felt smarter to me.', 'A senior told me once.'],
};

describe('lineOf', () => {
  it.each<[string, FightScreen, Hit[], string]>([
    ['the first question', 'question', [], 'Low means smarter.'],
    ['a question with 1 left', 'question', [['right', 3], ['right', 3]], 'I’m fine. I’m still standing.'],
    ['a question with 2 left for the player', 'question', [['wrong', 3]], 'You look tired.'],
    ['a question with 3 left for the player', 'question', [['wrong', 2]], 'Low means smarter.'],
    ['a first right answer', 'result', [['right', 1]], 'Everybody sets it to 0.'],
    ['a second right answer after a miss', 'result', [['right', 1], ['wrong', 1], ['right', 1]], 'It felt smarter to me.'],
    ['a wrong All in', 'result', [['wrong', 3]], 'All in? On that?'],
    ['another wrong answer', 'result', [['wrong', 2]], 'See? Low means smarter.'],
    ['the end', 'end', [['wrong', 3], ['wrong', 3]], ''],
  ])('gives the line for %s', (_name, screen, hits, line) => {
    const fight = fightOf(3, hits);
    expect(lineOf(fight, screen, BOSS)).toBe(line);
  });

  // The player has 2 of 7 left and the belief 1 of 10, so both rows of the table fit.
  it('talks about itself before it talks about the player', () => {
    const fight = fightOf(5, [['right', 3], ['wrong', 3], ['wrong', 2], ['right', 3], ['right', 3]]);

    expect(fight.you.left).toBe(2);
    expect(fight.belief.left).toBe(1);
    expect(lineOf(fight, 'question', BOSS)).toBe('I’m fine. I’m still standing.');
  });
});

describe('moodOf', () => {
  it.each<[BossMood, string, FightScreen, Hit[]]>([
    ['smug', 'at the first question', 'question', []],
    ['smug', 'with more than a third left', 'question', [['right', 3]]],
    ['worried', 'with a third left', 'question', [['right', 2], ['right', 2]]],
    ['hurt', 'after a right answer', 'result', [['right', 1]]],
    ['hurt', 'after the last right answer', 'result', [['right', 3], ['right', 3], ['right', 1]]],
    ['laughs', 'after a wrong answer', 'result', [['right', 3], ['wrong', 1]]],
    ['laughs', 'at the end of a fight that it won', 'end', [['wrong', 3], ['wrong', 3]]],
    ['laughs', 'at the end of a fight that nobody won', 'end', [['right', 1], ['right', 1], ['right', 1]]],
    ['out', 'at the end of a fight that it lost', 'end', [['right', 3], ['right', 3], ['right', 1]]],
  ])('is %s %s', (mood, _when, screen, hits) => {
    const fight = fightOf(3, hits);
    expect(moodOf(fight, screen)).toBe(mood);
  });
});
