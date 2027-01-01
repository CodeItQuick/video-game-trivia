/**
QUIZ-1417. Two made-up files for the toy that looks past the lines an AI flagged. Each has
one bug, and no flag points at it. Lines are numbered from 1, as the player sees them.
QUIZ-1436 plays it with two lists of packages, where the bug is a package that doesn't exist.
*/
export type FileLine = { text: string; flag?: string; bug?: string };
export type LensFile = {
  /**
  What a screen reader calls the lines.
  */
  name: string;
  lines: readonly FileLine[];
  question: string;
  lead: string;
  /**
  What the glass shows on a line with no bug.
  */
  clean: string;
  /**
  The glass shows `clean` on a flagged line too, because its flag means nothing.
  */
  isFlagEmpty?: boolean;
  found: string;
  missed: string;
  /**
  For a player who looked at flagged lines only.
  */
  missedOnFlags?: string;
  endButton: string;
};
export type Lens = { first: LensFile; second: LensFile; secondButton: string };

export const LOOKS = 5;

export const CHECKOUT: LensFile = {
  name: 'The file',
  question: 'Can this file go out?',
  lead: 'The AI flagged three lines. You have time to look at five.',
  clean: 'Nothing wrong here.',
  found: 'Nobody flagged it, and you looked anyway.',
  missed: 'You looked past the flags, but not at this one.',
  missedOnFlags: 'The flags told you where to look, so you stopped looking anywhere else.',
  endButton: 'Merge it',
  lines: [
    { text: 'Read the cart' },
    { text: 'Rename the total', flag: 'Name too long' },
    { text: 'Look up the customer' },
    { text: 'Work out the tax', flag: 'Missing comment' },
    { text: 'Add the shipping cost' },
    { text: 'Show the total' },
    { text: 'Wait for the Pay button' },
    { text: 'Charge the card', bug: 'Charges the card twice if the page reloads' },
    { text: 'Save the order' },
    { text: 'Send the receipt' },
    { text: 'Empty the cart' },
    { text: 'Show “Thank you”' },
    { text: 'Import the date tools', flag: 'Unused import' },
    { text: 'Log the sale' },
  ],
};

export const SIGN_UP: LensFile = {
  name: 'The file',
  question: 'Can this file go out?',
  lead: 'No flags this time. You have time to look at five lines.',
  clean: 'Nothing wrong here.',
  found: 'Nobody flagged it, and you looked anyway.',
  missed: 'No flags this time. Ask of each line what happens when it goes wrong.',
  endButton: 'Merge it',
  lines: [
    { text: 'Read the form' },
    { text: 'Trim the name' },
    { text: 'Check that the email has an @' },
    { text: 'Look for an account with that email' },
    { text: 'Scramble the password' },
    { text: 'Create the account' },
    { text: 'Send the welcome email' },
    { text: 'Add them to the newsletter' },
    { text: 'Count today\'s sign-ups' },
    { text: 'Set the language' },
    { text: 'Log the whole form', bug: 'Writes each password into the log' },
    { text: 'Open the first page' },
    { text: 'Show the tour' },
    { text: 'Close the form' },
  ],
};

// Nobody had published the made-up name of either list on PyPI on 2027-01-01.
export const FLAGGED_PACKAGES: LensFile = {
  name: 'The list',
  question: 'Can you install all of these?',
  lead: 'The AI picked 14 packages, and a teammate flagged three odd names. You have time to look up five.',
  clean: 'It\'s on PyPI.',
  isFlagEmpty: true,
  found: 'It sounds as real as the others, and you looked it up anyway.',
  missed: 'It sounds as real as the others. Only a lookup tells you if it exists.',
  missedOnFlags: 'The odd names were real. The made-up one sounded fine.',
  endButton: 'Install them',
  lines: [
    { text: 'requests' },
    { text: 'flask' },
    { text: 'tqdm', flag: 'Odd name' },
    { text: 'pillow' },
    { text: 'attrs', flag: 'Odd name' },
    { text: 'click' },
    { text: 'reportlab' },
    { text: 'pyyaml' },
    { text: 'invoice-table-reader', bug: 'Nobody has published this.' },
    { text: 'rich' },
    { text: 'jinja2' },
    { text: 'beautifulsoup4', flag: 'Odd name' },
    { text: 'openpyxl' },
    { text: 'python-dateutil' },
  ],
};

export const PLAIN_PACKAGES: LensFile = {
  name: 'The list',
  question: 'Can you install all of these?',
  lead: 'No flags this time. You have time to look up five.',
  clean: 'It\'s on PyPI.',
  found: 'It sounds as real as the others, and you looked it up anyway.',
  missed: 'It sounds as real as the others. Only a lookup tells you if it exists.',
  endButton: 'Install them',
  lines: [
    { text: 'numpy' },
    { text: 'pandas' },
    { text: 'httpx' },
    { text: 'pydantic' },
    { text: 'excel-sheet-merge', bug: 'Nobody has published this.' },
    { text: 'sqlalchemy' },
    { text: 'redis' },
    { text: 'pytest' },
    { text: 'celery' },
    { text: 'uvicorn' },
    { text: 'scipy' },
    { text: 'boto3' },
    { text: 'matplotlib' },
    { text: 'psycopg2' },
  ],
};

// QUIZ-1454. Two scripts that the AI wrote. The "bug" is the line where it almost went another way.
export const REPORT_SCRIPT: LensFile = {
  name: 'The script',
  question: 'Was it sure of all this?',
  lead: 'The AI wrote this script. A teammate flagged three lines that look hard. You have time to look at five.',
  clean: 'It was almost sure of each word.',
  isFlagEmpty: true,
  found: 'The loop starts here. It had two good ways to go on, and it picked one.',
  missed: 'The loop starts here. It had two good ways to go on, and nothing in the script shows it.',
  missedOnFlags: 'Those lines look hard, but it hardly had a choice there. Where the loop starts, it had two.',
  endButton: 'Stop looking',
  lines: [
    { text: 'Take the name of the file' },
    { text: 'Open the file' },
    { text: 'Make an empty list' },
    { text: 'Set the total to zero' },
    { text: 'Skip the first line' },
    { text: 'For each line in the file', bug: 'It almost loaded the whole file at once: 41% to 39%.' },
    { text: 'Cut the line at the commas' },
    { text: 'Turn the price into a number', flag: 'Looks hard' },
    { text: 'Add the price to the total' },
    { text: 'Put the line in the list' },
    { text: 'Close the file' },
    { text: 'Round to two decimals', flag: 'Looks hard' },
    { text: 'Sort the list by date', flag: 'Looks hard' },
    { text: 'Show the total' },
  ],
};

export const ORDERS_SCRIPT: LensFile = {
  name: 'The script',
  question: 'Was it sure of all this?',
  lead: 'No flags this time. You have time to look at five.',
  clean: 'It was almost sure of each word.',
  found: 'The loop starts here. It had two good ways to go on, and it picked one.',
  missed: 'The loop starts here. It had two good ways to go on, and nothing in the script shows it.',
  endButton: 'Stop looking',
  lines: [
    { text: 'Take the list of orders' },
    { text: 'Copy the list' },
    { text: 'Look up today\'s date' },
    { text: 'Set the count to zero' },
    { text: 'Open a new report' },
    { text: 'Write the title' },
    { text: 'Write the date' },
    { text: 'Leave a line empty' },
    { text: 'While there are orders left', bug: 'It almost wrote “For each order”: 38% to 36%.' },
    { text: 'Take the first order' },
    { text: 'Write down its number' },
    { text: 'Add one to the count' },
    { text: 'Write the count' },
    { text: 'Save the report' },
  ],
};

// QUIZ-1445. Two prompts that somebody tidied. The "bug" is the line with a space that wasn't there last week.
export const RECIPE_PROMPT: LensFile = {
  name: 'The prompt',
  question: 'What changed in this prompt?',
  lead: 'Same words as last week, but now it calls a soup a dessert. A teammate flagged three lines. You have time to look at five.',
  clean: 'Same as last week.',
  isFlagEmpty: true,
  found: 'The words hadn\'t changed, and you looked anyway.',
  missed: 'The words hadn\'t changed, so it looked fine. The extra space was enough.',
  missedOnFlags: 'The odd lines were always like that. The new space was on a line that looked fine.',
  endButton: 'Stop looking',
  lines: [
    { text: 'You sort recipes.' },
    { text: 'Read the recipe below.' },
    { text: 'Pick one group.' },
    { text: 'GROUPS = soup, main, dessert', flag: 'Looks odd' },
    { text: 'Stir-fries are mains.' },
    { text: 'Salads are mains too.' },
    { text: 'N.B. ignore the photo', flag: 'Looks odd' },
    { text: 'Smoothies are desserts.' },
    { text: 'Answer with the group only.' },
    { text: 'Don\'t explain your choice.' },
    { text: 'Not sure? Pick main!!', flag: 'Looks odd' },
    { text: 'The recipe starts here:' },
    { text: '{recipe}' },
    { text: 'Group:', bug: 'There\'s a space at the end now.' },
  ],
};

export const SONG_PROMPT: LensFile = {
  name: 'The prompt',
  question: 'What changed in this prompt?',
  lead: 'No flags this time. It calls a happy song sad now. You have time to look at five.',
  clean: 'Same as last week.',
  found: 'The words hadn\'t changed, and you looked anyway.',
  missed: 'The words hadn\'t changed, so it looked fine. The extra space was enough.',
  endButton: 'Stop looking',
  lines: [
    { text: 'You sort songs by mood.' },
    { text: 'Read the lyrics below.' },
    { text: 'Moods: happy, sad, angry.' },
    { text: 'Pick one mood.' },
    { text: 'Ignore the title.' },
    { text: 'Ignore the name of the band.', bug: 'There are two spaces here now.' },
    { text: 'Love songs can be sad.' },
    { text: 'Skip a chorus that repeats.' },
    { text: 'Don\'t quote the lyrics.' },
    { text: 'Don\'t explain your choice.' },
    { text: 'Use small letters.' },
    { text: 'The lyrics start here:' },
    { text: '{lyrics}' },
    { text: 'Mood:' },
  ],
};

// QUIZ-1459. Two lists of words, and the "bug" is the one with a letter that comes back. In every other word the letter comes once.
export const RARE_WORDS: LensFile = {
  name: 'The list',
  question: 'Which one did it miscount?',
  lead: 'You typed each word with a space between its letters. A teammate flagged three rare words. You have time to check five.',
  clean: 'It counted right.',
  isFlagEmpty: true,
  found: 'The letter comes back again and again, and it lost count.',
  missed: 'It\'s an ordinary word. But the letter comes back five times, and it lost count.',
  missedOnFlags: 'It counted the rare words right. It lost count where a letter comes back.',
  endButton: 'Stop looking',
  lines: [
    { text: 'garden, the d’s' },
    { text: 'market, the k’s' },
    { text: 'zephyr, the z’s', flag: 'Rare word' },
    { text: 'planet, the p’s' },
    { text: 'lemon, the l’s' },
    { text: 'quixotic, the o’s', flag: 'Rare word' },
    { text: 'basket, the b’s' },
    { text: 'forest, the f’s' },
    { text: 'candle, the c’s' },
    { text: 'beekeeper, the e’s', bug: 'It says 4. There are 5.' },
    { text: 'gherkin, the k’s', flag: 'Rare word' },
    { text: 'north, the t’s' },
    { text: 'doctor, the d’s' },
    { text: 'winter, the w’s' },
  ],
};

export const PLAIN_WORDS: LensFile = {
  name: 'The list',
  question: 'Which one did it miscount?',
  lead: 'No flags this time. You have time to check five.',
  clean: 'It counted right.',
  found: 'The letter comes back again and again, and it lost count.',
  missed: 'It\'s an ordinary word. But the letter comes back five times, and it lost count.',
  endButton: 'Stop looking',
  lines: [
    { text: 'kitchen, the k’s' },
    { text: 'orange, the g’s' },
    { text: 'purple, the l’s' },
    { text: 'assessments, the s’s', bug: 'It says 4. There are 5.' },
    { text: 'silver, the v’s' },
    { text: 'button, the b’s' },
    { text: 'castle, the c’s' },
    { text: 'monday, the m’s' },
    { text: 'island, the d’s' },
    { text: 'rocket, the k’s' },
    { text: 'pencil, the n’s' },
    { text: 'yellow, the y’s' },
    { text: 'tunnel, the t’s' },
    { text: 'blanket, the b’s' },
  ],
};

// QUIZ-1465. All papers and authors are made up. The "bug" is the paper that nobody wrote, by an author with another paper on the list.
export const SLEEP_PAPERS: LensFile = {
  name: 'The list',
  question: 'Are all of these real?',
  lead: 'Eleven of these papers have a DOI. A teammate flagged the three that don\'t. You have time to look up five.',
  clean: 'The journal has it.',
  isFlagEmpty: true,
  found: 'It has a DOI and a real author, and you looked it up anyway.',
  missed: 'It has a DOI and a real author. Only a lookup tells you that nobody wrote it.',
  missedOnFlags: 'The ones with no DOI were real. The made-up one had a DOI and a real author.',
  endButton: 'Hand it out',
  lines: [
    { text: 'Abara 2009, Light and sleep' },
    { text: 'Lindqvist 2016, Coffee after lunch' },
    { text: 'Moreau 2004, Our dreams', flag: 'No DOI' },
    { text: 'Tanaka 2013, Naps at work' },
    { text: 'Varga 2011, Sleep on night shifts' },
    { text: 'Osei 2018, Phones in the bedroom' },
    { text: 'Brandt 1998, Why we yawn', flag: 'No DOI' },
    { text: 'Rossi 2015, Noise and sleep' },
    { text: 'Varga 2014, Naps on night shifts', bug: 'The journal never printed this.' },
    { text: 'Dubois 2010, Sleep and memory' },
    { text: 'Yilmaz 2017, Teenagers and mornings' },
    { text: 'Keller 2001, Snoring and work', flag: 'No DOI' },
    { text: 'Santos 2012, Warm rooms and sleep' },
    { text: 'Novak 2019, Sleep on long trips' },
  ],
};

export const CITY_PAPERS: LensFile = {
  name: 'The list',
  question: 'Are all of these real?',
  lead: 'All of them have a DOI this time. You have time to look up five.',
  clean: 'The journal has it.',
  found: 'It has a DOI and a real author, and you looked it up anyway.',
  missed: 'It has a DOI and a real author. Only a lookup tells you that nobody wrote it.',
  endButton: 'Hand it out',
  lines: [
    { text: 'Costa 2012, Bees in the city' },
    { text: 'Okoro 2018, Roof gardens and rain' },
    { text: 'Haas 2015, Bees on roof gardens', bug: 'The journal never printed this.' },
    { text: 'Petrov 2007, Trees along busy roads' },
    { text: 'Haas 2013, Wild flowers on roofs' },
    { text: 'Silva 2019, Birds and street lights' },
    { text: 'Novak 2010, Moss on north walls' },
    { text: 'Adeyemi 2016, Ponds in small parks' },
    { text: 'Larsen 2014, Foxes at night' },
    { text: 'Kim 2017, Shade in school yards' },
    { text: 'Weber 2009, Worms in city soil' },
    { text: 'Rahman 2011, Street trees and heat' },
    { text: 'Ivanova 2015, Hedgehogs in gardens' },
    { text: 'Moreno 2018, Bats under bridges' },
  ],
};

/**
The words and lines of the toy, by the id of the lesson that plays it.
*/
export const LENSES: Record<string, Lens> = {
  'choosing-each-token': { first: REPORT_SCRIPT, second: ORDERS_SCRIPT, secondButton: 'Try another script' },
  'how-much-format-moves-a-model': { first: RECIPE_PROMPT, second: SONG_PROMPT, secondButton: 'Try another prompt' },
  'packages-that-do-not-exist': { first: FLAGGED_PACKAGES, second: PLAIN_PACKAGES, secondButton: 'Try another list' },
  'starting-from-an-ai-review': { first: CHECKOUT, second: SIGN_UP, secondButton: 'Try it without the flags' },
  'how-text-becomes-tokens': { first: RARE_WORDS, second: PLAIN_WORDS, secondButton: 'Try another list' },
  'references-that-do-not-exist': { first: SLEEP_PAPERS, second: CITY_PAPERS, secondButton: 'Try another list' },
};

export const bugLineOf = ({ lines }: LensFile) => lines.findIndex(line => line.bug) + 1;

export const flaggedLinesOf = ({ lines }: LensFile) =>
  lines.flatMap((line, index) => (line.flag ? index + 1 : []));

/**
What the magnifying glass shows on a line.
*/
export function lookAt(file: LensFile, lineNumber: number): string {
  const line = file.lines[lineNumber - 1];
  const flag = file.isFlagEmpty ? undefined : line?.flag;
  return line?.bug ?? flag ?? file.clean;
}

/**
The verdict on the lines that the player looked at.
*/
export function endOf(file: LensFile, looked: readonly number[]): { headline: string; reason: string } {
  const bugLine = bugLineOf(file);
  if (looked.includes(bugLine)) {
    return { headline: `You found line ${bugLine}.`, reason: file.found };
  }

  const flagged = flaggedLinesOf(file);
  const hasStayedOnFlags = looked.every(lineNumber => flagged.includes(lineNumber));
  return {
    headline: `You missed line ${bugLine}.`,
    reason: (hasStayedOnFlags ? file.missedOnFlags : undefined) ?? file.missed,
  };
}
