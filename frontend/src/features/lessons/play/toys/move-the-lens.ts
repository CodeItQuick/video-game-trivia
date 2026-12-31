/**
QUIZ-1417. Two made-up files for the toy that looks past the lines an AI flagged. Each has
one bug, and no flag points at it. Lines are numbered from 1, as the player sees them.
*/
export type FileLine = { text: string; flag?: string; bug?: string };
export type CodeFile = readonly FileLine[];

export const LOOKS = 5;

export const CHECKOUT: CodeFile = [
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
];

export const SIGN_UP: CodeFile = [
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
];

export const bugLineOf = (file: CodeFile) => file.findIndex(line => line.bug) + 1;

export const flaggedLinesOf = (file: CodeFile) =>
  file.flatMap((line, index) => (line.flag ? index + 1 : []));

/**
What the magnifying glass shows on a line.
*/
export function lookAt(file: CodeFile, lineNumber: number): string {
  const line = file[lineNumber - 1];
  return line?.bug ?? line?.flag ?? 'Nothing wrong here.';
}

/**
The verdict on the lines that the player looked at.
*/
export function endOf(file: CodeFile, looked: readonly number[]): { headline: string; reason: string } {
  const bugLine = bugLineOf(file);
  if (looked.includes(bugLine)) {
    return { headline: `You found line ${bugLine}.`, reason: 'Nobody flagged it, and you looked anyway.' };
  }

  const headline = `You missed line ${bugLine}.`;
  const flagged = flaggedLinesOf(file);
  if (flagged.length === 0) {
    return { headline, reason: 'No flags this time. Ask of each line what happens when it goes wrong.' };
  }
  const hasStayedOnFlags = looked.every(lineNumber => flagged.includes(lineNumber));
  return {
    headline,
    reason: hasStayedOnFlags
      ? 'The flags told you where to look, so you stopped looking anywhere else.'
      : 'You looked past the flags, but not at this one.',
  };
}
