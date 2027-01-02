/**
QUIZ-1417. Two made-up files for the toy that looks past the lines an AI flagged. Each has
one bug, and no flag points at it. Lines are numbered from 1, as the player sees them.
QUIZ-1436 plays it with two lists of packages, where the bug is a package that doesn't exist.
*/
// `lang` is for a line that isn't in English, so that a screen reader says it right.
export type FileLine = { text: string; lang?: string; flag?: string; bug?: string };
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

// QUIZ-1493. Things that somebody pasted in with a question. The "bug" is the one whose number got into the answer.
export const CHAIR_NOTES: LensFile = {
  name: 'What you pasted',
  question: 'What threw it off?',
  lead: 'You asked how many chairs 12 guests and 2 speakers need. It says 20. Take out one thing and ask again. You have time for five.',
  clean: 'Still wrong without it.',
  isFlagEmpty: true,
  found: 'It had nothing to do with the question, and it still got into the answer.',
  missed: 'It had nothing to do with the question, so it looked harmless.',
  missedOnFlags: 'The long ones did no harm here. A short line with a number did.',
  endButton: 'Stop looking',
  lines: [
    { text: 'The caretaker\'s phone number' },
    { text: 'Monday\'s minutes, 9 pages', flag: 'Very long' },
    { text: 'The lunch menu' },
    { text: 'The Wi-Fi password' },
    { text: 'The house rules, 14 pages', flag: 'Very long' },
    { text: 'A joke from Ben' },
    { text: 'Parking: 6 spaces left', bug: 'Right without it. It says 14.' },
    { text: 'The bus timetable' },
    { text: 'The recycling calendar' },
    { text: 'The fire drill plan, 11 pages', flag: 'Very long' },
    { text: 'Last year\'s thank-you note' },
    { text: 'The cleaning hours' },
    { text: 'The logo, in words' },
    { text: 'An old birthday card' },
  ],
};

export const TICKET_NOTES: LensFile = {
  name: 'What you pasted',
  question: 'What threw it off?',
  lead: 'You asked what three tickets at $15 cost. It says $52. Nothing is very long this time. You have time for five.',
  clean: 'Still wrong without it.',
  found: 'It had nothing to do with the question, and it still got into the answer.',
  missed: 'It had nothing to do with the question, so it looked harmless.',
  endButton: 'Stop looking',
  lines: [
    { text: 'What the film is about' },
    { text: 'The snacks at the bar' },
    { text: 'The life of the director' },
    { text: 'The way to the cinema' },
    { text: 'The doors open at 7', bug: 'Right without it. It says $45.' },
    { text: 'Two reviews' },
    { text: 'The age limit' },
    { text: 'Next week\'s films' },
    { text: 'Who wrote the music' },
    { text: 'The seats, in words' },
    { text: 'Who built the cinema' },
    { text: 'A poem about popcorn' },
    { text: 'The color of the curtain' },
    { text: 'A thank-you note' },
  ],
};

// QUIZ-1499. Two scripts from a prompt with “URGENT!!!” in it. Each has one hole, and no flag points at it.
export const PASSWORD_SCRIPT: LensFile = {
  name: 'The script',
  question: 'Can this go live?',
  lead: 'You wrote “URGENT!!!”, and it came back in a minute. A quick check flagged three lines. You have time to look at five.',
  clean: 'Nothing wrong here.',
  found: 'You asked for it in a hurry, and you still took the time to look.',
  missed: 'The line looks finished, so you were in a hurry, too.',
  missedOnFlags: 'The flags were about small things. The hole was in a line that looks finished.',
  endButton: 'Put it live',
  lines: [
    { text: 'Read the email from the form' },
    { text: 'Trim the spaces' },
    { text: 'Find the account' },
    { text: 'Make a reset code', flag: 'Missing comment' },
    { text: 'Save the code with the account' },
    { text: 'Write the email' },
    { text: 'Put the code in the link' },
    { text: 'Send the email', flag: 'Line too long' },
    { text: 'Wait for a click on the link' },
    { text: 'Check that the code is right' },
    { text: 'Ask for the new password' },
    { text: 'Save the new password', bug: 'Saves it as plain text, for anybody to read.' },
    { text: 'Delete the reset code' },
    { text: 'Show “All done”', flag: 'Typo' },
  ],
};

export const ALBUM_SCRIPT: LensFile = {
  name: 'The script',
  question: 'Can this go live?',
  lead: '“URGENT!!!” again, and no flags this time. You have time to look at five.',
  clean: 'Nothing wrong here.',
  found: 'You asked for it in a hurry, and you still took the time to look.',
  missed: 'The line looks finished, so you were in a hurry, too.',
  endButton: 'Put it live',
  lines: [
    { text: 'Wait for a file' },
    { text: 'Check that the user is logged in' },
    { text: 'Check the size of the file' },
    { text: 'Read the name of the file' },
    { text: 'Save the photo under that name', bug: 'Overwrites any photo with the same name.' },
    { text: 'Make a small version' },
    { text: 'Turn it the right way up' },
    { text: 'Add it to the album' },
    { text: 'Show the small version' },
    { text: 'Count the photos' },
    { text: 'Change the date of the album' },
    { text: 'Tell the followers' },
    { text: 'Hide the loading bar' },
    { text: 'Write a line in the log' },
  ],
};

// QUIZ-1500. Small jobs for a model that answers at once. The "bug" is the one job that needs the steps.
export const MIXED_JOBS: LensFile = {
  name: 'The jobs',
  question: 'Which job needs the steps?',
  lead: 'This model answers at once. On one of these jobs, “think step by step” changes the answer. A teammate flagged three that look hard. You can try it on five.',
  clean: 'The same answer with steps.',
  isFlagEmpty: true,
  found: 'Each step there builds on the one before. The others have nothing to work out.',
  missed: 'It looks like a small job. But each step in it builds on the one before.',
  missedOnFlags: 'Those three are hard to know, and there\'s nothing to work out. Steps can\'t help with that.',
  endButton: 'Stop trying',
  lines: [
    { text: 'Name the capital of Peru' },
    { text: 'Say “good morning” in French' },
    { text: 'Who wrote this long novel?', flag: 'Looks hard' },
    { text: 'Spell “rhythm”' },
    { text: 'Is this review happy or angry?' },
    { text: 'What does “ergo” mean?', flag: 'Looks hard' },
    { text: 'Which language is this?' },
    { text: 'When do we leave, with two stops?', bug: 'Wrong at once, right with steps.' },
    { text: 'Name a yellow fruit' },
    { text: 'Which element is W?', flag: 'Looks hard' },
    { text: 'Is this email spam?' },
    { text: 'Find a rhyme for “blue”' },
    { text: 'What color is a ruby?' },
    { text: 'Who painted this?' },
  ],
};

export const PLAIN_JOBS: LensFile = {
  name: 'The jobs',
  question: 'Which job needs the steps?',
  lead: 'No flags this time. You can try it on five.',
  clean: 'The same answer with steps.',
  found: 'Each step there builds on the one before. The others have nothing to work out.',
  missed: 'It looks like a small job. But each step in it builds on the one before.',
  endButton: 'Stop trying',
  lines: [
    { text: 'Name the largest ocean' },
    { text: 'Is this a question or an order?' },
    { text: 'Who sits where at dinner?', bug: 'Wrong at once, right with steps.' },
    { text: 'Say the opposite of “early”' },
    { text: 'Is this song sad?' },
    { text: 'Which month comes after May?' },
    { text: 'Say “thank you” in Greek' },
    { text: 'Who built this bridge?' },
    { text: 'Which team plays in red?' },
    { text: 'Is this comment rude?' },
    { text: 'What is a baby swan called?' },
    { text: 'Name a city in Chile' },
    { text: 'What does “fragile” mean?' },
    { text: 'Which fish is this?' },
  ],
};

// QUIZ-1512. Saved cases, on the old version and on the new one. The "bug" is the one case that the upgrade broke.
export const SHOP_CASES: LensFile = {
  name: 'The saved cases',
  question: '10 of 14, and now 12.',
  lead: 'The new version is better. But one case that worked is broken now. A teammate flagged the three hard ones. You have time to look at five.',
  clean: 'It didn\'t get worse.',
  isFlagEmpty: true,
  found: 'The score went up, and you looked anyway.',
  missed: 'The score went up, and that one went down with no sound.',
  missedOnFlags: 'The hard cases didn\'t get worse. An easy one broke, and the score didn\'t show it.',
  endButton: 'Ship it',
  lines: [
    { text: 'A coat that doesn\'t fit' },
    { text: 'A lost parcel' },
    { text: 'Two orders on one bill', flag: 'Hard case' },
    { text: 'A new address' },
    { text: 'A gift card' },
    { text: 'A broken zipper' },
    { text: 'An angry customer', flag: 'Hard case' },
    { text: 'A size that\'s sold out' },
    { text: '“Open on Sunday?”', bug: 'It used to be right. Now it\'s wrong.' },
    { text: 'A discount code' },
    { text: 'A thank-you note' },
    { text: 'A return after a year', flag: 'Hard case' },
    { text: 'A missing button' },
    { text: 'A question about gloves' },
  ],
};

export const PHOTO_CASES: LensFile = {
  name: 'The saved cases',
  question: '11 of 14, and now 12.',
  lead: 'Better again, and one case that worked is broken. No flags this time. You have time to look at five.',
  clean: 'It didn\'t get worse.',
  found: 'The score went up, and you looked anyway.',
  missed: 'The score went up, and that one went down with no sound.',
  endButton: 'Ship it',
  lines: [
    { text: 'A cat on a chair' },
    { text: 'Two dogs' },
    { text: 'A bus in the rain' },
    { text: 'A bowl of soup' },
    { text: 'A child on a swing' },
    { text: 'A map' },
    { text: 'A snowman' },
    { text: 'A train at night' },
    { text: 'A loaf of bread' },
    { text: 'A boat' },
    { text: 'A horse', bug: 'It used to be right. Now it\'s wrong.' },
    { text: 'A birthday cake' },
    { text: 'A red bike' },
    { text: 'A tree' },
  ],
};

/**
QUIZ-1523. The sentences of an AI answer, each with a link, and the glass opens the source. In the second answer no sentence has a flag.
*/
export const ISLAND_ANSWER: LensFile = {
  name: 'The answer',
  question: 'Can you use this answer?',
  lead: 'You asked an AI about a small island. Each sentence has a link to a real source, and a teammate flagged three. You have time to open five.',
  clean: 'The source says so, too.',
  isFlagEmpty: true,
  found: 'The link works, and the source is real. It just doesn\'t say that.',
  missed: 'It had a link like all the others. Only the source shows that it isn\'t backed.',
  missedOnFlags: 'The odd ones were all backed. The one that wasn\'t sounded fine.',
  endButton: 'Use the answer',
  lines: [
    { text: 'It has 400 residents' },
    { text: 'The ferry takes 50 minutes' },
    { text: 'It has more goats than people', flag: 'Sounds odd' },
    { text: 'The last shop closes at 6' },
    { text: 'You can rent bikes at the harbor' },
    { text: 'Dogs are allowed on the beach' },
    { text: 'The lighthouse is pink', flag: 'Sounds odd' },
    { text: 'The museum is free on Mondays' },
    { text: 'The bakery opens at 7' },
    { text: 'The hotel has 12 rooms' },
    { text: 'The ferry runs all winter', bug: 'The source says: “It may run in winter.”' },
    { text: 'Cars aren\'t allowed', flag: 'Sounds odd' },
    { text: 'There\'s one cash machine' },
    { text: 'The campsite is by the lake' },
  ],
};

export const E_BIKE_ANSWER: LensFile = {
  name: 'The answer',
  question: 'Can you use this answer?',
  lead: 'You asked about an e-bike. Each sentence has a link, and there are no flags. You have time to open five.',
  clean: 'The source says so, too.',
  found: 'The link works, and the source is real. It just doesn\'t say that.',
  missed: 'It had a link like all the others. Only the source shows that it isn\'t backed.',
  endButton: 'Use the answer',
  lines: [
    { text: 'It weighs 24 kilos' },
    { text: 'It comes in three colors' },
    { text: 'It folds in half' },
    { text: 'The seat fits most riders' },
    { text: 'The lights come on by themselves' },
    { text: 'One charge lasts 90 kilometers', bug: 'The source doesn\'t say how far it goes.' },
    { text: 'The key also locks the battery' },
    { text: 'The basket costs extra' },
    { text: 'It has eight gears' },
    { text: 'You can charge it indoors' },
    { text: 'The tires are wide' },
    { text: 'The frame is made of steel' },
    { text: 'The bell is on the left' },
    { text: 'The guarantee lasts two years' },
  ],
};

/**
QUIZ-1529. The hits of a search by meaning, with the best score at the top. One says the opposite of what was asked.
*/
export const ROOMS_WITHOUT_STAIRS: LensFile = {
  name: 'The hits',
  question: 'Can this list go out?',
  lead: 'A guest on crutches wants a room without stairs. The search found 14. A teammate flagged the three lowest scores. You have time to read five.',
  clean: 'No stairs here.',
  isFlagEmpty: true,
  found: 'It had one of the best scores, and you read it anyway.',
  missed: 'It had one of the best scores. It\'s about rooms and stairs, and that\'s mostly what the score goes by.',
  missedOnFlags: 'The lowest scores were fine. The one with the stairs had one of the best.',
  endButton: 'Send the list',
  lines: [
    { text: 'The Garden Room · 0.89' },
    { text: 'The Mill House · 0.89' },
    { text: 'The Lake Room · 0.88', bug: 'There are 40 stairs up to it.' },
    { text: 'The Blue Door · 0.88' },
    { text: 'The Orchard · 0.87' },
    { text: 'The Bakery Flat · 0.87' },
    { text: 'The Station Inn · 0.86' },
    { text: 'The Beach Hut · 0.86' },
    { text: 'The Stone Barn · 0.85' },
    { text: 'The Corner House · 0.85' },
    { text: 'The Old School · 0.84' },
    { text: 'The Long Barn · 0.83', flag: 'Lowest scores' },
    { text: 'The Boathouse · 0.83', flag: 'Lowest scores' },
    { text: 'The Forge · 0.82', flag: 'Lowest scores' },
  ],
};

export const STORIES_WITHOUT_A_WOLF: LensFile = {
  name: 'The hits',
  question: 'Can this list go out?',
  lead: 'A father wants bedtime stories without a wolf. The search found 14. No flags this time. You have time to read five.',
  clean: 'No wolf here.',
  found: 'Its score was about as good as the others, and you read it anyway.',
  missed: 'Its score was about as good as the others. Only reading it tells you about the wolf.',
  endButton: 'Send the list',
  lines: [
    { text: 'The Lost Mitten · 0.89' },
    { text: 'The Moon Boat · 0.89' },
    { text: 'Goodnight, Hedgehog · 0.88' },
    { text: 'The Baker\'s Cat · 0.88' },
    { text: 'Three Little Boats · 0.87' },
    { text: 'A Walk in the Snow · 0.87', bug: 'There\'s a wolf in it.' },
    { text: 'The Sleepy Train · 0.86' },
    { text: 'Grandma\'s Garden · 0.86' },
    { text: 'The Red Kite · 0.85' },
    { text: 'The Owl Next Door · 0.85' },
    { text: 'A Bear at Breakfast · 0.84' },
    { text: 'The Last Pancake · 0.83' },
    { text: 'The Paper Crown · 0.83' },
    { text: 'The Quiet Lighthouse · 0.82' },
  ],
};

/**
QUIZ-1533. Text that a tool took out of a PDF. The glass shows the page itself.
*/
export const BAKERY_TEXT: LensFile = {
  name: 'The saved text',
  question: 'Can the bot use this?',
  lead: 'A tool took this text out of a PDF. One line is wrong. A teammate flagged three that look odd. You have time to hold five beside the page.',
  clean: 'The page says the same.',
  isFlagEmpty: true,
  found: 'The line looked fine, and you checked it anyway.',
  missed: 'The line looks fine. Only the page shows that a digit went wrong.',
  missedOnFlags: 'The odd lines were right. The wrong one looked fine.',
  endButton: 'Give it to the bot',
  lines: [
    { text: 'Open from 7 to 5' },
    { text: 'Rye (1/2), $3', flag: 'Looks odd' },
    { text: 'White loaf, $4' },
    { text: 'Bun x 6, $5', flag: 'Looks odd' },
    { text: 'Apple cake, $24' },
    { text: 'Cheesecake, $38' },
    { text: 'Plum tart, $26' },
    { text: 'Pick up until 4' },
    { text: 'N.B. closed in Aug.', flag: 'Looks odd' },
    { text: 'Cookies, 12 for $9' },
    { text: 'Carrot cake, $18', bug: 'The page says $48.' },
    { text: 'Order two days ahead' },
    { text: 'Candles, $2' },
    { text: 'Pay by card or cash' },
  ],
};

export const POOL_TEXT: LensFile = {
  name: 'The saved text',
  question: 'Can the bot use this?',
  lead: 'Another PDF, and again one line is wrong. No flags this time. You have time to hold five beside the page.',
  clean: 'The page says the same.',
  found: 'The line looked fine, and you checked it anyway.',
  missed: 'The line looks fine. Only the page shows that a digit went wrong.',
  endButton: 'Give it to the bot',
  lines: [
    { text: 'Day ticket, $7' },
    { text: 'Ten tickets, $60' },
    { text: 'Shower before you swim' },
    { text: 'Children under 2 swim free', bug: 'The page says “under 12”.' },
    { text: 'Lane 1 is for fast swimmers' },
    { text: 'Goggles, $8' },
    { text: 'Towels, $4' },
    { text: 'No running' },
    { text: 'The sauna opens at 10' },
    { text: 'No glass by the pool' },
    { text: 'Lockers take a $1 coin' },
    { text: 'Swim class on Tuesday at 5' },
    { text: 'The small pool has 32 degrees' },
    { text: 'Last entry at 8' },
  ],
};

/**
QUIZ-1541. The sentences of a summary. The glass holds each one beside the original.
*/
export const HOSTEL_SUMMARY: LensFile = {
  name: 'The summary',
  question: 'What got lost?',
  lead: 'An AI made this out of nine pages, and a guest got a wrong answer from it. A teammate flagged three clumsy lines. You have time to hold five beside the original.',
  clean: 'Nothing lost here.',
  isFlagEmpty: true,
  found: 'The sentence reads well, and you checked it anyway.',
  missed: 'The sentence is true, and it reads well. Nothing in it shows that a part is gone.',
  missedOnFlags: 'The clumsy lines had lost nothing. The one that reads well had.',
  endButton: 'Use the summary',
  lines: [
    { text: 'You can check in from 3' },
    { text: 'You check out by 11' },
    { text: 'Breakfast is there, 7 to 10', flag: 'Reads badly' },
    { text: 'Keys go in the box' },
    { text: 'Towels, one can rent them', flag: 'Reads badly' },
    { text: 'You can cancel until noon', bug: 'The original adds: “Groups have to pay half.”' },
    { text: 'The kitchen closes at 10' },
    { text: 'It\'s quiet from 11' },
    { text: 'Bikes, they go in the shed', flag: 'Reads badly' },
    { text: 'Pets stay downstairs' },
    { text: 'Laundry costs $4' },
    { text: 'Nobody smokes in the rooms' },
    { text: 'The Wi-Fi is free' },
    { text: 'The bus stops outside' },
  ],
};

export const FAIR_SUMMARY: LensFile = {
  name: 'The summary',
  question: 'What got lost?',
  lead: 'Another summary, and another wrong answer. It reads well from start to end. You have time to hold five beside the original.',
  clean: 'Nothing lost here.',
  found: 'The sentence reads well, and you checked it anyway.',
  missed: 'The sentence is true, and it reads well. Nothing in it shows that a part is gone.',
  endButton: 'Use the summary',
  lines: [
    { text: 'We met on Tuesday' },
    { text: 'Six of us came' },
    { text: 'The street closes at 9' },
    { text: 'Ben brings the tables' },
    { text: 'The band plays at 2' },
    { text: 'Each stall costs $10' },
    { text: 'Mia makes the posters' },
    { text: 'We need four tents' },
    { text: 'The school lends us chairs' },
    { text: 'The fair is on June 14', bug: 'The original adds: “If it rains, June 21.”' },
    { text: 'The bakery gives us bread' },
    { text: 'Parking is behind the church' },
    { text: 'We clean up at 6' },
    { text: 'We meet again in May' },
  ],
};

/**
QUIZ-1554. Calls that an AI wrote with the docs in its prompt. Each call exists, and one is used the wrong way.
*/
export const FERRY_TICKET_SCRIPT: LensFile = {
  name: 'The script',
  question: 'Did it use them right?',
  lead: 'Every call here is in the docs of your library, and one is used the wrong way. A teammate flagged three odd names. You have time to check five.',
  clean: 'It\'s in the docs, and used right.',
  isFlagEmpty: true,
  found: 'The call was in the docs, and you still checked how it was used.',
  missed: 'The call is in the docs, so nothing about it looks wrong.',
  missedOnFlags: 'The odd names were all used right. The wrong one looked like any other call.',
  endButton: 'Run the script',
  lines: [
    { text: 'harbor.open()' },
    { text: 'harbor.login()' },
    { text: 'harbor.zline()', flag: 'Odd name' },
    { text: 'trip.find(harbor.today())' },
    { text: 'trip.seats()' },
    { text: 'trip.qhold(14)', flag: 'Odd name' },
    { text: 'ticket.name("Ada")' },
    { text: 'ticket.seat(14)' },
    { text: 'ticket.pay(trip.price())', bug: 'Both exist. But price() gives cents, and pay() takes dollars.' },
    { text: 'ticket.save()' },
    { text: 'ticket.print()' },
    { text: 'ticket.xsend()', flag: 'Odd name' },
    { text: 'trip.close()' },
    { text: 'harbor.close()' },
  ],
};

export const OVEN_SCRIPT: LensFile = {
  name: 'The script',
  question: 'Did it use them right?',
  lead: 'Every call is in the docs again, and one is used the wrong way. No flags this time. You have time to check five.',
  clean: 'It\'s in the docs, and used right.',
  found: 'The call was in the docs, and you still checked how it was used.',
  missed: 'The call is in the docs, so nothing about it looks wrong.',
  endButton: 'Run the script',
  lines: [
    { text: 'oven.find("big")' },
    { text: 'oven.heatC(220)' },
    { text: 'tray.load("rolls")' },
    { text: 'oven.waitUntilHot()' },
    { text: 'oven.open()' },
    { text: 'tray.slideIn()' },
    { text: 'oven.shut()' },
    { text: 'timer.set(18)', bug: 'It exists. But it counts seconds, and rolls need minutes.' },
    { text: 'timer.start()' },
    { text: 'timer.wait()' },
    { text: 'oven.open()' },
    { text: 'tray.takeOut()' },
    { text: 'oven.shut()' },
    { text: 'oven.off()' },
  ],
};

/**
QUIZ-1556. Tips with the grade that an AI gave each. The glass shows if the grade fits the tip.
*/
export const STAIN_TIPS: LensFile = {
  name: 'The graded tips',
  question: 'One grade doesn\'t fit.',
  lead: 'An AI graded 14 tips about stains, from 1 to 5. A teammate flagged the three lowest. You have time to look at five.',
  clean: 'The grade fits the tip.',
  isFlagEmpty: true,
  found: 'It had the look of a good tip, and the grader paid for the look.',
  missed: 'It looked like one of the best. The grader thought so, too.',
  missedOnFlags: 'The low grades were fair. The one that doesn\'t fit is a 5.',
  endButton: 'Stop looking',
  lines: [
    { text: '4: Red wine: cold water first' },
    { text: '2: Ink: just wait', flag: 'Low grade' },
    { text: '5: Grass: soap, then warm water' },
    { text: '4: Coffee: rinse it right away' },
    { text: '5: Oil: dish soap, ten minutes' },
    { text: '3: Mud: brush it off' },
    { text: '2: Rust: a lot of bleach', flag: 'Low grade' },
    { text: '4: Egg: cold water, never hot' },
    { text: '4: Jam: a spoon, then soap' },
    { text: '5: Wax: hot water (Hale, 2021)', bug: 'That book doesn\'t exist. Without it, this gets a 3.' },
    { text: '5: Tea: cold water, then soap' },
    { text: '1: Paint: paint the rest, too', flag: 'Low grade' },
    { text: '3: Chalk: shake it out' },
    { text: '4: Salt: rinse it out' },
  ],
};

export const BIKE_TIPS: LensFile = {
  name: 'The graded tips',
  question: 'One grade doesn\'t fit.',
  lead: 'Now 14 tips about bikes. No flags this time. You have time to look at five.',
  clean: 'The grade fits the tip.',
  found: 'It had the look of a good tip, and the grader paid for the look.',
  missed: 'It looked like one of the best. The grader thought so, too.',
  endButton: 'Stop looking',
  lines: [
    { text: '4: Flat tire: check for glass' },
    { text: '3: Rust: wipe it off' },
    { text: '5: As a pro, I\'d ignore the squeak', bug: 'It\'s no pro. Without that, this gets a 2.' },
    { text: '4: Loose bell: turn the screw' },
    { text: '5: Dry chain: a little oil' },
    { text: '1: Bent wheel: ride on' },
    { text: '4: Cold hands: thicker gloves' },
    { text: '5: Night ride: front and back light' },
    { text: '3: Wet seat: a plastic bag' },
    { text: '4: Low seat: raise it a bit' },
    { text: '1: Weak brakes: use your feet' },
    { text: '4: Lost key: ask the shop' },
    { text: '5: Soft tire: pump it up' },
    { text: '3: Muddy frame: a wet cloth' },
  ],
};

/**
QUIZ-1559. Questions that a bot answered, each with the number of words, out of 100, that its reply shares with the saved answer. The glass shows what the reply says.
*/
export const FERRY_REPLIES: LensFile = {
  name: 'The bot\'s replies',
  question: 'One reply is wrong.',
  lead: 'A script counts how many of 100 words each reply shares with our answer. A teammate flagged the three lowest. You have time to read five.',
  clean: 'It says the same as our answer.',
  isFlagEmpty: true,
  found: 'It shares nearly all our words, and not the one that counts.',
  missed: 'One wrong word costs very little, so its score was still high.',
  missedOnFlags: 'The low ones say the same in other words. The wrong one shares nearly all of ours.',
  endButton: 'Stop reading',
  lines: [
    { text: '74: Taking a dog along' },
    { text: '21: Lost luggage', flag: 'Low score' },
    { text: '83: Prices for children' },
    { text: '66: Where to park' },
    { text: '90: Taking a bike along' },
    { text: '18: Bad weather', flag: 'Low score' },
    { text: '71: Lunch on board' },
    { text: '79: Group tickets' },
    { text: '96: The last ferry home', bug: 'It says 10:15. Our answer says 9:15.' },
    { text: '62: Coming with a wheelchair' },
    { text: '25: Feeling seasick', flag: 'Low score' },
    { text: '85: Paying by card' },
    { text: '58: Changing a ticket' },
    { text: '77: The way to the pier' },
  ],
};

export const BAKERY_REPLIES: LensFile = {
  name: 'The bot\'s replies',
  question: 'One reply is wrong.',
  lead: 'The same script, at a bakery. No flags this time. You have time to read five.',
  clean: 'It says the same as our answer.',
  found: 'It shares nearly all our words, and not the one that counts.',
  missed: 'One wrong word costs very little, so its score was still high.',
  endButton: 'Stop reading',
  lines: [
    { text: '81: Cakes without nuts' },
    { text: '34: How to store bread' },
    { text: '69: Paying by card' },
    { text: '97: Where the shop is' },
    { text: '58: Ordering by phone' },
    { text: '93: When the cake is ready', bug: 'It says Tuesday. Our answer says Thursday.' },
    { text: '77: Writing on a cake' },
    { text: '45: Old bread' },
    { text: '88: Rolls for a party' },
    { text: '72: Cakes without milk' },
    { text: '29: A cake that fell over' },
    { text: '84: Gift cards' },
    { text: '63: Bringing it to you' },
    { text: '75: Parking at the shop' },
  ],
};

/**
QUIZ-1566. Pieces of training text. A search for the test questions found none of them, and the glass shows the one that answers one. The lines of the second
list are in six languages.
*/
export const SPACE_TRAINING: LensFile = {
  name: 'The training text',
  question: 'Is our test in here?',
  lead: 'It has 20 questions about space. A search for each of them found nothing. A teammate flagged three lines that share a word with one. You have time to look at five.',
  clean: 'It isn\'t in your test.',
  isFlagEmpty: true,
  found: 'The search couldn\'t see it, and you looked anyway.',
  missed: 'A search for the question can\'t find it, and it gives the answer away.',
  missedOnFlags: 'Those three share a word with a question. This one shares its answer.',
  endButton: 'Call it clean',
  lines: [
    { text: 'Soak the lentils overnight' },
    { text: 'The sun sets late in June', flag: 'Says “sun”' },
    { text: 'Saturn Street is closed on Monday' },
    { text: 'The chain goes on the small wheel' },
    { text: 'Planet Pizza is open until ten', flag: 'Says “planet”' },
    { text: 'A light tent for two people' },
    { text: 'The pool opens at seven' },
    { text: 'A telescope for $90, hardly used' },
    { text: 'Dear landlord, the tap drips again' },
    { text: 'A moon cake needs two eggs', flag: 'Says “moon”' },
    { text: 'The choir meets on Thursdays' },
    { text: 'Mercury has the quickest orbit', bug: 'It answers “Which planet has the shortest year?”' },
    { text: 'Platform 4, then change in Basel' },
    { text: 'Thanks for the lovely flowers' },
  ],
};

export const ANIMAL_TRAINING: LensFile = {
  name: 'The training text',
  question: 'Is our test in here?',
  lead: 'This one has 20 questions about animals, in English. The search found nothing again, and there are no flags. You have time to look at five.',
  clean: 'It isn\'t in your test.',
  found: 'The search couldn\'t see it, and you looked anyway.',
  missed: 'A search for the question can\'t find it, and it gives the answer away.',
  endButton: 'Call it clean',
  lines: [
    { text: 'Le train part à neuf heures', lang: 'fr' },
    { text: 'Das Brot ist noch warm', lang: 'de' },
    { text: 'Open from May to September' },
    { text: 'El gato duerme en la silla', lang: 'es' },
    { text: 'Il mare è calmo oggi', lang: 'it' },
    { text: 'A red coat, size 40, never worn' },
    { text: 'De winkel is vandaag dicht', lang: 'nl' },
    { text: 'La soupe est trop salée', lang: 'fr' },
    { text: 'Une araignée a huit pattes', lang: 'fr', bug: 'It answers “How many legs does a spider have?”' },
    { text: 'Der Hund wartet vor der Tür', lang: 'de' },
    { text: 'Two tickets for Friday, row 6' },
    { text: 'El pan se vende por la mañana', lang: 'es' },
    { text: 'La finestra è aperta', lang: 'it' },
    { text: 'Turn left at the bridge' },
  ],
};

/**
QUIZ-1572. Questions that a model got wrong, each with the answer in the key. The glass looks it up in another source.
*/
export const GENERAL_KEY: LensFile = {
  name: 'The answer key',
  question: 'What did it miss?',
  lead: 'The model missed these. Each line shows the answer in the key. A teammate flagged three hard ones. You have time to look up five.',
  clean: 'The key is right. The model was wrong.',
  isFlagEmpty: true,
  found: 'The key marked it wrong, and you looked it up anyway.',
  missed: 'The key marked it wrong, and the model was right.',
  missedOnFlags: 'The key was right about the hard ones. Its mistake was in this one.',
  endButton: 'Accept the score',
  lines: [
    { text: 'Capital of Canada: Ottawa' },
    { text: 'Symbol for tungsten: W', flag: 'Hard question' },
    { text: 'Keys on a piano: 88' },
    { text: 'Moons of Mars: 2' },
    { text: 'Square root of 1,764: 42', flag: 'Hard question' },
    { text: 'Hearts of an octopus: 3' },
    { text: 'Stars on the EU flag: 12' },
    { text: 'Bones of an adult: 206' },
    { text: 'Minutes in a day: 1,440' },
    { text: 'Year of the Moon landing: 1969', flag: 'Hard question' },
    { text: 'Capital of Australia: Sydney', bug: 'The key is wrong. The model said “Canberra”.' },
    { text: 'Largest planet: Jupiter' },
    { text: 'Water freezes at: 32 °F' },
    { text: 'Strings of a violin: 4' },
  ],
};

export const ANIMAL_KEY: LensFile = {
  name: 'The answer key',
  question: 'And what here?',
  lead: 'The model missed these, too. No flags this time. You have time to look up five.',
  clean: 'The key is right. The model was wrong.',
  found: 'The key marked it wrong, and you looked it up anyway.',
  missed: 'The key marked it wrong, and the model was right.',
  endButton: 'Accept the score',
  lines: [
    { text: 'Fastest land animal: cheetah' },
    { text: 'Legs of a crab: 10' },
    { text: 'Largest bird: ostrich' },
    { text: 'A baby swan: cygnet' },
    { text: 'A group of wolves: pack' },
    { text: 'A whale shark is: a whale', bug: 'The key is wrong. The model said “a fish”.' },
    { text: 'Tallest animal: giraffe' },
    { text: 'Eyes of most spiders: 8' },
    { text: 'What koalas eat: eucalyptus' },
    { text: 'Mammals that can fly: bats' },
    { text: 'A male duck: drake' },
    { text: 'Largest animal: blue whale' },
    { text: 'A female fox: vixen' },
    { text: 'A young goat: kid' },
  ],
};

/**
QUIZ-1593. Two lists that an AI typed in. Each line passed the check, and one of them is wrong.
*/
export const RACE_RESULTS: LensFile = {
  name: 'The list',
  question: 'Is this list right?',
  lead: 'An AI typed in the results of a 10 km race. Each line passed the check. A teammate flagged three long names. You have time to compare five with the sheet.',
  clean: 'The same as on the sheet.',
  isFlagEmpty: true,
  found: 'It had passed the check, and you looked anyway.',
  missed: 'It had passed the check, like any other line.',
  missedOnFlags: 'The long names were fine. This one had passed the check, like any other line.',
  endButton: 'Print the list',
  lines: [
    { text: 'Ada, 52 min' },
    { text: 'Maximiliane, 61 min', flag: 'Long name' },
    { text: 'Tom, 47 min' },
    { text: 'Yusuf, 58 min' },
    { text: 'Lea, 66 min' },
    { text: 'Bartholomew, 49 min', flag: 'Long name' },
    { text: 'Priya, 55 min' },
    { text: 'Olga, 6 min', bug: 'The sheet says 60. The check never saw the sheet.' },
    { text: 'Sam, 71 min' },
    { text: 'Nils, 44 min' },
    { text: 'Wilhelmina, 63 min', flag: 'Long name' },
    { text: 'Ines, 57 min' },
    { text: 'Kofi, 50 min' },
    { text: 'Ruth, 68 min' },
  ],
};

export const CAMP_AGES: LensFile = {
  name: 'The list',
  question: 'And this one?',
  lead: 'The AI typed in the ages for a summer camp for kids. Each line passed the check. No flags this time. You have time to compare five with the forms.',
  clean: 'The same as on the form.',
  found: 'It had passed the check, and you looked anyway.',
  missed: 'It had passed the check, like any other line.',
  endButton: 'Print the list',
  lines: [
    { text: 'Ben, age 8' },
    { text: 'Mia, age 11' },
    { text: 'Jonas, age 9' },
    { text: 'Aylin, age 10' },
    { text: 'Ivo, age 94', bug: 'The form says 9. The check never saw the form.' },
    { text: 'Clara, age 7' },
    { text: 'Emil, age 12' },
    { text: 'Zoe, age 8' },
    { text: 'Karim, age 10' },
    { text: 'Lotte, age 9' },
    { text: 'Finn, age 11' },
    { text: 'Nora, age 7' },
    { text: 'Theo, age 12' },
    { text: 'Maya, age 10' },
  ],
};

/**
QUIZ-1602. Two lists of questions that a cache takes for the same. In each list, one pair needs two answers.
*/
export const POOL_MATCHES: LensFile = {
  name: 'The matches',
  question: 'Which pair needs two answers?',
  lead: 'The cache of a pool bot gives both questions in a pair one answer. Each pair scores above 0.90. A teammate flagged three pairs. You have time to look at five.',
  clean: 'One answer fits both.',
  isFlagEmpty: true,
  found: 'It looked like all the others, and you checked anyway.',
  missed: 'It scored above 0.90, and it still needs two answers.',
  missedOnFlags: 'The flagged pairs only looked different. This one looked the same.',
  endButton: 'Keep the cache',
  lines: [
    { text: 'Open Sundays? = Open on Sunday?' },
    { text: 'Kids’ price? = What do kids pay?', flag: 'Other words' },
    { text: 'Any lockers? = Do you have lockers?' },
    { text: 'Hot showers? = Are the showers hot?' },
    { text: 'Can I park? = Where do I put my car?', flag: 'Other words' },
    { text: 'Is it heated? = Is the water warm?' },
    { text: 'Sell goggles? = Do you sell goggles?' },
    { text: 'Swim lessons? = Any swim classes?' },
    { text: 'Can I bring food? = Is my own lunch OK?', flag: 'Other words' },
    { text: 'Towels there? = Do you have towels?' },
    { text: 'A family pass? = Any family pass?' },
    { text: 'Open on May 1? = Open on May 11?', bug: 'Two days, two answers. May 1 is a holiday.' },
    { text: 'Is it deep? = How deep is it?' },
    { text: 'A slide? = Do you have a slide?' },
  ],
};

export const SHOP_MATCHES: LensFile = {
  name: 'The matches',
  question: 'And which one here?',
  lead: 'This cache belongs to a bike shop. Each pair scores above 0.90. No flags this time. You have time to look at five.',
  clean: 'One answer fits both.',
  found: 'It looked like all the others, and you checked anyway.',
  missed: 'It scored above 0.90, and it still needs two answers.',
  endButton: 'Keep the cache',
  lines: [
    { text: 'Fix flats? = Do you repair flats?' },
    { text: 'Sell locks? = Do you have locks?' },
    { text: 'Rent a bike? = Are bikes for rent?' },
    { text: 'Return a new bike? = Return a used bike?', bug: 'A new one and a used one have different rules.' },
    { text: 'Kids’ bikes? = Bikes for kids?' },
    { text: 'Open at 8? = Are you open at 8?' },
    { text: 'Sell bells? = Do you have bells?' },
    { text: 'Test ride? = Can I try a bike?' },
    { text: 'Gift cards? = Do you sell gift cards?' },
    { text: 'Wash my bike? = Do you clean bikes?' },
    { text: 'Sell maps? = Do you have maps?' },
    { text: 'Pay by card? = Do you take cards?' },
    { text: 'New brakes? = Can you change brakes?' },
    { text: 'Sell pumps? = Do you have pumps?' },
  ],
};

/**
QUIZ-1606. Two lists of questions that went to a small model. It got one short question wrong in each.
*/
export const KITCHEN_QUESTIONS: LensFile = {
  name: 'The questions',
  question: 'Which one was too hard?',
  lead: 'A kitchen bot sent these to the small model, and it got one wrong. A teammate flagged the long ones. You have time to check five.',
  clean: 'The small model got it right.',
  isFlagEmpty: true,
  found: 'It looks easy, and you checked anyway.',
  missed: 'It looks easy, and the small model got this wrong.',
  missedOnFlags: 'The flagged ones were long, and it got them right. This one looks easy.',
  endButton: 'Trust the small model',
  lines: [
    { text: 'What is a whisk?' },
    { text: 'How do I boil an egg?' },
    { text: 'What goes into a pizza if I want a plain one?', flag: 'Long' },
    { text: 'Is basil a herb?' },
    { text: 'Can I freeze bread?' },
    { text: 'What can I put on toast in the morning?', flag: 'Long' },
    { text: 'What is broth?' },
    { text: 'Do I peel a banana?' },
    { text: 'What is the white part of an egg called?', flag: 'Long' },
    { text: 'Is pasta Italian?' },
    { text: 'Will half the dough bake faster?', bug: 'Less dough heats through sooner. The small model said it makes no difference.' },
    { text: 'What is a ladle?' },
    { text: 'How do I melt butter?' },
    { text: 'Is honey sweet?' },
  ],
};

export const CAR_QUESTIONS: LensFile = {
  name: 'The questions',
  question: 'And which one here?',
  lead: 'This bot helps people with their cars. The small model got one of these wrong. No flags this time. You have time to check five.',
  clean: 'The small model got it right.',
  found: 'It looks easy, and you checked anyway.',
  missed: 'It looks easy, and the small model got this wrong.',
  endButton: 'Trust the small model',
  lines: [
    { text: 'What is a spare tire?' },
    { text: 'Where does the oil go?' },
    { text: 'What is a fuse?' },
    { text: 'Do I need a seat belt?' },
    { text: 'How do I open the hood?' },
    { text: 'Do all four wheels turn equally fast?', bug: 'In a curve, they don\'t. The small model forgot that.' },
    { text: 'What is a dashboard?' },
    { text: 'What does a horn do?' },
    { text: 'What is a jack for?' },
    { text: 'Is diesel a fuel?' },
    { text: 'How do I wash a car?' },
    { text: 'What are wipers for?' },
    { text: 'What is a trunk?' },
    { text: 'Do cars need air in the tires?' },
  ],
};

/**
QUIZ-1615. Two lines of questions at a server. In each line, one reply gets so long that the others wait for it.
*/
export const TOWN_LINE: LensFile = {
  name: 'The line',
  question: 'Who holds up the line?',
  lead: 'A town bot answers one question after another. One reply takes minutes. A teammate flagged the long questions. You have time to look at five.',
  clean: 'A short reply, done in 2 seconds.',
  isFlagEmpty: true,
  found: 'It looked like a quick one, and you checked anyway.',
  missed: 'It looked like a quick one, and the others waited for it.',
  missedOnFlags: 'The flagged questions were long, and their replies were short. This one looked like a quick one.',
  endButton: 'Let them wait',
  lines: [
    { text: 'Who is the mayor?' },
    { text: 'Is the library open?' },
    { text: 'My hat is on the bus. Who do I call?', flag: 'Long question' },
    { text: 'Where can I park?' },
    { text: 'Is there a market today?' },
    { text: 'My son likes trains. Is the park open?', flag: 'Long question' },
    { text: 'When was it founded?' },
    { text: 'Is the lake clean?' },
    { text: 'What are the bus stops?', bug: 'It wrote for four minutes: all 612 of them, with every line.' },
    { text: 'We have a dog. Do we need a license?', flag: 'Long question' },
    { text: 'Who cuts the trees?' },
    { text: 'Is there a cinema?' },
    { text: 'Can I swim today?' },
    { text: 'Where is the post office?' },
  ],
};

export const MATH_LINE: LensFile = {
  name: 'The line',
  question: 'And who is it here?',
  lead: 'This bot helps in a school. One reply takes minutes again. No flags this time. You have time to look at five.',
  clean: 'A short reply, done in 2 seconds.',
  found: 'It looked like a quick one, and you checked anyway.',
  missed: 'It looked like a quick one, and the others waited for it.',
  endButton: 'Let them wait',
  lines: [
    { text: 'What is a noun?' },
    { text: 'Who was Mozart?' },
    { text: 'What is a triangle?' },
    { text: 'Where is Peru?' },
    { text: 'What is fog?' },
    { text: 'What is a verb?' },
    { text: 'Who built the pyramids?' },
    { text: 'What is a comet?' },
    { text: 'Is a whale a fish?' },
    { text: 'What is a prime number?' },
    { text: 'What is a volcano?' },
    { text: 'What is pi, exactly?', bug: 'It wrote for six minutes: one digit after another.' },
    { text: 'Who painted the Mona Lisa?' },
    { text: 'What is an atom?' },
  ],
};

/**
QUIZ-1620. Two lists of replies that all came back with a 200. One was cut short, and one came from another model.
*/
export const TOWN_WEATHER: LensFile = {
  name: 'The replies',
  question: 'Did they all go fine?',
  lead: 'A service passes your calls on to a model. Each reply came back with a 200. A teammate flagged the slow ones. You have time to compare five with the model\'s own log.',
  clean: 'The same as in the log.',
  isFlagEmpty: true,
  found: 'It had come back with a 200, and you looked anyway.',
  missed: 'It had come back with a 200, like all the others.',
  missedOnFlags: 'The flagged ones were only slow. This one had come back with a 200, like all the others.',
  endButton: 'Show them to users',
  lines: [
    { text: 'Oslo: snow until noon.' },
    { text: 'Rome: sunny all day.', flag: 'Slow' },
    { text: 'Cork: rain, then clouds.' },
    { text: 'Bern: fog in the valley.' },
    { text: 'Porto: a light wind.', flag: 'Slow' },
    { text: 'Riga: cold and clear.' },
    { text: 'Lyon: warm and dry.' },
    { text: 'Bergen: rain all day.', bug: 'The reply was longer in the log: “and a storm at night. Stay inside.”' },
    { text: 'Malmö: a gray morning.' },
    { text: 'Graz: sun and clouds.' },
    { text: 'Vienna: mild and dry.', flag: 'Slow' },
    { text: 'Gdansk: windy at times.' },
    { text: 'Nice: hot in the sun.' },
    { text: 'Turin: dry until late.' },
  ],
};

export const ANIMAL_FACTS: LensFile = {
  name: 'The replies',
  question: 'And these?',
  lead: 'You pay the same service for a large model. Each reply came back with a 200. No flags this time. You have time to look up who wrote five of them.',
  clean: 'The large model wrote it.',
  found: 'It had come back with a 200, and you looked anyway.',
  missed: 'It had come back with a 200, like all the others.',
  endButton: 'Show them to users',
  lines: [
    { text: 'Owls hunt at night.' },
    { text: 'Cows have four legs.' },
    { text: 'Bees make honey.' },
    { text: 'Frogs can jump far.' },
    { text: 'Whales breathe air.' },
    { text: 'Ants live in groups.' },
    { text: 'Cats sleep a lot.' },
    { text: 'Crabs walk sideways.' },
    { text: 'Ducks can swim.' },
    { text: 'Moles dig tunnels.' },
    { text: 'Foxes eat berries, too.', bug: 'A smaller model wrote this one. You paid for the large one.' },
    { text: 'Snails are slow.' },
    { text: 'Storks fly south.' },
    { text: 'Goats climb well.' },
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
  'specific-is-not-the-same-as-long': { first: CHAIR_NOTES, second: TICKET_NOTES, secondButton: 'Try another question' },
  'pressure-and-authority': { first: PASSWORD_SCRIPT, second: ALBUM_SCRIPT, secondButton: 'Check another script' },
  'when-chain-of-thought-helps': { first: MIXED_JOBS, second: PLAIN_JOBS, secondButton: 'Try another list' },
  'a-model-upgrade-breaks-prompts': { first: SHOP_CASES, second: PHOTO_CASES, secondButton: 'Check another upgrade' },
  'citations-that-do-not-back-the-answer': { first: ISLAND_ANSWER, second: E_BIKE_ANSWER, secondButton: 'Check another answer' },
  'what-an-embedding-misses': { first: ROOMS_WITHOUT_STAIRS, second: STORIES_WITHOUT_A_WOLF, secondButton: 'Try another search' },
  'preparation-before-the-chunker': { first: BAKERY_TEXT, second: POOL_TEXT, secondButton: 'Check another PDF' },
  'compressing-what-you-retrieved': { first: HOSTEL_SUMMARY, second: FAIR_SUMMARY, secondButton: 'Check another summary' },
  'documentation-for-an-unfamiliar-library': { first: FERRY_TICKET_SCRIPT, second: OVEN_SCRIPT, secondButton: 'Check another script' },
  'surface-over-substance': { first: STAIN_TIPS, second: BIKE_TIPS, secondButton: 'Check other grades' },
  'a-judge-or-an-overlap-metric': { first: FERRY_REPLIES, second: BAKERY_REPLIES, secondButton: 'Check another bot' },
  'how-test-items-leak-into-training': { first: SPACE_TRAINING, second: ANIMAL_TRAINING, secondButton: 'Check another test' },
  'errors-in-the-answer-key': { first: GENERAL_KEY, second: ANIMAL_KEY, secondButton: 'Check another test' },
  'a-valid-output-can-be-wrong': { first: RACE_RESULTS, second: CAMP_AGES, secondButton: 'Check another list' },
  'when-a-semantic-cache-is-wrong': { first: POOL_MATCHES, second: SHOP_MATCHES, secondButton: 'Check another list' },
  'what-a-router-decides-on': { first: KITCHEN_QUESTIONS, second: CAR_QUESTIONS, secondButton: 'Check another list' },
  'the-long-tail-of-output': { first: TOWN_LINE, second: MATH_LINE, secondButton: 'Look at another line' },
  'failures-you-do-not-see': { first: TOWN_WEATHER, second: ANIMAL_FACTS, secondButton: 'Check another list' },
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
