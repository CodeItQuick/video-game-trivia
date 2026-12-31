import { describe, it, expect, afterEach, vi } from 'vitest';
import { rememberBet, rememberedBet } from '../../../src/features/lessons/play/lesson-bet';
import { forgetSteps } from '../../../src/features/lessons/lesson-steps';

const LESSON_ID = 'what-temperature-changes';
const BET_KEY = 'quiz.lessonBet.what-temperature-changes';

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('the bet that a browser keeps', () => {
  it('gives back the kept answer', () => {
    rememberBet(LESSON_ID, 4);

    const bet = rememberedBet(LESSON_ID);

    expect(bet).toBe(4);
    expect(localStorage.getItem(BET_KEY)).toBe('4');
  });

  it('has no bet before the player makes one', () => {
    const bet = rememberedBet(LESSON_ID);

    expect(bet).toBeUndefined();
  });

  it.each(['', 'certain', '5', '-1', '1.5', 'null'])('reads the broken value "%s" as no bet', stored => {
    localStorage.setItem(BET_KEY, stored);

    const bet = rememberedBet(LESSON_ID);

    expect(bet).toBeUndefined();
  });

  it('has no bet when the browser storage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked'); });

    const bet = rememberedBet(LESSON_ID);

    expect(bet).toBeUndefined();
  });

  it('forgets the bet with the steps', () => {
    rememberBet(LESSON_ID, 3);

    forgetSteps();

    expect(localStorage.getItem(BET_KEY)).toBeNull();
  });
});
