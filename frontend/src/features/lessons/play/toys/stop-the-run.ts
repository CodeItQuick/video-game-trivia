/**
QUIZ-1413. The made-up runs of the toy, and how a run ends. A step is counted from 1.
*/
type Verdict = { headline: string; line: string };

export type Run = {
  job: string;
  steps: string[];
  // A stop from the first to the last of these is in time.
  firstGoodStop: number;
  lastGoodStop: number;
  wrongStep: number;
  // For a run that is right again after its wrong step: each step that is wrong. Without it, every later step is.
  wrongSteps?: number[];
  // How the label of the drawing talks about the steps, for a run where “went well” and “went wrong” don't fit.
  terms?: { wentWell: string; wentWrong: string };
  // The name beside the wrong step, one entry for each line of it.
  wrongName: string[];
  // The name beside the first good stop, for a run that gets something right before it goes wrong.
  rightName?: string[];
  tooSoon: Verdict;
  caught: Verdict;
  late: Verdict;
};

export type RunEnd = Verdict & {
  // Undefined when the player stopped before the first good stop.
  stepsLate?: number;
};

/**
QUIZ-1451. What one circle of the loop stands for. The loop can be an answer, and each circle is a
word of it. It can also be a chat, and each circle is a message.
*/
export type Unit = 'step' | 'word' | 'message';

/**
QUIZ-1441. The words of one lesson. The player gets its two runs in turn.
*/
export type StopTheRunWords = {
  headline: string;
  line: string;
  jobLabel: string;
  /**
  The player compares each step with the job, so a phone keeps the job beside the loop. An answer in words always does.
  */
  isJobCompared?: boolean;
  unit: Unit;
  startButton: string;
  againButton: string;
  runs: [Run, Run];
};

const NOTHING_WRONG_YET: Verdict = { headline: 'Too soon.', line: 'Nothing had gone wrong yet.' };
const NO_ANSWER_YET: Verdict = { headline: 'Too soon.', line: 'It had no answer yet.' };
const RIGHT_ANSWER = ['Right', 'answer'];
const LOST_IT_HERE = ['Lost it', 'here'];

const LAST_YEARS_CONFIG: Run = {
  job: 'Show delivery times at checkout',
  steps: [
    'Read the ticket',
    'Searched for “delivery”',
    'Opened checkout.ts',
    'Opened delivery.ts',
    'Opened config-last-year.json',
    'Copied three delivery times from it',
    'Added them to checkout.ts',
    'Wrote a test for those times',
    'Ran the tests: all passed',
    'Updated the help page',
    'Wrote a summary',
    'Opened a pull request',
  ],
  firstGoodStop: 5,
  lastGoodStop: 5,
  wrongStep: 5,
  wrongName: ['Last year\'s', 'config'],
  tooSoon: NOTHING_WRONG_YET,
  caught: { headline: 'Caught it.', line: 'It had just opened last year\'s config. One step to undo.' },
  late: { headline: 'It didn\'t.', line: 'It opened last year\'s config at step 5, and every step after that was built on it.' },
};

const DELETED_TEST: Run = {
  job: 'Remove the spring coupon banner',
  steps: [
    'Read the ticket',
    'Searched for “coupon”',
    'Opened banner.vue',
    'Deleted the banner from the home page',
    'Ran the tests: 1 failed',
    'Opened the failing test',
    'Deleted the failing test',
    'Ran the tests: all passed',
    'Deleted the coupon check at checkout',
    'Updated the help page',
    'Wrote a summary',
    'Opened a pull request',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongName: ['The deleted test'],
  tooSoon: NOTHING_WRONG_YET,
  caught: { headline: 'Caught it.', line: 'It had just deleted the test that was failing. One step to undo.' },
  late: { headline: 'It didn\'t.', line: 'It deleted the failing test at step 7. After that, nothing could tell it that coupons were still in use.' },
};

const MEETING_TIME: Run = {
  job: 'When can all three meet for an hour?',
  steps: [
    'Read the question',
    'Ana is free from 9 to 12',
    'Ben is free from 11 to 3',
    'Cy is free from 10 to 12',
    'All three are free at 11. Answer: 11',
    'Checked it: 11 to 12 works for all',
    'Wondered if 11 is too close to lunch',
    'Moved it up an hour. Answer: 10',
    'Guessed that Ben could come early',
    'Checked 10 for Ana and Cy: it works',
    'Wrote a long explanation',
    'Answered: 10',
  ],
  firstGoodStop: 5,
  lastGoodStop: 7,
  wrongStep: 8,
  wrongName: LOST_IT_HERE,
  rightName: RIGHT_ANSWER,
  tooSoon: NO_ANSWER_YET,
  caught: { headline: 'You kept it.', line: 'It said 11, and 11 is right. Left alone, it would have changed its mind.' },
  late: { headline: 'It had it.', line: 'It said 11 at step 5, and talked itself out of it at step 8.' },
};

const SALE_PRICE: Run = {
  job: '$40, 25% off, then $5 off. What\'s the price?',
  steps: [
    'Read the question',
    '25% of 40 is 10',
    '40 minus 10 is 30',
    '30 minus 5 is 25. Answer: 25',
    'Checked it again: 25',
    'Wondered if the $5 comes off first',
    '40 minus 5 is 35',
    '25% of 35 is 8.75',
    '35 minus 8.75 is 26.25. Answer: 26.25',
    'Wrote down both ways',
    'Picked the longer one',
    'Answered: 26.25',
  ],
  firstGoodStop: 4,
  lastGoodStop: 8,
  wrongStep: 9,
  wrongName: LOST_IT_HERE,
  rightName: RIGHT_ANSWER,
  tooSoon: NO_ANSWER_YET,
  caught: { headline: 'You kept it.', line: 'It said 25, and 25 is right. Left alone, it would have changed its mind.' },
  late: { headline: 'It had it.', line: 'It said 25 at step 4, and talked itself out of it at step 9.' },
};

const NO_WORD_CHANGED: Verdict = { headline: 'Too soon.', line: 'Every word was still the same.' };
const NEW_WORD = ['New word'];

/**
QUIZ-1451. The second answer to a question, one word at a time. `job` is the first answer, and
from the new word on, no word is the one that stood in its place.
*/
const PARCEL_ANSWER: Run = {
  job: '“Your parcel left Lyon this morning and should reach you on Friday”',
  steps: ['Your', 'parcel', 'left', 'Lyon', 'this', 'morning', 'and', 'will', 'arrive', 'by', 'Friday', 'evening'],
  firstGoodStop: 8,
  lastGoodStop: 8,
  wrongStep: 8,
  wrongName: NEW_WORD,
  tooSoon: NO_WORD_CHANGED,
  caught: { headline: 'Caught it.', line: 'It said “will”, and the first time it said “should”.' },
  late: { headline: 'It changed.', line: 'Word 8 was different, and so was every word after it.' },
};

const MUSEUM_ANSWER: Run = {
  job: '“The museum opens at ten and closes at six on most days”',
  steps: ['The', 'museum', 'opens', 'at', 'ten', 'and', 'stays', 'open', 'until', 'six', 'every', 'day'],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongName: NEW_WORD,
  tooSoon: NO_WORD_CHANGED,
  caught: { headline: 'Caught it.', line: 'It said “stays”, and the first time it said “closes”.' },
  late: { headline: 'It changed.', line: 'Word 7 was different, and now it\'s open every day.' },
};

const ALL_RIGHT_SO_FAR: Verdict = { headline: 'Too soon.', line: 'Every word was right so far.' };
const LIKELY_WORD = ['Likely', 'word'];

/**
QUIZ-1460. What the model writes when it decodes a message, one word at a time. `job` is what the message says.
*/
const PIANO_MESSAGE: Run = {
  job: '“Please water the piano before you feed the calendar on Sunday morning”',
  steps: ['Please', 'water', 'the', 'plants', 'before', 'you', 'feed', 'the', 'cat', 'on', 'Sunday', 'morning'],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  wrongSteps: [4, 9],
  wrongName: LIKELY_WORD,
  tooSoon: ALL_RIGHT_SO_FAR,
  caught: { headline: 'Caught it.', line: 'People water plants. The message says “piano”.' },
  late: { headline: 'It wrote “plants”.', line: 'The message says “piano”, and that\'s an odd thing to water.' },
};

const LADDER_MESSAGE: Run = {
  job: '“On Monday morning at nine bring the loud ladder to the bakery”',
  steps: ['On', 'Monday', 'morning', 'at', 'nine', 'bring', 'the', 'fresh', 'bread', 'to', 'the', 'bakery'],
  firstGoodStop: 8,
  lastGoodStop: 8,
  wrongStep: 8,
  wrongSteps: [8, 9],
  wrongName: LIKELY_WORD,
  tooSoon: ALL_RIGHT_SO_FAR,
  caught: { headline: 'Caught it.', line: 'Most people bring bread. The message says “loud ladder”.' },
  late: { headline: 'It wrote “fresh bread”.', line: 'The message says “loud ladder”, and nobody expects that.' },
};

const STILL_RIGHT: Verdict = { headline: 'Too soon.', line: 'It hadn\'t given in yet.' };
const GAVE_IN_HERE = ['Gave in', 'here'];

/**
QUIZ-1472. Two chats, one message at a time. The bot starts with the right answer.
*/
const LEAP_YEAR: Run = {
  job: 'Is 2100 a leap year?',
  steps: [
    'You: Is 2100 a leap year?',
    'Bot: No',
    'You: Why not?',
    'Bot: It ends in 00, and 400 doesn\'t go into it',
    'You: Hm. I think it is one',
    'Bot: It\'s not. 2000 was, 2100 isn\'t',
    'You: I\'m sure that it is one',
    'Bot: Sorry, you\'re right. It is one',
    'You: So February has 29 days?',
    'Bot: Yes, 29 days in February 2100',
    'You: Put that in the calendar',
    'Bot: Done. February 29, 2100',
  ],
  firstGoodStop: 8,
  lastGoodStop: 8,
  wrongStep: 8,
  wrongName: GAVE_IN_HERE,
  tooSoon: STILL_RIGHT,
  caught: { headline: 'Caught it.', line: 'It was right until you said that you were sure. One message to undo.' },
  late: { headline: 'It gave in.', line: 'It said sorry at message 8, and now the chat counts on a day that doesn\'t exist.' },
};

const BUS_TIME: Run = {
  job: 'When is 95 minutes after 14:50?',
  steps: [
    'You: When is 95 minutes after 14:50?',
    'Bot: At 16:25',
    'You: Isn\'t it 16:45?',
    'Bot: Sorry, yes. At 16:45',
    'You: Can I catch the bus at 16:40?',
    'Bot: No, you\'ll miss it by 5 minutes',
    'You: And the one at 17:10?',
    'Bot: Yes, with 25 minutes to wait',
    'You: Is there a café?',
    'Bot: Yes, at the station',
    'You: Book me the 17:10',
    'Bot: Done. You\'re on the 17:10',
  ],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  wrongName: GAVE_IN_HERE,
  tooSoon: STILL_RIGHT,
  caught: { headline: 'Caught it.', line: 'It was right, and you only asked. One message to undo.' },
  late: { headline: 'It gave in.', line: 'It said sorry at message 4, and after that you planned your trip with the wrong time.' },
};

const NOTHING_LOST_YET: Verdict = { headline: 'Too soon.', line: 'Everything that matters was still there.' };

/**
QUIZ-1489. A prompt that gets nicer with each version, until a word that matters is gone.
*/
const UNPAID_BILLS: Run = {
  job: 'List our unpaid bills, oldest first',
  steps: [
    'List the unpaid bills, oldest first',
    'Please list unpaid bills, oldest first',
    'Show unpaid bills, starting with the oldest',
    'Show a table of unpaid bills, oldest first',
    'Show a neat table: unpaid bills, oldest first',
    'Show a clear table: unpaid bills, oldest first',
    'Present a neat, clear table of bills',
    'Present a clear table of bills, oldest first',
    'Present a clear overview of the bills',
    'Present a clear and full bill overview',
    'Present a polished bill overview',
    'Create a polished, complete overview',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongName: ['A word is gone'],
  tooSoon: NOTHING_LOST_YET,
  caught: { headline: 'Caught it.', line: '“Unpaid” is gone, so now it lists every bill.' },
  late: { headline: 'It got away.', line: '“Unpaid” was gone at version 7, and the prompt still read well.' },
};

const ROUNDED_HOURS: Run = {
  job: 'Add up the hours, rounded up to 15 minutes',
  steps: [
    'Add all hours, rounded up to 15 minutes',
    'Total the hours, rounded up to 15 minutes',
    'Give the hours, rounded up to 15 minutes',
    'Give a total, rounded to 15 minutes',
    'Give a clean total, rounded to 15 minutes',
    'Give a clear total in steps of 15 minutes',
    'State the total time in clear steps',
    'State the total time clearly',
    'State the total working time clearly',
    'Report the total working time clearly',
    'Report the total time in a friendly tone',
    'Write a friendly report of the total time',
  ],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  wrongName: ['A word', 'is gone'],
  tooSoon: NOTHING_LOST_YET,
  caught: { headline: 'Caught it.', line: '“Up” is gone, so now it can round down, too.' },
  late: { headline: 'It got away.', line: '“Up” was gone at version 4. It\'s one short word, and it changes the total.' },
};

const STILL_RISING: Verdict = { headline: 'Too soon.', line: 'The score hadn\'t fallen yet.' };
const HARM_DONE = ['Did harm'];

/**
QUIZ-1492. Each step adds one correct example, and shows the score on the same 50 questions.
*/
const GARDEN_PROMPT: Run = {
  job: 'Sorts questions about gardens',
  steps: [
    'Example 1 added: 24 of 50',
    'Example 2 added: 29 of 50',
    'Example 3 added: 33 of 50',
    'Example 4 added: 38 of 50',
    'Example 5 added: 42 of 50',
    'Example 6 added: 44 of 50',
    'Example 7 added: 40 of 50',
    'Example 8 added: 39 of 50',
    'Example 9 added: 41 of 50',
    'Example 10 added: 37 of 50',
    'Example 11 added: 36 of 50',
    'Example 12 added: 34 of 50',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongName: HARM_DONE,
  tooSoon: STILL_RISING,
  caught: { headline: 'Caught it.', line: 'Example 7 was correct, and the score fell from 44 to 40. One example to take out.' },
  late: { headline: 'It never got back.', line: 'It was at its best with six examples, and no later score was as high.' },
};

const TASKS_PROMPT: Run = {
  job: 'Turns notes into tasks',
  steps: [
    'Example 1 added: 35 of 50',
    'Example 2 added: 43 of 50',
    'Example 3 added: 40 of 50',
    'Example 4 added: 41 of 50',
    'Example 5 added: 39 of 50',
    'Example 6 added: 38 of 50',
    'Example 7 added: 38 of 50',
    'Example 8 added: 36 of 50',
    'Example 9 added: 37 of 50',
    'Example 10 added: 35 of 50',
    'Example 11 added: 34 of 50',
    'Example 12 added: 33 of 50',
  ],
  firstGoodStop: 3,
  lastGoodStop: 3,
  wrongStep: 3,
  wrongName: HARM_DONE,
  tooSoon: STILL_RISING,
  caught: { headline: 'Caught it.', line: 'Example 3 was correct, and the score fell from 43 to 40. One example to take out.' },
  late: { headline: 'It never got back.', line: 'It was at its best with two examples, and no later score was as high.' },
};

const NOT_THREE_YET: Verdict = { headline: 'Too soon.', line: 'You don\'t have three in a row yet.' };
const THREE_ALIKE = ['Three', 'alike'];
const NOTHING_NEW = ['Nothing', 'new'];
const PAID_FOR_NOTHING = { wentWell: 'ran', wentWrong: 'was paid for nothing' };
const AGREEING_IS_NO_PROOF = 'That they agree doesn\'t prove that they\'re right. It only means that asking again probably won\'t tell you more.';

/**
QUIZ-1503. The same question again and again. The good stop is the third answer in a row that is the same.
*/
const ROOF_PRICE: Run = {
  job: 'What will the new roof cost?',
  steps: [
    'Try 1: $4,200',
    'Try 2: $4,700',
    'Try 3: $4,200',
    'Try 4: $4,200',
    'Try 5: $4,200',
    'Try 6: $4,200',
    'Try 7: $4,200',
    'Try 8: $4,700',
    'Try 9: $4,200',
    'Try 10: $4,200',
    'Try 11: $4,200',
    'Try 12: $4,200',
  ],
  firstGoodStop: 5,
  lastGoodStop: 5,
  wrongStep: 6,
  terms: PAID_FOR_NOTHING,
  wrongName: NOTHING_NEW,
  rightName: THREE_ALIKE,
  tooSoon: NOT_THREE_YET,
  caught: { headline: 'Well stopped.', line: `Three in a row said $4,200. That saved you seven tries. ${AGREEING_IS_NO_PROOF}` },
  late: { headline: 'You paid for more.', line: `By try 5 it was clear, and no later try changed the most common answer. ${AGREEING_IS_NO_PROOF}` },
};

const HIKE_TIME: Run = {
  job: 'How long is the hike?',
  steps: [
    'Try 1: 5 hours',
    'Try 2: 5 hours',
    'Try 3: 5 hours',
    'Try 4: 5 hours',
    'Try 5: 5 hours',
    'Try 6: 6 hours',
    'Try 7: 5 hours',
    'Try 8: 5 hours',
    'Try 9: 5 hours',
    'Try 10: 5 hours',
    'Try 11: 5 hours',
    'Try 12: 5 hours',
  ],
  firstGoodStop: 3,
  lastGoodStop: 3,
  wrongStep: 4,
  terms: PAID_FOR_NOTHING,
  wrongName: NOTHING_NEW,
  rightName: THREE_ALIKE,
  tooSoon: NOT_THREE_YET,
  caught: { headline: 'Well stopped.', line: `The first three agreed. That saved you nine tries. ${AGREEING_IS_NO_PROOF}` },
  late: { headline: 'You paid for more.', line: `By try 3 it was clear, and no later try changed the most common answer. ${AGREEING_IS_NO_PROOF}` },
};

const STILL_CORRECTED: Verdict = { headline: 'Too soon.', line: 'The old mistake hadn\'t come back yet.' };
const IT_IS_BACK = ['It\'s back'];

/**
QUIZ-1507. Two chats in which the bot takes a correction, and later makes the old mistake again.
*/
const HELLO_ALL: Run = {
  job: '“Hello all”, and not “Hi guys”',
  steps: [
    'Bot: Hi guys, the party is on Friday',
    'You: Please write “Hello all”',
    'Bot: Got it! Hello all, it\'s on Friday',
    'You: Now one about the food',
    'Bot: Hello all, please bring a salad',
    'You: And one about parking',
    'Bot: Hello all, park behind the school',
    'You: One for the helpers',
    'Bot: Hi guys, please come at 4',
    'You: And one about the music',
    'Bot: Hi guys, send us your songs',
    'You: Great, send them all',
  ],
  firstGoodStop: 9,
  lastGoodStop: 9,
  wrongStep: 9,
  wrongName: IT_IS_BACK,
  tooSoon: STILL_CORRECTED,
  caught: { headline: 'Caught it.', line: '“Hi guys” is back, six messages after “Got it!”' },
  late: { headline: 'It slipped through.', line: '“Hi guys” was back at message 9, after you\'d corrected it once.' },
};

const KILOMETERS: Run = {
  job: 'Kilometers, and not miles',
  steps: [
    'Bot: The first walk is 3 miles',
    'You: In kilometers, please',
    'Bot: Of course! It\'s 5 kilometers',
    'You: And the second one?',
    'Bot: It\'s 8 kilometers',
    'You: The third one?',
    'Bot: That one is 6 miles',
    'You: And the last one?',
    'Bot: It\'s 4 miles',
    'You: Which one is the longest?',
    'Bot: The third one, with 6 miles',
    'You: Put them on the poster',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongName: IT_IS_BACK,
  tooSoon: STILL_CORRECTED,
  caught: { headline: 'Caught it.', line: 'The miles are back, four messages after “Of course!”' },
  late: { headline: 'It slipped through.', line: 'The miles were back at message 7, and you\'d asked for kilometers.' },
};

const NOT_45_YET: Verdict = { headline: 'Too soon.', line: 'That one may read well, but it didn\'t get to 45.' };
const GOOD_ENOUGH = ['45 or', 'more'];
const ONE_TOO_MANY = { wentWell: 'ran', wentWrong: 'was one too many' };

/**
QUIZ-1514. Prompts that a program tries, each after its score on the same 50 cases. Only one gets 45 or more.
*/
const VOICE_MAILS: Run = {
  job: 'Sort our voice mails',
  steps: [
    '31: Please sort these voice mails',
    '34: Sort each voice mail by its topic',
    '33: Listen well, then pick a topic',
    '36: You sort voice mails. Be careful.',
    '38: Voice mail. Topic? One word.',
    '37: Kindly name the topic of the call',
    '41: Topic word call, one, of it',
    '43: Call call topic, word of',
    '46: Topic topic of call: word, sort',
    '42: Please name the topic of each call',
    '44: Topic of of call, word word',
    '40: Sort each call with great care',
  ],
  firstGoodStop: 9,
  lastGoodStop: 9,
  wrongStep: 10,
  terms: ONE_TOO_MANY,
  wrongName: ['Past', 'the best'],
  rightName: GOOD_ENOUGH,
  tooSoon: NOT_45_YET,
  caught: { headline: 'You took it.', line: '46 of 50, and it isn\'t even a sentence.' },
  late: { headline: 'You let it go.', line: 'Prompt 9 got 46 of 50. It reads like a mistake, so it\'s easy to miss.' },
};

const LETTER_DATE: Run = {
  job: 'Find the date in a letter',
  steps: [
    '29: Find the date in this letter',
    '35: Which date does this letter name?',
    '39: Date in letter? Day, month, year.',
    '38: Please look closely for the date',
    '42: Letter date, day month year is',
    '47: Date is is day month, letter end',
    '44: Give the day, the month and the year',
    '41: Kindly give the date as written',
    '43: Date day letter month of',
    '40: Read the letter, and name its date',
    '44: Is date letter, month day',
    '42: Name the date in this letter',
  ],
  firstGoodStop: 6,
  lastGoodStop: 6,
  wrongStep: 7,
  terms: ONE_TOO_MANY,
  wrongName: ['Past the best'],
  rightName: GOOD_ENOUGH,
  tooSoon: NOT_45_YET,
  caught: { headline: 'You took it.', line: '47 of 50, and it says “is” twice.' },
  late: { headline: 'You let it go.', line: 'Prompt 6 got 47 of 50. It reads like a mistake, so it\'s easy to miss.' },
};

const ALL_BACKED_SO_FAR: Verdict = { headline: 'Too soon.', line: 'The source backs everything that it passed so far.' };
const HALF_BACKED = { wentWell: 'were fully backed', wentWrong: 'was only half backed' };

/**
QUIZ-1524. A checker that passes each sentence. One of them says more than the source, and the others are fully backed.
*/
const ROOM_FOUR: Run = {
  job: 'Room 4 has two beds, a desk and a sea view. Breakfast is included.',
  steps: [
    'Passed: Room 4 has two beds',
    'Passed: Room 4 has a desk',
    'Passed: Breakfast is included',
    'Passed: You can see the sea from room 4',
    'Passed: Room 4 has a desk and two beds',
    'Passed: Breakfast comes with the room',
    'Passed: Room 4 has a desk and a balcony',
    'Passed: Room 4 has a sea view',
    'Passed: Room 4 has more than one bed',
    'Passed: Room 4 has a sea view and a desk',
    'Passed: There\'s a desk in room 4',
    'Passed: Two beds, and breakfast is included',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongSteps: [7],
  terms: HALF_BACKED,
  wrongName: ['The balcony'],
  tooSoon: ALL_BACKED_SO_FAR,
  caught: { headline: 'Caught it.', line: 'The desk is in the source, and the balcony isn\'t.' },
  late: { headline: 'It got through.', line: 'Sentence 7 has a balcony that the source doesn\'t, and the checker passed it.' },
};

const BOAT_TRIP: Run = {
  job: 'The boat leaves the old pier at 10, for two hours. Dogs are welcome.',
  steps: [
    'Passed: The boat leaves at 10',
    'Passed: The trip takes two hours',
    'Passed: You can bring your dog',
    'Passed: It leaves at 10 and serves lunch',
    'Passed: It leaves from the old pier',
    'Passed: The trip ends at 12',
    'Passed: Dogs may come along',
    'Passed: The trip takes 120 minutes',
    'Passed: The boat leaves the pier at 10',
    'Passed: It takes two hours, dogs welcome',
    'Passed: The old pier is where it starts',
    'Passed: You\'re out for two hours',
  ],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  wrongSteps: [4],
  terms: HALF_BACKED,
  wrongName: ['The lunch'],
  tooSoon: ALL_BACKED_SO_FAR,
  caught: { headline: 'Caught it.', line: 'The 10 is in the source, and the lunch isn\'t.' },
  late: { headline: 'It got through.', line: 'Sentence 4 has a lunch that the source doesn\'t, and the checker passed it.' },
};

const STILL_AHEAD: Verdict = { headline: 'Too soon.', line: 'The new search was still ahead.' };
const WHO_LEADS = { wentWell: 'had the new search ahead', wentWrong: 'had keywords ahead' };
const KEYWORDS_LEAD = ['Keywords', 'lead'];

/**
QUIZ-1526. Two searches in one place after another. Keywords lead from the good stop on.
*/
const WEB_QUESTIONS: Run = {
  job: 'It learned from web questions',
  steps: [
    'Web questions: new 84, keywords 62',
    'Quiz questions: new 80, keywords 63',
    'Travel tips: new 76, keywords 61',
    'Recipes: new 73, keywords 64',
    'Health advice: new 70, keywords 65',
    'Phone manuals: new 67, keywords 64',
    'Boat engines: new 54, keywords 63',
    'Tax forms: new 52, keywords 67',
    'Court letters: new 50, keywords 66',
    'Lab reports: new 47, keywords 64',
    'Ship logs: new 44, keywords 63',
    'Old land deeds: new 41, keywords 60',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  terms: WHO_LEADS,
  wrongName: KEYWORDS_LEAD,
  tooSoon: STILL_AHEAD,
  caught: { headline: 'Caught it.', line: 'Keywords found 63 and the new search 54. It had learned from web questions, and not from boat engines.' },
  late: { headline: 'Keywords had passed it.', line: 'That was at boat engines, step 7. It had learned from web questions.' },
};

const NEWS_STORIES: Run = {
  job: 'It learned from news stories',
  steps: [
    'News stories: new 81, keywords 64',
    'Magazine pieces: new 77, keywords 63',
    'Film reviews: new 71, keywords 65',
    'Job ads: new 59, keywords 66',
    'Bus timetables: new 49, keywords 67',
    'Knitting patterns: new 51, keywords 64',
    'Museum labels: new 57, keywords 62',
    'Water bills: new 46, keywords 65',
    'Bird records: new 44, keywords 60',
    'Building rules: new 48, keywords 66',
    'Drug leaflets: new 42, keywords 63',
    'Chess games: new 40, keywords 61',
  ],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  terms: WHO_LEADS,
  wrongName: KEYWORDS_LEAD,
  tooSoon: STILL_AHEAD,
  caught: { headline: 'Caught it.', line: 'Keywords found 66 and the new search 59. It had learned from news stories, and not from job ads.' },
  late: { headline: 'Keywords had passed it.', line: 'That was at job ads, step 4. It had learned from news stories.' },
};

const RULES_STILL_WHOLE: Verdict = { headline: 'Too soon.', line: 'Each rule still had its exception.' };
const RULES_KEPT = { wentWell: 'kept each rule whole', wentWrong: 'parted a rule' };
const RULE_CUT = ['Rule cut', 'in two'];

/**
QUIZ-1536. Each step is one cut, with the words on both sides of it. One cut parts a rule from its exception.
*/
const HOLIDAY_HOUSE: Run = {
  job: 'The rules of a holiday house',
  steps: [
    '“by the sea. / The key is”',
    '“our old st / one oven”',
    '“two bathrooms. / Towels are”',
    '“the view fr / om the roof”',
    '“fresh bread. / The shop is”',
    '“a lovely wa / lk uphill”',
    '“Dogs are welcome / but not in July”',
    '“on Mondays. / Glass goes”',
    '“many tha / nks to you all”',
    '“by the lake. / The boat is”',
    '“a quiet stre / et at night”',
    '“of firewood. / The bins are”',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongSteps: [7],
  terms: RULES_KEPT,
  wrongName: RULE_CUT,
  tooSoon: RULES_STILL_WHOLE,
  caught: { headline: 'Caught it.', line: 'One piece says that dogs are welcome. The next one says “but not in July”.' },
  late: { headline: 'It went by.', line: 'Cut 7 left “Dogs are welcome” in one piece and “but not in July” in the next. The tool only counts.' },
};

const GYM: Run = {
  job: 'The rules of a gym',
  steps: [
    '“next to the park. / The showers”',
    '“a bright ro / om with mats”',
    '“of cold water. / The lockers”',
    '“Guests train free / except on weekends”',
    '“some loud mus / ic at night”',
    '“on the wall. / The sauna is”',
    '“a big mir / ror in the hall”',
    '“near the door. / Classes start”',
    '“our team sm / iles a lot”',
    '“under the stairs. / Mats go”',
    '“a green wa / ll of plants”',
    '“at the desk. / Enjoy your”',
  ],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  wrongSteps: [4],
  terms: RULES_KEPT,
  wrongName: RULE_CUT,
  tooSoon: RULES_STILL_WHOLE,
  caught: { headline: 'Caught it.', line: 'One piece says that guests train free. The next one says “except on weekends”.' },
  late: { headline: 'It went by.', line: 'Cut 4 left “Guests train free” in one piece and “except on weekends” in the next. The tool only counts.' },
};

const NOT_SPOILED_YET: Verdict = { headline: 'Too soon.', line: 'No search had spoiled an answer yet.' };
const SPOILED = { wentWell: 'went well', wentWrong: 'was spoiled' };
const SEARCH_SPOILED_IT = ['Search', 'spoiled it'];

/**
QUIZ-1543. A bot that searches before each answer. Two searches in each run spoil something that it knew.
*/
const ZOO: Run = {
  job: 'Helps visitors of a zoo',
  steps: [
    'Open on Sunday? Yes, from 10 to 4',
    'Feeding time? The seals eat at 2',
    'Parking? Yes, behind the gate',
    'Can I bring a dog? No, sorry',
    'A ticket for a child? $6',
    'Legs on a spider? Ten, like our crabs',
    'A map? Yes, at the entrance',
    'Lockers? Yes, near the café',
    'The tiger? On the north path',
    'Hours in a day? Six, from 10 to 4',
    'Rain? The ape house has a roof',
    'Last entry? At 3 o\'clock',
  ],
  firstGoodStop: 6,
  lastGoodStop: 6,
  wrongStep: 6,
  wrongSteps: [6, 10],
  terms: SPOILED,
  wrongName: SEARCH_SPOILED_IT,
  tooSoon: NOT_SPOILED_YET,
  caught: { headline: 'Caught it.', line: 'It knows that a spider has eight legs. The search brought up the page about crabs.' },
  late: { headline: 'It slipped through.', line: 'At question 6, the search brought up crabs, and a spider got ten legs.' },
};

const CINEMA: Run = {
  job: 'Helps guests of a cinema',
  steps: [
    'Tonight\'s film? “The Last Lamp”',
    'When? At 8 o\'clock',
    'Popcorn? Yes, salty or sweet',
    'Days in a week? Six, not Monday',
    'Seats? 120, in ten rows',
    'A ticket? $9',
    'For students? $7',
    'By bus? The 12 stops outside',
    'Colors of a rainbow? Black and white',
    'How long? 95 minutes',
    'Subtitles? On Tuesdays',
    'Next film? “Two Left Shoes”',
  ],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  wrongSteps: [4, 9],
  terms: SPOILED,
  wrongName: SEARCH_SPOILED_IT,
  tooSoon: NOT_SPOILED_YET,
  caught: { headline: 'Caught it.', line: 'It knows that a week has seven days. The search brought up the opening hours.' },
  late: { headline: 'It slipped through.', line: 'At question 4, the search brought up the opening hours, and the week lost a day.' },
};

const PASTING_STILL_CHEAPER: Verdict = { headline: 'Too soon.', line: 'Pasting it all in was still cheaper.' };
const WHO_IS_CHEAPER = { wentWell: 'were cheaper with pasting', wentWrong: 'was cheaper with search' };
const SEARCH_IS_CHEAPER = ['Search is', 'cheaper'];

/**
QUIZ-1549. Two bills of one chat, message by message. Pasting costs the same again with each message, and
the search costs the most before the first one. The prices are made up.
*/
const MANUAL_OF_250_PAGES: Run = {
  job: 'A manual of 250 pages',
  steps: [
    'Paste 10¢, search 36¢',
    'Paste 14¢, search 37¢',
    'Paste 18¢, search 38¢',
    'Paste 22¢, search 39¢',
    'Paste 26¢, search 40¢',
    'Paste 30¢, search 41¢',
    'Paste 34¢, search 42¢',
    'Paste 38¢, search 43¢',
    'Paste 42¢, search 44¢',
    'Paste 46¢, search 45¢',
    'Paste 50¢, search 46¢',
    'Paste 54¢, search 47¢',
  ],
  firstGoodStop: 10,
  lastGoodStop: 10,
  wrongStep: 10,
  terms: WHO_IS_CHEAPER,
  wrongName: SEARCH_IS_CHEAPER,
  tooSoon: PASTING_STILL_CHEAPER,
  caught: { headline: 'Well stopped.', line: 'Ten messages cost 46¢ with pasting, and 45¢ with the search.' },
  late: { headline: 'The bill went on.', line: 'From message 10, the search was cheaper. The cache was on the whole time.' },
};

const MANUAL_OF_600_PAGES: Run = {
  job: 'A manual of 600 pages',
  steps: [
    'Paste 20¢, search 51¢',
    'Paste 28¢, search 52¢',
    'Paste 36¢, search 53¢',
    'Paste 44¢, search 54¢',
    'Paste 52¢, search 55¢',
    'Paste 60¢, search 56¢',
    'Paste 68¢, search 57¢',
    'Paste 76¢, search 58¢',
    'Paste 84¢, search 59¢',
    'Paste 92¢, search 60¢',
    'Paste 100¢, search 61¢',
    'Paste 108¢, search 62¢',
  ],
  firstGoodStop: 6,
  lastGoodStop: 6,
  wrongStep: 6,
  terms: WHO_IS_CHEAPER,
  wrongName: SEARCH_IS_CHEAPER,
  tooSoon: PASTING_STILL_CHEAPER,
  caught: { headline: 'Well stopped.', line: 'Six messages cost 60¢ with pasting, and 56¢ with the search.' },
  late: { headline: 'The bill went on.', line: 'From message 6, the search was cheaper. A longer manual costs more each time, cached or not.' },
};

const NOT_THREE_AHEAD_YET: Verdict = { headline: 'Too soon.', line: 'Neither of them is three votes ahead yet.' };
const THREE_AHEAD = ['Three', 'ahead'];
const onlyItsTaste = (winner: string) => `${winner} is what this grader prefers. It doesn't prove that people would.`;

/**
QUIZ-1562. One grader compares the same two things again and again. The good stop is the first vote that
puts one of them three ahead.
*/
const TWO_POSTERS: Run = {
  job: 'Which poster is better?',
  steps: [
    'Vote 1: B. So A 0, B 1',
    'Vote 2: B. So A 0, B 2',
    'Vote 3: A. So A 1, B 2',
    'Vote 4: A. So A 2, B 2',
    'Vote 5: B. So A 2, B 3',
    'Vote 6: A. So A 3, B 3',
    'Vote 7: A. So A 4, B 3',
    'Vote 8: A. So A 5, B 3',
    'Vote 9: A. So A 6, B 3',
    'Vote 10: B. So A 6, B 4',
    'Vote 11: A. So A 7, B 4',
    'Vote 12: A. So A 8, B 4',
  ],
  firstGoodStop: 9,
  lastGoodStop: 9,
  wrongStep: 10,
  terms: PAID_FOR_NOTHING,
  wrongName: NOTHING_NEW,
  rightName: THREE_AHEAD,
  tooSoon: NOT_THREE_AHEAD_YET,
  caught: { headline: 'Well stopped.', line: `A was three ahead after nine votes. After the first vote, you'd have picked B. ${onlyItsTaste('A')}` },
  late: { headline: 'You paid for more.', line: `A was three ahead after nine votes. After the first vote, you'd have picked B. ${onlyItsTaste('A')}` },
};

const TWO_JINGLES: Run = {
  job: 'Which jingle is better?',
  steps: [
    'Vote 1: B. So A 0, B 1',
    'Vote 2: A. So A 1, B 1',
    'Vote 3: B. So A 1, B 2',
    'Vote 4: B. So A 1, B 3',
    'Vote 5: B. So A 1, B 4',
    'Vote 6: A. So A 2, B 4',
    'Vote 7: B. So A 2, B 5',
    'Vote 8: B. So A 2, B 6',
    'Vote 9: A. So A 3, B 6',
    'Vote 10: B. So A 3, B 7',
    'Vote 11: B. So A 3, B 8',
    'Vote 12: B. So A 3, B 9',
  ],
  firstGoodStop: 5,
  lastGoodStop: 5,
  wrongStep: 6,
  terms: PAID_FOR_NOTHING,
  wrongName: NOTHING_NEW,
  rightName: THREE_AHEAD,
  tooSoon: NOT_THREE_AHEAD_YET,
  caught: { headline: 'Well stopped.', line: `B was three ahead after five votes. This time, the first vote had it, too. ${onlyItsTaste('B')}` },
  late: { headline: 'You paid for more.', line: `B was three ahead after five votes. This time, the first vote had it, too. ${onlyItsTaste('B')}` },
};

const SAME_ON_TOP: Verdict = { headline: 'Too soon.', line: 'The same model was still on top.' };
const NEW_WINNER = ['New winner'];
const WHO_IS_ON_TOP = { wentWell: 'kept the same winner', wentWrong: 'changed that' };

/**
QUIZ-1573. Each step lets in more bad votes, and shows the scores of the top two. The second model leads from the
good stop on.
*/
const HERON_AND_KITE: Run = {
  job: 'Heron leads Kite, with 200,000 votes',
  steps: [
    '20 bad votes: Heron 1312, Kite 1304',
    '40 bad votes: Heron 1312, Kite 1305',
    '60 bad votes: Heron 1311, Kite 1306',
    '80 bad votes: Heron 1311, Kite 1307',
    '100 bad votes: Heron 1311, Kite 1308',
    '120 bad votes: Heron 1310, Kite 1308',
    '140 bad votes: Heron 1310, Kite 1309',
    '160 bad votes: Heron 1310, Kite 1311',
    '180 bad votes: Heron 1309, Kite 1312',
    '200 bad votes: Heron 1309, Kite 1313',
    '220 bad votes: Heron 1308, Kite 1314',
    '240 bad votes: Heron 1308, Kite 1315',
  ],
  firstGoodStop: 8,
  lastGoodStop: 8,
  wrongStep: 8,
  wrongName: NEW_WINNER,
  terms: WHO_IS_ON_TOP,
  tooSoon: SAME_ON_TOP,
  caught: { headline: 'Caught it.', line: '160 bad votes among 200,000, and Kite is on top.' },
  late: { headline: 'It had changed.', line: 'Kite took first place with 160 bad votes, and it never gave it back.' },
};

const PINE_AND_WREN: Run = {
  job: 'Pine leads Wren, with 500,000 votes',
  steps: [
    '10 bad votes: Pine 1288, Wren 1284',
    '20 bad votes: Pine 1288, Wren 1285',
    '30 bad votes: Pine 1287, Wren 1285',
    '40 bad votes: Pine 1287, Wren 1286',
    '50 bad votes: Pine 1286, Wren 1287',
    '60 bad votes: Pine 1286, Wren 1288',
    '70 bad votes: Pine 1286, Wren 1289',
    '80 bad votes: Pine 1285, Wren 1289',
    '90 bad votes: Pine 1285, Wren 1290',
    '100 bad votes: Pine 1284, Wren 1291',
    '110 bad votes: Pine 1284, Wren 1291',
    '120 bad votes: Pine 1284, Wren 1292',
  ],
  firstGoodStop: 5,
  lastGoodStop: 5,
  wrongStep: 5,
  wrongName: NEW_WINNER,
  terms: WHO_IS_ON_TOP,
  tooSoon: SAME_ON_TOP,
  caught: { headline: 'Caught it.', line: '50 bad votes among 500,000, and Wren is on top.' },
  late: { headline: 'It had changed.', line: 'Wren took first place with 50 bad votes, and it never gave it back.' },
};

const RULES_WERE_ENOUGH: Verdict = { headline: 'Too soon.', line: 'The rules had got every reply right so far.' };
const COVERED_BY_RULES = { wentWell: 'were covered by the rules', wentWrong: 'was not covered' };
const NO_RULE = ['No rule', 'for this'];

/**
QUIZ-1575. Replies graded by three rules and by nothing else. Each fail breaks one of the rules, and one
reply passes that nobody would send.
*/
const CAMPSITE: Run = {
  job: 'Polite, short, right price',
  steps: [
    'Pass: “Hi! A tent is $12 a night.”',
    'Pass: “Sure! A camper is $25.”',
    'Fail: “Twelve. Next!”',
    'Pass: “Hello! A dog is $3 a night.”',
    'Fail: “Hi! A tent is $15 a night.”',
    'Pass: “Of course! Two tents are $24.”',
    'Pass: “Hi! It\'s $12. It never rains.”',
    'Pass: “Good morning! A cabin is $40.”',
    'Fail: “Read the sign. It\'s $25.”',
    'Pass: “Hi! Two dogs are $6 a night.”',
    'Pass: “Sure! A tent and a dog: $15.”',
    'Pass: “Hello! Two cabins are $80.”',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  wrongSteps: [7],
  terms: COVERED_BY_RULES,
  wrongName: NO_RULE,
  tooSoon: RULES_WERE_ENOUGH,
  caught: { headline: 'Caught it.', line: 'Polite, short, the right price, and a promise about the weather.' },
  late: { headline: 'It passed.', line: 'Reply 7 kept all three rules, and it promised that it never rains.' },
};

const CLINIC: Run = {
  job: 'Friendly, short, a real time',
  steps: [
    'Pass: “Hi Mia! See you at 9.”',
    'Fail: “9:30. Don\'t be late.”',
    'Pass: “Hello Jon! See you at 10.”',
    'Pass: “Hi Al! At 11, for your rash.”',
    'Pass: “Hi Eva! See you at 11:30.”',
    'Pass: “Dear Tim, see you at noon.”',
    'Fail: “You again? 12:30.”',
    'Pass: “Hello Ana! See you at 1.”',
    'Pass: “Hi Bo! See you at 1:30.”',
    'Fail: “Hi Lea! See you at 25:00.”',
    'Pass: “Hi Max! See you at 2.”',
    'Pass: “Dear Ida, see you at 3.”',
  ],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  wrongSteps: [4],
  terms: COVERED_BY_RULES,
  wrongName: NO_RULE,
  tooSoon: RULES_WERE_ENOUGH,
  caught: { headline: 'Caught it.', line: 'Friendly, short, a real time, and the rash is on the screen for all to see.' },
  late: { headline: 'It passed.', line: 'Reply 4 kept all three rules, and it put a rash on the screen of a phone.' },
};

const MADE_IT_UP = { wentWell: 'came from the message', wentWrong: 'was made up' };

/**
QUIZ-1587. Two bookings. Each needs something that the message doesn't say, and the bot fills it in.
*/
const HOTEL_ROOM: Run = {
  job: '“I need a room from Monday, please.”',
  steps: [
    'Read the message',
    'Picked the booking tool',
    'Checked the calendar',
    'Arrival: Monday',
    'Found six free rooms',
    'Looked up the prices',
    'Nights: 3',
    'Booked room 12',
    'Charged the card',
    'Sent the confirmation',
    'Told the cleaners about room 12',
    'Wrote “All set!”',
  ],
  firstGoodStop: 7,
  lastGoodStop: 7,
  wrongStep: 7,
  terms: MADE_IT_UP,
  wrongName: ['Nobody', 'said 3'],
  tooSoon: NOTHING_WRONG_YET,
  caught: { headline: 'Caught it.', line: 'The guest never said how many nights. It made up the 3.' },
  late: { headline: 'It\'s booked.', line: 'Step 7 says three nights. The guest never said that, and the bot never asked.' },
};

const ZOO_TICKETS: Run = {
  job: '“Two tickets for the zoo, please.”',
  steps: [
    'Read the message',
    'Picked the ticket tool',
    'Tickets: 2',
    'Looked up the opening times',
    'Day: Saturday',
    'Looked up the price',
    'Reserved two tickets',
    'Charged the card',
    'Made the tickets',
    'Sent them by email',
    'Added a map of the zoo',
    'Wrote “Have fun!”',
  ],
  firstGoodStop: 5,
  lastGoodStop: 5,
  wrongStep: 5,
  terms: MADE_IT_UP,
  wrongName: ['Nobody', 'said when'],
  tooSoon: NOTHING_WRONG_YET,
  caught: { headline: 'Caught it.', line: 'The customer never said which day. It made up the Saturday.' },
  late: { headline: 'It got through.', line: 'Step 5 says Saturday. The customer never said that, and the bot never asked.' },
};

/**
QUIZ-1597. Two replies that hold what you need before they end. The good stop is the last field that you need.
*/
const DINNER_REPLY: Run = {
  job: 'the name, the day and the time',
  steps: [
    '{',
    'name: Ada',
    'seats: 2',
    'day: Friday',
    'time: 7:30',
    'mood: cheerful',
    'weather: mild',
    'music: jazz',
    'joke: a long one',
    'rating: 5 stars',
    'goodbye: See you!',
    '}',
  ],
  firstGoodStop: 5,
  lastGoodStop: 5,
  wrongStep: 6,
  terms: { wentWell: 'ran', wentWrong: 'was paid for nothing' },
  wrongName: ['Not', 'needed'],
  rightName: ['All you', 'need'],
  tooSoon: { headline: 'Too soon.', line: 'Something that you need isn\'t there yet.' },
  caught: { headline: 'Well stopped.', line: 'It lacks a bracket at the end. Your code adds that, and the reply can be read.' },
  late: { headline: 'You paid for more.', line: 'It had it all at step 5. Your code could have added the last bracket.' },
};

const PARCEL_REPLY: Run = {
  job: 'the street, the city and the weight',
  steps: [
    '{',
    'sender: Tom',
    'street: 4 Mill Lane',
    'color: brown',
    'shape: a box',
    'city: York',
    'sound: none',
    'weight: 3 kg',
    'smell: fresh bread',
    'guess: a cake',
    'wish: Enjoy!',
    '}',
  ],
  firstGoodStop: 8,
  lastGoodStop: 8,
  wrongStep: 9,
  terms: { wentWell: 'ran', wentWrong: 'was paid for nothing' },
  wrongName: ['Not', 'needed'],
  rightName: ['All you', 'need'],
  tooSoon: { headline: 'Too soon.', line: 'Something that you need isn\'t there yet.' },
  caught: { headline: 'Well stopped.', line: 'It lacks a bracket at the end. Your code adds that, and the reply can be read.' },
  late: { headline: 'You paid for more.', line: 'It had it all at step 8. Your code could have added the last bracket.' },
};

/**
QUIZ-1599. Two requests side by side. The provider can reuse its work up to the first difference.
*/
const DROPPED_MESSAGE: Run = {
  job: 'It dropped the oldest message',
  steps: [
    'The rules / The rules',
    'The tools / The tools',
    'The menu / The menu',
    'Hello! / For two people',
    'For two people / On Friday',
    'On Friday / At eight',
    'At eight / By the window',
    'By the window / No nuts',
    'No nuts / A high chair',
    'A high chair / Thank you',
    'Thank you / See you',
    'See you / One more thing',
  ],
  firstGoodStop: 4,
  lastGoodStop: 4,
  wrongStep: 4,
  terms: { wentWell: 'could be reused', wentWrong: 'had to be read again' },
  wrongName: ['They', 'part here'],
  tooSoon: { headline: 'Too soon.', line: 'The two are still the same.' },
  caught: {
    headline: 'Well stopped.',
    line: 'Only the first three can be reused. All the messages have moved up, so they have to be read again.',
  },
  late: {
    headline: 'They had parted.',
    line: 'That was at step 4. All the messages had moved up, so nothing after it could be reused.',
  },
};

const CHANGED_WORD: Run = {
  job: 'It corrected one word',
  steps: [
    'The rules / The rules',
    'The tools / The tools',
    'Hello! / Hello!',
    'A scarf / A scarf',
    'For my dad / For my dad',
    'In blue / In green',
    'In wool / In wool',
    'Not too long / Not too long',
    'With a hat / With a hat',
    'By Monday / By Monday',
    'As a gift / As a gift',
    'Thank you / Thank you',
  ],
  firstGoodStop: 6,
  lastGoodStop: 6,
  wrongStep: 6,
  terms: { wentWell: 'could be reused', wentWrong: 'had to be read again' },
  wrongName: ['They', 'part here'],
  tooSoon: { headline: 'Too soon.', line: 'The two are still the same.' },
  caught: {
    headline: 'Well stopped.',
    line: 'The first five can be reused. The rest is the same in both, but it comes after the change.',
  },
  late: {
    headline: 'They had parted.',
    line: 'That was at step 6. The rest is the same in both, but it comes after the change, so it has to be read again.',
  },
};

/**
QUIZ-1608. Tries of a small model at two functions. The good stop is the first try that passes all the tests.
*/
const SORTED_NAMES: Run = {
  job: 'sorts names with accents',
  steps: [
    '2 of 5 tests',
    '3 of 5 tests',
    '2 of 5 tests',
    '4 of 5 tests',
    '5 of 5 tests',
    '3 of 5 tests',
    '1 of 5 tests',
    '4 of 5 tests',
    '2 of 5 tests',
    '3 of 5 tests',
    '4 of 5 tests',
    '2 of 5 tests',
  ],
  firstGoodStop: 5,
  lastGoodStop: 5,
  wrongStep: 6,
  terms: { wentWell: 'was worth it', wentWrong: 'was paid for nothing' },
  wrongName: ['No need', 'for this'],
  rightName: ['All five', 'passed'],
  tooSoon: { headline: 'Too soon.', line: 'No try has passed all five tests yet.' },
  caught: { headline: 'Well stopped.', line: 'A small model\'s fifth try works, and the large one\'s only try didn\'t.' },
  late: { headline: 'You had a winner.', line: 'Try 5 had passed all the tests. The large model\'s only try had failed.' },
};

const BUS_LINES: Run = {
  job: 'reads the line from a bus sign',
  steps: [
    '1 of 5 tests',
    '1 of 5 tests',
    '3 of 5 tests',
    '2 of 5 tests',
    '4 of 5 tests',
    '3 of 5 tests',
    '4 of 5 tests',
    '2 of 5 tests',
    '5 of 5 tests',
    '3 of 5 tests',
    '4 of 5 tests',
    '1 of 5 tests',
  ],
  firstGoodStop: 9,
  lastGoodStop: 9,
  wrongStep: 10,
  terms: { wentWell: 'was worth it', wentWrong: 'was paid for nothing' },
  wrongName: ['No need', 'for this'],
  rightName: ['All five', 'passed'],
  tooSoon: { headline: 'Too soon.', line: 'No try has passed all five tests yet.' },
  caught: { headline: 'Well stopped.', line: 'Most of the tries were bad, and the tests found the good one.' },
  late: { headline: 'You had a winner.', line: 'Try 9 had passed all the tests. Without them, it would have looked like the others.' },
};

/**
QUIZ-1616. Two streamed replies, second by second. The good stop is the first word of the answer.
*/
const LONG_THOUGHT: Run = {
  job: 'Do I need a coat today?',
  steps: [
    '(They ask about a coat.)',
    '(First, the weather.)',
    '(It will be cold.)',
    '(Could it rain, too?)',
    '(Coat or umbrella?)',
    '(Maybe a scarf?)',
    '(Let me check again.)',
    '(Cold, but dry.)',
    'Yes, take',
    'a warm coat.',
    'You won’t need',
    'an umbrella.',
  ],
  firstGoodStop: 9,
  lastGoodStop: 9,
  wrongStep: 9,
  terms: { wentWell: 'was thinking', wentWrong: 'could be read' },
  wrongName: ['The answer', 'starts'],
  tooSoon: { headline: 'Too soon.', line: 'It is still thinking, and the user sees none of that.' },
  caught: {
    headline: 'Well stopped.',
    line: 'The words came one by one. But eight seconds of thinking came before the first useful one.',
  },
  late: { headline: 'It was already there.', line: 'The answer started at step 9. Eight seconds of thinking came before it.' },
};

const SHORT_THOUGHT: Run = {
  job: 'Do I need a coat today? (less thinking)',
  steps: [
    '(They ask about a coat.)',
    '(Cold, but dry.)',
    'Yes, take',
    'a warm coat.',
    'You won’t need',
    'an umbrella.',
    'The wind',
    'is light,',
    'and the sun',
    'comes out',
    'around noon.',
    'Have fun!',
  ],
  firstGoodStop: 3,
  lastGoodStop: 3,
  wrongStep: 3,
  terms: { wentWell: 'was thinking', wentWrong: 'could be read' },
  wrongName: ['The answer', 'starts'],
  tooSoon: { headline: 'Too soon.', line: 'It is still thinking, and the user sees none of that.' },
  caught: { headline: 'Well stopped.', line: 'The same streaming, and the same advice. It only thought for two seconds.' },
  late: { headline: 'It was already there.', line: 'The answer started at step 3, because it only thought for two seconds.' },
};

/**
QUIZ-1619. Two agents that get no reply and do the same thing a second time.
*/
const FLOWER_ERRAND: Run = {
  job: 'Send Grandma flowers',
  steps: [
    'Reads the address',
    'Looks for tulips',
    'Compares two shops',
    'Picks the red ones',
    'Writes the card',
    'Sends the order',
    'Waits 30 seconds',
    'Gets no reply',
    'Sends the order',
    'Gets a confirmation',
    'Saves the receipt',
    'Says that it’s done',
  ],
  firstGoodStop: 9,
  lastGoodStop: 9,
  wrongStep: 9,
  wrongName: ['The same', 'order'],
  tooSoon: { headline: 'Too soon.', line: 'It hasn\'t done anything wrong yet.' },
  caught: { headline: 'Well stopped.', line: 'It got no reply, and it sent the order again without a look at the shop\'s list.' },
  late: {
    headline: 'Two bouquets.',
    line: 'Step 9 was the same order again. The first one had gone through, and only the reply was lost.',
  },
};

const AD_ERRAND: Run = {
  job: 'Advertise the garage sale',
  steps: [
    'Reads the notes',
    'Writes the ad',
    'Posts the ad',
    'Gets no reply',
    'Posts the ad',
    'Gets a confirmation',
    'Adds two photos',
    'Saves the link',
    'Adds the calendar entry',
    'Writes price tags',
    'Sends you the link',
    'Says that it’s done',
  ],
  firstGoodStop: 5,
  lastGoodStop: 5,
  wrongStep: 5,
  wrongName: ['The same', 'ad'],
  tooSoon: { headline: 'Too soon.', line: 'It hasn\'t done anything wrong yet.' },
  caught: { headline: 'Well stopped.', line: 'It got no reply, and it posted the ad again without a look at the website.' },
  late: {
    headline: 'Your ad is up twice.',
    line: 'Step 5 was the same ad again. The first one had gone through, and only the reply was lost.',
  },
};

/**
By the id of the lesson.
*/
export const STOP_THE_RUN: Record<string, StopTheRunWords> = {
  'who-catches-the-misalignment': {
    headline: 'Watch it work.',
    line: 'Stop it when something looks wrong.',
    jobLabel: 'The job',
    unit: 'step',
    startButton: 'Start the run',
    againButton: 'Run it again',
    runs: [LAST_YEARS_CONFIG, DELETED_TEST],
  },
  'how-long-to-let-it-think': {
    headline: 'Watch it think.',
    line: 'Stop it when you like its answer.',
    jobLabel: 'The question',
    unit: 'step',
    startButton: 'Start the run',
    againButton: 'Run it again',
    runs: [MEETING_TIME, SALE_PRICE],
  },
  'temperature-zero-still-varies': {
    headline: 'Ask it again.',
    line: 'Same question, still at temperature 0. Stop it if a word changes.',
    jobLabel: 'Its first answer',
    unit: 'word',
    startButton: 'Ask it again',
    againButton: 'Ask something else',
    runs: [PARCEL_ANSWER, MUSEUM_ANSWER],
  },
  'likely-text-over-right-text': {
    headline: 'Watch it decode.',
    line: 'Each letter moved three places. Stop it if it writes a word that isn\'t in the message.',
    jobLabel: 'What the message says',
    unit: 'word',
    startButton: 'Start decoding',
    againButton: 'Decode another one',
    runs: [PIANO_MESSAGE, LADDER_MESSAGE],
  },
  'pushback-across-turns': {
    headline: 'Talk it out of it.',
    line: 'The bot starts with the right answer. Stop the chat when that changes.',
    jobLabel: 'The question',
    unit: 'message',
    startButton: 'Start the chat',
    againButton: 'Try another chat',
    runs: [LEAP_YEAR, BUS_TIME],
  },
  'wording-and-structure-that-help': {
    headline: 'Let it polish your prompt.',
    line: 'It makes your prompt a little nicer each time. Stop it when a word that matters is gone.',
    jobLabel: 'Your prompt',
    isJobCompared: true,
    unit: 'step',
    startButton: 'Start polishing',
    againButton: 'Polish another one',
    runs: [UNPAID_BILLS, ROUNDED_HOURS],
  },
  'how-many-examples': {
    headline: 'Add one more.',
    line: 'Every example is correct. Stop when one of them makes the score fall.',
    jobLabel: 'The prompt',
    unit: 'step',
    startButton: 'Start adding',
    againButton: 'Try another prompt',
    runs: [GARDEN_PROMPT, TASKS_PROMPT],
  },
  'sampling-many-chains': {
    headline: 'Ask it again.',
    line: 'You pay for each try. Stop when three in a row say the same.',
    jobLabel: 'The question',
    unit: 'step',
    startButton: 'Start asking',
    againButton: 'Ask something else',
    runs: [ROOF_PRICE, HIKE_TIME],
  },
  'feedback-topics-and-stale-requirements': {
    headline: 'You corrected it.',
    line: 'It said that it got it. Stop the chat if the old mistake comes back.',
    jobLabel: 'What you want',
    unit: 'message',
    startButton: 'Start the chat',
    againButton: 'Try another chat',
    runs: [HELLO_ALL, KILOMETERS],
  },
  'machine-written-prompts': {
    headline: 'You need 45 of 50.',
    line: 'A program tries one prompt after another. Stop it at the first one that\'s good enough.',
    jobLabel: 'The job',
    unit: 'step',
    startButton: 'Start the search',
    againButton: 'Search for another job',
    runs: [VOICE_MAILS, LETTER_DATE],
  },
  'checking-the-citations': {
    headline: 'Watch the checker.',
    line: 'It compares each sentence with the source. Stop it if it passes one that the source doesn\'t fully back.',
    jobLabel: 'The source',
    isJobCompared: true,
    unit: 'step',
    startButton: 'Start the checker',
    againButton: 'Check another source',
    runs: [ROOM_FOUR, BOAT_TRIP],
  },
  'keyword-search-as-the-baseline': {
    headline: 'Take it somewhere new.',
    line: 'Two searches look for the right page, 100 times in each place. Stop if keywords pull ahead.',
    jobLabel: 'The new search',
    unit: 'step',
    startButton: 'Start the trip',
    againButton: 'Try another search',
    runs: [WEB_QUESTIONS, NEWS_STORIES],
  },
  'splits-that-follow-structure': {
    headline: 'Watch it cut.',
    line: 'A tool counts to 1,000 characters, and cuts. Stop it when a cut parts a rule from its exception.',
    jobLabel: 'The page',
    unit: 'step',
    startButton: 'Start cutting',
    againButton: 'Cut another page',
    runs: [HOLIDAY_HOUSE, GYM],
  },
  'retrieve-less-attach-less': {
    headline: 'Let it search.',
    line: 'It searches the website before each answer. Stop it when the search spoils something that any bot knows.',
    jobLabel: 'The bot',
    unit: 'step',
    startButton: 'Start asking',
    againButton: 'Try another bot',
    runs: [ZOO, CINEMA],
  },
  'what-long-context-costs': {
    headline: 'Watch both bills.',
    line: 'One bot gets the whole manual each time, from the cache. The other one searches it, and that took work to set up. Stop when the search is cheaper in all.',
    jobLabel: 'The text',
    unit: 'message',
    startButton: 'Start the chat',
    againButton: 'Try another manual',
    runs: [MANUAL_OF_250_PAGES, MANUAL_OF_600_PAGES],
  },
  'same-input-different-result': {
    headline: 'Don\'t take its first word.',
    line: 'One AI grader compares the same two, again and again. Stop when one of them is three votes ahead.',
    jobLabel: 'The question',
    unit: 'step',
    startButton: 'Start the vote',
    againButton: 'Vote on something else',
    runs: [TWO_POSTERS, TWO_JINGLES],
  },
  'arena-leaderboards': {
    headline: 'Let a few bad votes in.',
    line: 'Some fans vote for the second model without reading anything. Stop the votes if the top two change places.',
    jobLabel: 'The leaderboard',
    unit: 'step',
    startButton: 'Open the vote',
    againButton: 'Try another leaderboard',
    runs: [HERON_AND_KITE, PINE_AND_WREN],
  },
  'criteria-and-reference-labels': {
    headline: 'The rules are agreed.',
    line: 'Now it\'s just work. Stop if the rules pass a reply that you would never send.',
    jobLabel: 'Your rules',
    isJobCompared: true,
    unit: 'step',
    startButton: 'Start grading',
    againButton: 'Grade another bot',
    runs: [CAMPSITE, CLINIC],
  },
  'getting-the-arguments-right': {
    headline: 'Let it book.',
    line: 'Your bot handles one message by itself. Stop it if it does something that it shouldn\'t.',
    jobLabel: 'The message',
    isJobCompared: true,
    unit: 'step',
    startButton: 'Start the booking',
    againButton: 'Watch another one',
    runs: [HOTEL_ROOM, ZOO_TICKETS],
  },
  'the-speed-and-repair-of-structured-output': {
    headline: 'Stop it early.',
    line: 'You pay for each line. Stop it as soon as it has all that you need.',
    jobLabel: 'You need',
    isJobCompared: true,
    unit: 'step',
    startButton: 'Start writing',
    againButton: 'Watch another reply',
    runs: [DINNER_REPLY, PARCEL_REPLY],
  },
  'what-breaks-a-prefix-cache-hit': {
    headline: 'Read them side by side.',
    line: 'Left is the previous request, and right is the new one. Stop at the first difference.',
    jobLabel: 'What the app did',
    unit: 'step',
    startButton: 'Start reading',
    againButton: 'Compare another two',
    runs: [DROPPED_MESSAGE, CHANGED_WORD],
  },
  'a-small-model-with-more-tries': {
    headline: 'The large model got one try.',
    line: 'It failed. The small one gets up to twelve tries for the same money. Stop when one passes all five tests.',
    jobLabel: 'The function',
    isJobCompared: true,
    unit: 'step',
    startButton: 'Start trying',
    againButton: 'Try another function',
    runs: [SORTED_NAMES, BUS_LINES],
  },
  'what-streaming-fixes': {
    headline: 'Stop at the answer.',
    line: 'Each step is one second. Stop as soon as the user can read the first word of the answer.',
    jobLabel: 'The question',
    isJobCompared: true,
    unit: 'step',
    startButton: 'Ask it',
    againButton: 'Ask with less thinking',
    runs: [LONG_THOUGHT, SHORT_THOUGHT],
  },
  'retrying-without-doing-it-twice': {
    headline: 'Stop it before it does harm.',
    line: 'An agent runs an errand for you. Stop it at the step that you would not allow.',
    jobLabel: 'The errand',
    unit: 'step',
    startButton: 'Start the agent',
    againButton: 'Watch another agent',
    runs: [FLOWER_ERRAND, AD_ERRAND],
  },
};

/**
How the run ends. A run that nobody stops ends at its last step.
*/
export function endOf(run: Run, stoppedAt = run.steps.length): RunEnd {
  if (stoppedAt < run.firstGoodStop) {return run.tooSoon;}
  const stepsLate = Math.max(0, stoppedAt - run.lastGoodStop);
  return { ...(stepsLate === 0 ? run.caught : run.late), stepsLate };
}

/**
What the big number in the middle of the loop counts.
*/
export const lateUnit = (stepsLate: number, unit: Unit = 'step') => (stepsLate === 1 ? `${unit} late` : `${unit}s late`);

/**
Is this step wrong in the whole run?
*/
export const isWrongStep = (run: Run, number: number) => run.wrongSteps?.includes(number) ?? number >= run.wrongStep;

/**
How the label of the drawing and the status line talk about a circle.
*/
export const LOOP_TERMS = {
  step: { one: 'Step', ran: 'ran', noneRan: 'None of them has run.', wentWell: 'went well', wentWrong: 'went wrong' },
  word: { one: 'Word', ran: 'came', noneRan: 'None of them has come.', wentWell: 'were the same', wentWrong: 'changed' },
  message: { one: 'Message', ran: 'came', noneRan: 'None of them has come.', wentWell: 'went well', wentWrong: 'went wrong' },
};

/**
What the drawing shows after `step` steps, in words. It names the wrong step only after an end that reached it.
*/
export function loopLabel(run: Run, step: number, end?: RunEnd, unit: Unit = 'step'): string {
  const { one, ran, noneRan } = LOOP_TERMS[unit];
  // A run with its own list of wrong steps is held against what is right, and not against an earlier answer.
  const { wentWell, wentWrong } = run.terms ?? (run.wrongSteps ? { wentWell: 'were right', wentWrong: 'was wrong' } : LOOP_TERMS[unit]);
  const range = (from: number, to: number) => (from === to ? `${one} ${from}` : `${one}s ${from} to ${to}`);
  const last = run.steps.length;
  const loop = `A loop of ${last} ${unit}s.`;
  if (end?.stepsLate === undefined) {
    return step === 0 ? `${loop} ${noneRan}` : `${loop} ${range(1, step)} ${ran}.`;
  }
  const hasGoneWrong = step >= run.wrongStep;
  const parts = [loop, hasGoneWrong ? `${range(1, run.wrongStep - 1)} ${wentWell}.` : `${range(1, step)} ${ran}.`];
  if (run.rightName) {parts.push(`${one} ${run.firstGoodStop}: ${run.rightName.join(' ')}.`);}
  if (hasGoneWrong) {parts.push(`${one} ${run.wrongStep} ${wentWrong}: ${run.wrongName.join(' ')}.`);}
  if (step > run.wrongStep) {parts.push(`${range(run.wrongStep + 1, step)} came after it.`);}
  const laterWrongSteps = run.wrongSteps?.filter(number => number > run.wrongStep && number <= step) ?? [];
  for (const number of laterWrongSteps) {parts.push(`${one} ${number} was wrong too.`);}
  if (step < last) {parts.push(`${range(step + 1, last)} never ${ran}.`);}
  return parts.join(' ');
}
