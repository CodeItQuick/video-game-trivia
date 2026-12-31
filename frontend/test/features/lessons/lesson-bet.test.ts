import { describe, it, expect, afterEach, vi } from 'vitest';
import { recapFor, rememberBet, rememberedBet } from '../../../src/features/lessons/play/lesson-bet';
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

// QUIZ-1409. The four rows of the recap table in docs/design/lessons.md.
describe('what the player walked in with', () => {
  it.each([
    ['no bet', undefined, { heading: 'Take this with you', isStruck: false }],
    ['No way', 0, { heading: 'You called it', walkedIn: 'You doubted it, and you were right.', isStruck: false }],
    ['I doubt it', 1, { heading: 'You called it', walkedIn: 'You doubted it, and you were right.', isStruck: false }],
    ['No idea', 2, { heading: 'Now you know', walkedIn: 'No idea either way.', isStruck: false }],
    ['I think so', 3, { heading: 'You changed your mind', walkedIn: 'Low means smarter.', isStruck: true }],
    ['Certain', 4, { heading: 'You changed your mind', walkedIn: 'Low means smarter.', isStruck: true }],
  ])('after the answer "%s"', (_answer, bet, expected) => {
    const recap = recapFor(bet, { walkedIn: 'Low means smarter.' });

    expect(recap).toEqual(expected);
  });
});
