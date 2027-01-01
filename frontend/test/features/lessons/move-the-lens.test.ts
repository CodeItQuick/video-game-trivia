import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { CHECKOUT, endOf, FLAGGED_PACKAGES, LENSES, lookAt, ORDERS_SCRIPT, PLAIN_PACKAGES, RECIPE_PROMPT, REPORT_SCRIPT, SIGN_UP, SONG_PROMPT } from '../../../src/features/lessons/play/toys/move-the-lens';

const lensLessons = allLessons.filter(lesson => 'play' in lesson && lesson.play.toy === 'move-the-lens');
const lensLessonIds = lensLessons.map(lesson => lesson.id);

describe('LENSES', () => {
  it('has the words of every lesson that plays this toy', () => {
    const idsWithWords = Object.keys(LENSES);

    expect(lensLessonIds).toContain('starting-from-an-ai-review');
    expect(idsWithWords).toEqual(expect.arrayContaining(lensLessonIds));
  });
});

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

  it.each([
    ['the flagged list', FLAGGED_PACKAGES, [3, 9], 'You found line 9.'],
    ['the list with no flags', PLAIN_PACKAGES, [5], 'You found line 5.'],
  ])('says that the player found the made-up package of %s', (_list, file, looked, headline) => {
    const verdict = endOf(file, looked);

    expect(verdict).toEqual({ headline, reason: 'It sounds as real as the others, and you looked it up anyway.' });
  });

  it('says that the flagged packages were real when the player looked up only those', () => {
    const verdict = endOf(FLAGGED_PACKAGES, [3, 5, 12]);

    expect(verdict).toEqual({ headline: 'You missed line 9.', reason: 'The odd names were real. The made-up one sounded fine.' });
  });

  it.each([
    ['the flagged list', FLAGGED_PACKAGES, [3, 8], 'You missed line 9.'],
    ['the list with no flags', PLAIN_PACKAGES, [1, 2, 3, 4, 6], 'You missed line 5.'],
  ])('says that only a lookup tells when the player missed the package of %s', (_list, file, looked, headline) => {
    const verdict = endOf(file, looked);

    expect(verdict).toEqual({ headline, reason: 'It sounds as real as the others. Only a lookup tells you if it exists.' });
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

  it.each([
    ['a package with no flag', FLAGGED_PACKAGES, 1, 'It\'s on PyPI.'],
    ['a flagged package, and not its flag', FLAGGED_PACKAGES, 3, 'It\'s on PyPI.'],
    ['the made-up package of the flagged list', FLAGGED_PACKAGES, 9, 'Nobody has published this.'],
    ['a package of the list with no flags', PLAIN_PACKAGES, 1, 'It\'s on PyPI.'],
    ['the made-up package of the list with no flags', PLAIN_PACKAGES, 5, 'Nobody has published this.'],
  ])('shows if anybody published %s', (_line, file, lineNumber, expected) => {
    const found = lookAt(file, lineNumber);

    expect(found).toBe(expected);
  });
});

// QUIZ-1454.
describe('the scripts with one line of doubt', () => {
  it.each([
    ['the report', REPORT_SCRIPT, [8, 6], 'You found line 6.'],
    ['the orders', ORDERS_SCRIPT, [9], 'You found line 9.'],
  ])('says that the player found the start of the loop in the script of %s', (_script, file, looked, headline) => {
    const verdict = endOf(file, looked);

    expect(verdict).toEqual({ headline, reason: 'The loop starts here. It had two good ways to go on, and it picked one.' });
  });

  it('says that the hard-looking lines left hardly a choice when the player looked only at those', () => {
    const verdict = endOf(REPORT_SCRIPT, [8, 12, 13]);

    expect(verdict).toEqual({
      headline: 'You missed line 6.',
      reason: 'Those lines look hard, but it hardly had a choice there. Where the loop starts, it had two.',
    });
  });

  it.each([
    ['the report', REPORT_SCRIPT, [8, 7], 'You missed line 6.'],
    ['the orders', ORDERS_SCRIPT, [1, 2, 3, 4, 5], 'You missed line 9.'],
  ])('says that the script of %s does not show it when the player missed the line', (_script, file, looked, headline) => {
    const verdict = endOf(file, looked);

    expect(verdict).toEqual({ headline, reason: 'The loop starts here. It had two good ways to go on, and nothing in the script shows it.' });
  });

  it.each([
    ['a flagged line', REPORT_SCRIPT, 8, 'It was almost sure of each word.'],
    ['the loop of the report', REPORT_SCRIPT, 6, 'It almost loaded the whole file at once: 41% to 39%.'],
    ['the loop of the orders', ORDERS_SCRIPT, 9, 'It almost wrote “For each order”: 38% to 36%.'],
  ])('shows on %s how sure the model was', (_line, file, lineNumber, expected) => {
    const shown = lookAt(file, lineNumber);

    expect(shown).toBe(expected);
  });
});

// QUIZ-1445.
describe('the prompts with one new space', () => {
  it.each([
    ['the recipes', RECIPE_PROMPT, [4, 14], 'You found line 14.'],
    ['the songs', SONG_PROMPT, [6], 'You found line 6.'],
  ])('says that the player found the space in the prompt for %s', (_prompt, file, looked, headline) => {
    const verdict = endOf(file, looked);

    expect(verdict).toEqual({ headline, reason: 'The words hadn\'t changed, and you looked anyway.' });
  });

  it('says that the odd lines were always like that when the player looked only at those', () => {
    const verdict = endOf(RECIPE_PROMPT, [4, 7, 11]);

    expect(verdict).toEqual({
      headline: 'You missed line 14.',
      reason: 'The odd lines were always like that. The new space was on a line that looked fine.',
    });
  });

  it.each([
    ['the recipes', RECIPE_PROMPT, [4, 13], 'You missed line 14.'],
    ['the songs', SONG_PROMPT, [1, 2, 3, 4, 5], 'You missed line 6.'],
  ])('says that the space was enough when the player missed it in the prompt for %s', (_prompt, file, looked, headline) => {
    const verdict = endOf(file, looked);

    expect(verdict).toEqual({ headline, reason: 'The words hadn\'t changed, so it looked fine. The extra space was enough.' });
  });

  it.each([
    ['the recipes', RECIPE_PROMPT, '14: There\'s a space at the end now.'],
    ['the songs', SONG_PROMPT, '6: There are two spaces here now.'],
  ])('shows one changed line in the prompt for %s, and that every other line is the same', (_prompt, file, expected) => {
    const shown = file.lines.map((_line, index) => `${index + 1}: ${lookAt(file, index + 1)}`);

    const changed = shown.filter(words => !words.endsWith(': Same as last week.'));

    expect(shown).toHaveLength(14);
    expect(changed).toEqual([expected]);
  });
});
