import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { RACE_RESULTS, CAMP_AGES, POOL_MATCHES, SHOP_MATCHES, KITCHEN_QUESTIONS, CAR_QUESTIONS, TOWN_LINE, MATH_LINE, TOWN_WEATHER, ANIMAL_FACTS, ALBUM_SCRIPT, ANIMAL_KEY, ANIMAL_TRAINING, BAKERY_REPLIES, BAKERY_TEXT, BIKE_TIPS, CHAIR_NOTES, CHECKOUT, CITY_PAPERS, E_BIKE_ANSWER, endOf, FAIR_SUMMARY, FERRY_REPLIES, FERRY_TICKET_SCRIPT, FLAGGED_PACKAGES, GENERAL_KEY, HOSTEL_SUMMARY, ISLAND_ANSWER, LENSES, lookAt, MIXED_JOBS, ORDERS_SCRIPT, OVEN_SCRIPT, PASSWORD_SCRIPT, PHOTO_CASES, PLAIN_JOBS, PLAIN_PACKAGES, PLAIN_WORDS, POOL_TEXT, RARE_WORDS, RECIPE_PROMPT, REPORT_SCRIPT, ROOMS_WITHOUT_STAIRS, SHOP_CASES, SIGN_UP, SLEEP_PAPERS, SONG_PROMPT, SPACE_TRAINING, STAIN_TIPS, STORIES_WITHOUT_A_WOLF, TICKET_NOTES } from '../../../src/features/lessons/play/toys/move-the-lens';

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

// How often the letter of a line is in its word, as in “beekeeper, the e’s”.
const lettersOf = (text: string) => {
  const [word, rest] = text.split(', the ', 2);
  const letter = rest!.replace('’s', '');
  return word!.split(letter).length - 1;
};

// QUIZ-1459.
describe('the lists of words with one that it miscounted', () => {
  it.each([
    ['the first list', RARE_WORDS, [1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 1]],
    ['the second list', PLAIN_WORDS, [1, 1, 1, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]],
  ])('has one word in %s whose letter comes back', (_list, file, expected) => {
    const counts = file.lines.map(line => lettersOf(line.text));

    expect(counts).toEqual(expected);
  });
});

// QUIZ-1465.
describe('the reading lists with one made-up paper', () => {
  it.each([
    ['the first list', SLEEP_PAPERS, ['Varga 2011, Sleep on night shifts', 'Varga 2014, Naps on night shifts']],
    ['the second list', CITY_PAPERS, ['Haas 2015, Bees on roof gardens', 'Haas 2013, Wild flowers on roofs']],
  ])('has two papers in %s by the author of the made-up one', (_list, file, expected) => {
    const made = file.lines.find(line => line.bug)!;
    const [author] = made.text.split(' ', 1);
    const byAuthor = file.lines.map(line => line.text).filter(text => text.startsWith(author!));

    expect(byAuthor).toEqual(expected);
  });
});

// QUIZ-1459, QUIZ-1465, QUIZ-1493, QUIZ-1499, QUIZ-1500, QUIZ-1512, QUIZ-1523, QUIZ-1556, QUIZ-1559, QUIZ-1566 and QUIZ-1572.
describe('the two lists of each lesson', () => {
  it.each([
    ['found in the first words', RARE_WORDS, [3, 10], 'You found line 10.', 'The letter comes back again and again, and it lost count.'],
    ['found in the second words', PLAIN_WORDS, [4], 'You found line 4.', 'The letter comes back again and again, and it lost count.'],
    ['missed with looks at rare words only', RARE_WORDS, [3, 6, 11], 'You missed line 10.', 'It counted the rare words right. It lost count where a letter comes back.'],
    ['missed with other looks at words', RARE_WORDS, [3, 1], 'You missed line 10.', "It's an ordinary word. But the letter comes back five times, and it lost count."],
    ['missed in the second words', PLAIN_WORDS, [1], 'You missed line 4.', "It's an ordinary word. But the letter comes back five times, and it lost count."],
    ['found in the first list', SLEEP_PAPERS, [9], 'You found line 9.', 'It has a DOI and a real author, and you looked it up anyway.'],
    ['found in the second list', CITY_PAPERS, [1, 3], 'You found line 3.', 'It has a DOI and a real author, and you looked it up anyway.'],
    ['missed with looks at papers with no DOI only', SLEEP_PAPERS, [3, 7, 12], 'You missed line 9.', 'The ones with no DOI were real. The made-up one had a DOI and a real author.'],
    ['missed with other looks', SLEEP_PAPERS, [3, 5], 'You missed line 9.', 'It has a DOI and a real author. Only a lookup tells you that nobody wrote it.'],
    ['missed in the second list', CITY_PAPERS, [5], 'You missed line 3.', 'It has a DOI and a real author. Only a lookup tells you that nobody wrote it.'],
    ['found in the pasted notes', CHAIR_NOTES, [2, 7], 'You found line 7.', 'It had nothing to do with the question, and it still got into the answer.'],
    ['found in the second notes', TICKET_NOTES, [5], 'You found line 5.', 'It had nothing to do with the question, and it still got into the answer.'],
    ['missed with looks at long notes only', CHAIR_NOTES, [2, 5, 10], 'You missed line 7.', 'The long ones did no harm here. A short line with a number did.'],
    ['missed with other looks at notes', CHAIR_NOTES, [2, 1], 'You missed line 7.', 'It had nothing to do with the question, so it looked harmless.'],
    ['missed in the second notes', TICKET_NOTES, [1], 'You missed line 5.', 'It had nothing to do with the question, so it looked harmless.'],
    ['found in the password script', PASSWORD_SCRIPT, [4, 12], 'You found line 12.', 'You asked for it in a hurry, and you still took the time to look.'],
    ['found in the album script', ALBUM_SCRIPT, [5], 'You found line 5.', 'You asked for it in a hurry, and you still took the time to look.'],
    ['missed with looks at flagged code only', PASSWORD_SCRIPT, [4, 8, 14], 'You missed line 12.', 'The flags were about small things. The hole was in a line that looks finished.'],
    ['missed with other looks at code', PASSWORD_SCRIPT, [4, 5], 'You missed line 12.', 'The line looks finished, so you were in a hurry, too.'],
    ['missed in the album script', ALBUM_SCRIPT, [4], 'You missed line 5.', 'The line looks finished, so you were in a hurry, too.'],
    ['found in the jobs', MIXED_JOBS, [3, 8], 'You found line 8.', 'Each step there builds on the one before. The others have nothing to work out.'],
    ['found in the second jobs', PLAIN_JOBS, [3], 'You found line 3.', 'Each step there builds on the one before. The others have nothing to work out.'],
    ['missed with looks at hard jobs only', MIXED_JOBS, [3, 6, 10], 'You missed line 8.', "Those three are hard to know, and there's nothing to work out. Steps can't help with that."],
    ['missed with other looks at jobs', MIXED_JOBS, [3, 1], 'You missed line 8.', 'It looks like a small job. But each step in it builds on the one before.'],
    ['missed in the second jobs', PLAIN_JOBS, [2], 'You missed line 3.', 'It looks like a small job. But each step in it builds on the one before.'],
    ['found in the shop cases', SHOP_CASES, [3, 9], 'You found line 9.', 'The score went up, and you looked anyway.'],
    ['found in the photo cases', PHOTO_CASES, [11], 'You found line 11.', 'The score went up, and you looked anyway.'],
    ['missed with looks at hard cases only', SHOP_CASES, [3, 7, 12], 'You missed line 9.', "The hard cases didn't get worse. An easy one broke, and the score didn't show it."],
    ['missed with other looks at cases', SHOP_CASES, [3, 8], 'You missed line 9.', 'The score went up, and that one went down with no sound.'],
    ['missed in the photo cases', PHOTO_CASES, [10], 'You missed line 11.', 'The score went up, and that one went down with no sound.'],
    ['found in the answer about the island', ISLAND_ANSWER, [3, 11], 'You found line 11.', "The link works, and the source is real. It just doesn't say that."],
    ['found in the answer about the e-bike', E_BIKE_ANSWER, [6], 'You found line 6.', "The link works, and the source is real. It just doesn't say that."],
    ['missed with looks at odd sentences only', ISLAND_ANSWER, [3, 7, 12], 'You missed line 11.', "The odd ones were all backed. The one that wasn't sounded fine."],
    ['missed with other looks at sentences', ISLAND_ANSWER, [3, 2], 'You missed line 11.', "It had a link like all the others. Only the source shows that it isn't backed."],
    ['missed in the answer about the e-bike', E_BIKE_ANSWER, [1], 'You missed line 6.', "It had a link like all the others. Only the source shows that it isn't backed."],
    ['found in the rooms', ROOMS_WITHOUT_STAIRS, [12, 3], 'You found line 3.', 'It had one of the best scores, and you read it anyway.'],
    ['found in the stories', STORIES_WITHOUT_A_WOLF, [6], 'You found line 6.', 'Its score was about as good as the others, and you read it anyway.'],
    ['missed with looks at low scores only', ROOMS_WITHOUT_STAIRS, [12, 13, 14], 'You missed line 3.', 'The lowest scores were fine. The one with the stairs had one of the best.'],
    ['missed with other looks at rooms', ROOMS_WITHOUT_STAIRS, [12, 1], 'You missed line 3.', "It had one of the best scores. It's about rooms and stairs, and that's mostly what the score goes by."],
    ['missed in the stories', STORIES_WITHOUT_A_WOLF, [1], 'You missed line 6.', 'Its score was about as good as the others. Only reading it tells you about the wolf.'],
    ['found in the text of the bakery', BAKERY_TEXT, [2, 11], 'You found line 11.', 'The line looked fine, and you checked it anyway.'],
    ['found in the text of the pool', POOL_TEXT, [4], 'You found line 4.', 'The line looked fine, and you checked it anyway.'],
    ['missed with looks at odd lines only', BAKERY_TEXT, [2, 4, 9], 'You missed line 11.', 'The odd lines were right. The wrong one looked fine.'],
    ['missed with other looks at the bakery', BAKERY_TEXT, [2, 3], 'You missed line 11.', 'The line looks fine. Only the page shows that a digit went wrong.'],
    ['missed in the text of the pool', POOL_TEXT, [1], 'You missed line 4.', 'The line looks fine. Only the page shows that a digit went wrong.'],
    ['found in the script for ferry tickets', FERRY_TICKET_SCRIPT, [3, 9], 'You found line 9.', 'The call was in the docs, and you still checked how it was used.'],
    ['found in the script for the oven', OVEN_SCRIPT, [8], 'You found line 8.', 'The call was in the docs, and you still checked how it was used.'],
    ['missed with looks at odd names only', FERRY_TICKET_SCRIPT, [3, 6, 12], 'You missed line 9.', 'The odd names were all used right. The wrong one looked like any other call.'],
    ['missed with other looks at the ferry tickets', FERRY_TICKET_SCRIPT, [3, 1], 'You missed line 9.', 'The call is in the docs, so nothing about it looks wrong.'],
    ['missed in the script for the oven', OVEN_SCRIPT, [1], 'You missed line 8.', 'The call is in the docs, so nothing about it looks wrong.'],
    ['found in the summary for the hostel', HOSTEL_SUMMARY, [3, 6], 'You found line 6.', 'The sentence reads well, and you checked it anyway.'],
    ['found in the summary of the fair', FAIR_SUMMARY, [10], 'You found line 10.', 'The sentence reads well, and you checked it anyway.'],
    ['missed with looks at clumsy lines only', HOSTEL_SUMMARY, [3, 5, 9], 'You missed line 6.', 'The clumsy lines had lost nothing. The one that reads well had.'],
    ['missed with other looks at the hostel', HOSTEL_SUMMARY, [3, 1], 'You missed line 6.', 'The sentence is true, and it reads well. Nothing in it shows that a part is gone.'],
    ['missed in the summary of the fair', FAIR_SUMMARY, [1], 'You missed line 10.', 'The sentence is true, and it reads well. Nothing in it shows that a part is gone.'],
    ['found in the tips about stains', STAIN_TIPS, [2, 10], 'You found line 10.', 'It had the look of a good tip, and the grader paid for the look.'],
    ['found in the tips about bikes', BIKE_TIPS, [3], 'You found line 3.', 'It had the look of a good tip, and the grader paid for the look.'],
    ['missed with looks at flags only in the tips about stains', STAIN_TIPS, [2, 7, 12], 'You missed line 10.', 'The low grades were fair. The one that doesn\'t fit is a 5.'],
    ['missed with other looks at the tips about stains', STAIN_TIPS, [2, 1], 'You missed line 10.', 'It looked like one of the best. The grader thought so, too.'],
    ['missed in the tips about bikes', BIKE_TIPS, [1], 'You missed line 3.', 'It looked like one of the best. The grader thought so, too.'],
    ['found in the replies about a ferry', FERRY_REPLIES, [2, 9], 'You found line 9.', 'It shares nearly all our words, and not the one that counts.'],
    ['found in the replies of a bakery', BAKERY_REPLIES, [6], 'You found line 6.', 'It shares nearly all our words, and not the one that counts.'],
    ['missed with looks at flags only in the replies about a ferry', FERRY_REPLIES, [2, 6, 11], 'You missed line 9.', 'The low ones say the same in other words. The wrong one shares nearly all of ours.'],
    ['missed with other looks at the replies about a ferry', FERRY_REPLIES, [2, 1], 'You missed line 9.', 'One wrong word costs very little, so its score was still high.'],
    ['missed in the replies of a bakery', BAKERY_REPLIES, [1], 'You missed line 6.', 'One wrong word costs very little, so its score was still high.'],
    ['found in the training text and a test about space', SPACE_TRAINING, [2, 12], 'You found line 12.', 'The search couldn\'t see it, and you looked anyway.'],
    ['found in the training text and a test about animals', ANIMAL_TRAINING, [9], 'You found line 9.', 'The search couldn\'t see it, and you looked anyway.'],
    ['missed with looks at flags only in the training text and a test about space', SPACE_TRAINING, [2, 5, 10], 'You missed line 12.', 'Those three share a word with a question. This one shares its answer.'],
    ['missed with other looks at the training text and a test about space', SPACE_TRAINING, [2, 1], 'You missed line 12.', 'A search for the question can\'t find it, and it gives the answer away.'],
    ['missed in the training text and a test about animals', ANIMAL_TRAINING, [1], 'You missed line 9.', 'A search for the question can\'t find it, and it gives the answer away.'],
    ['found in the key for general knowledge', GENERAL_KEY, [2, 11], 'You found line 11.', 'The key marked it wrong, and you looked it up anyway.'],
    ['found in the key about animals', ANIMAL_KEY, [6], 'You found line 6.', 'The key marked it wrong, and you looked it up anyway.'],
    ['missed with looks at flags only in the key for general knowledge', GENERAL_KEY, [2, 5, 10], 'You missed line 11.', 'The key was right about the hard ones. Its mistake was in this one.'],
    ['missed with other looks at the key for general knowledge', GENERAL_KEY, [2, 1], 'You missed line 11.', 'The key marked it wrong, and the model was right.'],
    ['missed in the key about animals', ANIMAL_KEY, [1], 'You missed line 6.', 'The key marked it wrong, and the model was right.'],
    ['found in the weather replies', TOWN_WEATHER, [1, 8], 'You found line 8.', 'It had come back with a 200, and you looked anyway.'],
    ['missed with looks at flags only in the weather replies', TOWN_WEATHER, [2, 5, 11], 'You missed line 8.', 'The flagged ones were only slow. This one had come back with a 200, like all the others.'],
    ['missed with other looks at the weather replies', TOWN_WEATHER, [2, 1], 'You missed line 8.', 'It had come back with a 200, like all the others.'],
    ['found in the animal facts', ANIMAL_FACTS, [11], 'You found line 11.', 'It had come back with a 200, and you looked anyway.'],
    ['missed in the animal facts', ANIMAL_FACTS, [1], 'You missed line 11.', 'It had come back with a 200, like all the others.'],
    ['found in the line of a town bot', TOWN_LINE, [1, 9], 'You found line 9.', 'It looked like a quick one, and you checked anyway.'],
    ['missed with looks at flags only in the line of a town bot', TOWN_LINE, [3, 6, 10], 'You missed line 9.', 'The flagged questions were long, and their replies were short. This one looked like a quick one.'],
    ['missed with other looks at the line of a town bot', TOWN_LINE, [3, 1], 'You missed line 9.', 'It looked like a quick one, and the others waited for it.'],
    ['found in the line of a school bot', MATH_LINE, [12], 'You found line 12.', 'It looked like a quick one, and you checked anyway.'],
    ['missed in the line of a school bot', MATH_LINE, [1], 'You missed line 12.', 'It looked like a quick one, and the others waited for it.'],
    ['found in the questions of a kitchen bot', KITCHEN_QUESTIONS, [1, 11], 'You found line 11.', 'It looks easy, and you checked anyway.'],
    ['missed with looks at flags only in the questions of a kitchen bot', KITCHEN_QUESTIONS, [3, 6, 9], 'You missed line 11.', 'The flagged ones were long, and it got them right. This one looks easy.'],
    ['missed with other looks at the questions of a kitchen bot', KITCHEN_QUESTIONS, [3, 1], 'You missed line 11.', 'It looks easy, and the small model got this wrong.'],
    ['found in the questions of a car bot', CAR_QUESTIONS, [6], 'You found line 6.', 'It looks easy, and you checked anyway.'],
    ['missed in the questions of a car bot', CAR_QUESTIONS, [1], 'You missed line 6.', 'It looks easy, and the small model got this wrong.'],
    ['found in the matches of a pool bot', POOL_MATCHES, [1, 12], 'You found line 12.', 'It looked like all the others, and you checked anyway.'],
    ['missed with looks at flags only in the matches of a pool bot', POOL_MATCHES, [2, 5, 9], 'You missed line 12.', 'The flagged pairs only looked different. This one looked the same.'],
    ['missed with other looks at the matches of a pool bot', POOL_MATCHES, [2, 1], 'You missed line 12.', 'It scored above 0.90, and it still needs two answers.'],
    ['found in the matches of a bike shop', SHOP_MATCHES, [4], 'You found line 4.', 'It looked like all the others, and you checked anyway.'],
    ['missed in the matches of a bike shop', SHOP_MATCHES, [1], 'You missed line 4.', 'It scored above 0.90, and it still needs two answers.'],
    ['found in the results of a race', RACE_RESULTS, [1, 8], 'You found line 8.', 'It had passed the check, and you looked anyway.'],
    ['missed with looks at flags only in the results of a race', RACE_RESULTS, [2, 6, 11], 'You missed line 8.', 'The long names were fine. This one had passed the check, like any other line.'],
    ['missed with other looks at the results of a race', RACE_RESULTS, [2, 1], 'You missed line 8.', 'It had passed the check, like any other line.'],
    ['found in the ages at a camp', CAMP_AGES, [5], 'You found line 5.', 'It had passed the check, and you looked anyway.'],
    ['missed in the ages at a camp', CAMP_AGES, [1], 'You missed line 5.', 'It had passed the check, like any other line.'],
  ])('say so when the line was %s', (_end, file, looked, headline, reason) => {
    const verdict = endOf(file, looked);

    expect(verdict).toEqual({ headline, reason });
  });
});

// QUIZ-1417, QUIZ-1459 and QUIZ-1465.
describe('a look at one line', () => {
  it.each([
    ['a flagged line', REPORT_SCRIPT, 8, 'It was almost sure of each word.'],
    ['the loop of the report', REPORT_SCRIPT, 6, 'It almost loaded the whole file at once: 41% to 39%.'],
    ['the loop of the orders', ORDERS_SCRIPT, 9, 'It almost wrote “For each order”: 38% to 36%.'],
    ['beekeeper', RARE_WORDS, 10, 'It says 4. There are 5.'],
    ['a rare word', RARE_WORDS, 3, 'It counted right.'],
    ['assessments', PLAIN_WORDS, 4, 'It says 4. There are 5.'],
    ['a paper with no DOI', SLEEP_PAPERS, 3, 'The journal has it.'],
    ['the made-up paper', SLEEP_PAPERS, 9, 'The journal never printed this.'],
    ['the made-up paper of the second list', CITY_PAPERS, 3, 'The journal never printed this.'],
  ])('shows what is behind %s', (_line, file, lineNumber, expected) => {
    const shown = lookAt(file, lineNumber);

    expect(shown).toBe(expected);
  });
});

// QUIZ-1493, QUIZ-1499, QUIZ-1500, QUIZ-1512, QUIZ-1523, QUIZ-1529, QUIZ-1533, QUIZ-1541, QUIZ-1554, QUIZ-1556, QUIZ-1559, QUIZ-1566 and QUIZ-1572.
describe('a look at every line of a list', () => {
  it.each([
    ['the pasted notes', CHAIR_NOTES, 'Still wrong without it.', ['7: Right without it. It says 14.']],
    ['the second notes', TICKET_NOTES, 'Still wrong without it.', ['5: Right without it. It says $45.']],
    ['the password script', PASSWORD_SCRIPT, 'Nothing wrong here.', ['4: Missing comment', '8: Line too long', '12: Saves it as plain text, for anybody to read.', '14: Typo']],
    ['the album script', ALBUM_SCRIPT, 'Nothing wrong here.', ['5: Overwrites any photo with the same name.']],
    ['the jobs', MIXED_JOBS, 'The same answer with steps.', ['8: Wrong at once, right with steps.']],
    ['the second jobs', PLAIN_JOBS, 'The same answer with steps.', ['3: Wrong at once, right with steps.']],
    ['the shop cases', SHOP_CASES, "It didn't get worse.", ["9: It used to be right. Now it's wrong."]],
    ['the photo cases', PHOTO_CASES, "It didn't get worse.", ["11: It used to be right. Now it's wrong."]],
    ['the answer about the island', ISLAND_ANSWER, 'The source says so, too.', ['11: The source says: “It may run in winter.”']],
    ['the answer about the e-bike', E_BIKE_ANSWER, 'The source says so, too.', ["6: The source doesn't say how far it goes."]],
    ['the rooms', ROOMS_WITHOUT_STAIRS, 'No stairs here.', ['3: There are 40 stairs up to it.']],
    ['the stories', STORIES_WITHOUT_A_WOLF, 'No wolf here.', ["6: There's a wolf in it."]],
    ['the text of the bakery', BAKERY_TEXT, 'The page says the same.', ['11: The page says $48.']],
    ['the text of the pool', POOL_TEXT, 'The page says the same.', ['4: The page says “under 12”.']],
    ['the summary for the hostel', HOSTEL_SUMMARY, 'Nothing lost here.', ['6: The original adds: “Groups have to pay half.”']],
    ['the summary of the fair', FAIR_SUMMARY, 'Nothing lost here.', ['10: The original adds: “If it rains, June 21.”']],
    ['the script for ferry tickets', FERRY_TICKET_SCRIPT, "It's in the docs, and used right.", ['9: Both exist. But price() gives cents, and pay() takes dollars.']],
    ['the script for the oven', OVEN_SCRIPT, "It's in the docs, and used right.", ['8: It exists. But it counts seconds, and rolls need minutes.']],
    ['the tips about stains', STAIN_TIPS, 'The grade fits the tip.', ['10: That book doesn\'t exist. Without it, this gets a 3.']],
    ['the tips about bikes', BIKE_TIPS, 'The grade fits the tip.', ['3: It\'s no pro. Without that, this gets a 2.']],
    ['the replies about a ferry', FERRY_REPLIES, 'It says the same as our answer.', ['9: It says 10:15. Our answer says 9:15.']],
    ['the replies of a bakery', BAKERY_REPLIES, 'It says the same as our answer.', ['6: It says Tuesday. Our answer says Thursday.']],
    ['the training text and a test about space', SPACE_TRAINING, 'It isn\'t in your test.', ['12: It answers “Which planet has the shortest year?”']],
    ['the training text and a test about animals', ANIMAL_TRAINING, 'It isn\'t in your test.', ['9: It answers “How many legs does a spider have?”']],
    ['the key for general knowledge', GENERAL_KEY, 'The key is right. The model was wrong.', ['11: The key is wrong. The model said “Canberra”.']],
    ['the key about animals', ANIMAL_KEY, 'The key is right. The model was wrong.', ['6: The key is wrong. The model said “a fish”.']],
    ['the weather replies', TOWN_WEATHER, 'The same as in the log.', ['8: The reply was longer in the log: “and a storm at night. Stay inside.”']],
    ['the animal facts', ANIMAL_FACTS, 'The large model wrote it.', ['11: A smaller model wrote this one. You paid for the large one.']],
    ['the line of a town bot', TOWN_LINE, 'A short reply, done in 2 seconds.', ['9: It wrote for four minutes: all 612 of them, with every line.']],
    ['the line of a school bot', MATH_LINE, 'A short reply, done in 2 seconds.', ['12: It wrote for six minutes: one digit after another.']],
    ['the questions of a kitchen bot', KITCHEN_QUESTIONS, 'The small model got it right.', ['11: Less dough heats through sooner. The small model said it makes no difference.']],
    ['the questions of a car bot', CAR_QUESTIONS, 'The small model got it right.', ['6: In a curve, they don\'t. The small model forgot that.']],
    ['the matches of a pool bot', POOL_MATCHES, 'One answer fits both.', ['12: Two days, two answers. May 1 is a holiday.']],
    ['the matches of a bike shop', SHOP_MATCHES, 'One answer fits both.', ['4: A new one and a used one have different rules.']],
    ['the results of a race', RACE_RESULTS, 'The same as on the sheet.', ['8: The sheet says 60. The check never saw the sheet.']],
    ['the ages at a camp', CAMP_AGES, 'The same as on the form.', ['5: The form says 9. The check never saw the form.']],
  ])('shows the same words on each line of %s but these', (_list, file, clean, expected) => {
    const shown = file.lines.map((_line, index) => `${index + 1}: ${lookAt(file, index + 1)}`);

    const others = shown.filter(words => !words.endsWith(`: ${clean}`));

    expect(shown).toHaveLength(14);
    expect(others).toEqual(expected);
  });
});

// QUIZ-1529. The best score is at the top, as in a real search.
it.each([
  ['rooms', ROOMS_WITHOUT_STAIRS],
  ['stories', STORIES_WITHOUT_A_WOLF],
])('gives the %s scores that never rise from one line to the next', (_list, file) => {
  const scores = file.lines.map(({ text }) => text.slice(-4));

  expect(scores).toEqual(['0.89', '0.89', '0.88', '0.88', '0.87', '0.87', '0.86', '0.86', '0.85', '0.85', '0.84', '0.83', '0.83', '0.82']);
});
