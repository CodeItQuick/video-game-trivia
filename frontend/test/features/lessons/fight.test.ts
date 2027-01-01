import { describe, it, expect } from 'vitest';
import { endWords, isOver, isWon, resultHeading, startFight, strike, sureLine } from '../../../src/features/lessons/boss/fight';
import { fightOf, type Hit } from '../../support/fights';

describe('the start of a fight', () => {
  it.each([
    [3, 6, 5],
    [5, 10, 7],
  ])('of %i questions gives the belief %i and the player %i', (questionCount, belief, you) => {
    const fight = startFight(questionCount);

    expect(fight.belief).toEqual({ full: belief, left: belief, before: belief });
    expect(fight.you).toEqual({ full: you, left: you, before: you });
  });
});

describe('strike', () => {
  it('takes a right answer off the belief, and leaves the fight before it as it was', () => {
    const start = startFight(3);

    const fight = strike(start, { pick: 2, force: 3, isRight: true });

    expect(fight.belief).toEqual({ full: 6, left: 3, before: 6 });
    expect(fight.you).toEqual({ full: 5, left: 5, before: 5 });
    expect(fight.isHeld).toBe(false);
    expect(fight.rounds).toEqual([{ pick: 2, force: 3, isRight: true }]);
    expect(start).toEqual(startFight(3));
  });

  it('holds the belief at 1 before the last round', () => {
    const fight = fightOf(3, [['right', 3], ['right', 3]]);

    expect(fight.belief).toEqual({ full: 6, left: 1, before: 3 });
    expect(fight.isHeld).toBe(true);
    expect(isOver(fight)).toBe(false);
  });

  it('does not hold a belief that a hit takes to exactly 1', () => {
    const fight = fightOf(5, [['right', 3], ['right', 3], ['right', 3]]);

    expect(fight.belief.left).toBe(1);
    expect(fight.isHeld).toBe(false);
  });

  it('holds a belief that already had 1 left', () => {
    const fight = fightOf(5, [['right', 3], ['right', 3], ['right', 3], ['right', 1]]);

    expect(fight.belief).toEqual({ full: 10, left: 1, before: 1 });
    expect(fight.isHeld).toBe(true);
  });

  it('goes on while the player has 1 left', () => {
    const fight = fightOf(3, [['wrong', 2], ['wrong', 2]]);

    expect(fight.you.left).toBe(1);
    expect(isOver(fight)).toBe(false);
  });

  it('is won when the last hit ends the belief', () => {
    const fight = fightOf(3, [['right', 3], ['right', 3], ['right', 1]]);

    expect(fight.belief.left).toBe(0);
    expect(fight.isHeld).toBe(false);
    expect(isOver(fight)).toBe(true);
    expect(isWon(fight)).toBe(true);
  });

  it('does not hold a last hit that is bigger than what is left', () => {
    const fight = fightOf(3, [['right', 3], ['right', 3], ['right', 3]]);

    expect(fight.belief).toEqual({ full: 6, left: 0, before: 1 });
    expect(fight.isHeld).toBe(false);
  });

  it('can still be won after a miss', () => {
    const fight = fightOf(3, [['wrong', 1], ['right', 3], ['right', 3]]);

    expect(isWon(fight)).toBe(true);
    expect(fight.you.left).toBe(4);
  });

  it('is over as soon as the player has nothing left', () => {
    const fight = fightOf(3, [['wrong', 3], ['wrong', 3]]);

    expect(fight.you).toEqual({ full: 5, left: 0, before: 2 });
    expect(fight.belief.left).toBe(6);
    expect(isOver(fight)).toBe(true);
    expect(isWon(fight)).toBe(false);
  });
});

describe('resultHeading', () => {
  it.each<[string, number, Hit[]]>([
    ['Right. 3 off it.', 3, [['right', 3]]],
    ['Right. 2 off it.', 3, [['right', 3], ['right', 3]]],
    ['Right. It’s barely standing.', 5, [['right', 3], ['right', 3], ['right', 3], ['right', 1]]],
    ['Wrong. 2 off you.', 3, [['wrong', 2]]],
    ['Wrong. That was your last one.', 3, [['wrong', 3], ['wrong', 3]]],
  ])('says %s', (heading, questionCount, hits) => {
    const fight = fightOf(questionCount, hits);
    expect(resultHeading(fight)).toBe(heading);
  });
});

describe('endWords', () => {
  it.each<[string, Hit[], { heading: string; line?: string }]>([
    ['a win', [['right', 2], ['right', 2], ['right', 2]], { heading: 'Gone.' }],
    ['a loss in the last round', [['wrong', 2], ['right', 1], ['wrong', 3]], { heading: 'It got you.', line: 'It had 5 left.' }],
    ['a loss before the last round', [['wrong', 3], ['wrong', 3]], { heading: 'It got you.', line: 'It had 6 left.' }],
    ['three careful hits', [['right', 1], ['right', 1], ['right', 1]], { heading: 'Still up.', line: 'It has 3 left. You were right every time, so hit harder.' }],
    ['a miss at the end', [['right', 3], ['right', 3], ['wrong', 1]], { heading: 'Still up.', line: 'It has 1 left. You can miss one, but not the last one.' }],
  ])('after %s', (_name, hits, words) => {
    const fight = fightOf(3, hits);
    expect(endWords(fight)).toEqual(words);
  });
});

// QUIZ-1430.
describe('sureLine', () => {
  it.each<[string, Hit[]]>([
    ['You never went all in, and you were right every time. Trust yourself more.', [['right', 1], ['right', 2], ['right', 2]]],
    ['You never went all in.', [['right', 1], ['wrong', 2], ['right', 2]]],
    ['You went all in once, and you were right.', [['right', 3], ['wrong', 2]]],
    ['You went all in once, and you were wrong.', [['wrong', 3], ['right', 2]]],
    ['You went all in twice, and you were right every time.', [['right', 3], ['right', 3], ['wrong', 1]]],
    ['You went all in twice, and you were wrong every time.', [['wrong', 3], ['wrong', 3]]],
    ['You went all in 3 times, and you were right every time.', [['right', 3], ['right', 3], ['right', 3]]],
    ['You went all in 3 times, and you were right once.', [['wrong', 3], ['right', 3], ['wrong', 3]]],
  ])('says %s', (line, hits) => {
    const { rounds } = fightOf(3, hits);
    expect(sureLine(rounds)).toBe(line);
  });
});
