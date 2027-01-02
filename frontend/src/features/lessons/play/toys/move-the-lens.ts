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
