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

/**
The words and lines of the toy, by the id of the lesson that plays it.
*/
export const LENSES: Record<string, Lens> = {
  'packages-that-do-not-exist': { first: FLAGGED_PACKAGES, second: PLAIN_PACKAGES, secondButton: 'Try another list' },
  'starting-from-an-ai-review': { first: CHECKOUT, second: SIGN_UP, secondButton: 'Try it without the flags' },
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
