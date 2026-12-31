import { describe, it, expect } from 'vitest';
import { CHECKOUT, endOf, lookAt, SIGN_UP } from '../../../src/features/lessons/play/toys/move-the-lens';

describe('the verdict on a file', () => {
  it('says that the player found the bug of the checkout', () => {
    const verdict = endOf(CHECKOUT, [2, 8]);

    expect(verdict).toEqual({ headline: 'You found line 8.', reason: 'Nobody flagged it, and you looked anyway.' });
  });

  it('says that the player found the bug of the sign-up', () => {
    const verdict = endOf(SIGN_UP, [11]);

    expect(verdict).toEqual({ headline: 'You found line 11.', reason: 'Nobody flagged it, and you looked anyway.' });
  });

  it('blames the flags when the player looked only at flagged lines', () => {
    const verdict = endOf(CHECKOUT, [2, 4, 13]);

    expect(verdict).toEqual({
      headline: 'You missed line 8.',
      reason: 'The flags told you where to look, so you stopped looking anywhere else.',
    });
  });

  it('credits a look past the flags that missed the bug', () => {
    const verdict = endOf(CHECKOUT, [2, 7]);

    expect(verdict).toEqual({ headline: 'You missed line 8.', reason: 'You looked past the flags, but not at this one.' });
  });

  it('gives the question to ask when the player missed the bug with no flags', () => {
    const verdict = endOf(SIGN_UP, [1, 2, 3, 4, 5]);

    expect(verdict).toEqual({
      headline: 'You missed line 11.',
      reason: 'No flags this time. Ask of each line what happens when it goes wrong.',
    });
  });
});

describe('a look at a line', () => {
  it.each([
    [1, 'Nothing wrong here.'],
    [2, 'Name too long'],
    [8, 'Charges the card twice if the page reloads'],
  ])('shows what line %i of the checkout does', (lineNumber, expected) => {
    const found = lookAt(CHECKOUT, lineNumber);

    expect(found).toBe(expected);
  });

  it('shows what the bug of the sign-up does', () => {
    const found = lookAt(SIGN_UP, 11);

    expect(found).toBe('Writes each password into the log');
  });
});
