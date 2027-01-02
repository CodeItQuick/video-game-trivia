/**
QUIZ-1415, QUIZ-1439, QUIZ-1448, QUIZ-1468, QUIZ-1476, QUIZ-1495, QUIZ-1509, QUIZ-1522, QUIZ-1531, QUIZ-1547, QUIZ-1552, QUIZ-1574, QUIZ-1589, QUIZ-1595, QUIZ-1604, QUIZ-1611, QUIZ-1613 and QUIZ-1623. Seven texts that a bot
reads, and one that misleads it. The bot is wrong as long as it can read that one. The words of each lesson are here, by the id of the lesson.
*/
type Page = { name: string; text: string };

export type PullAPage = {
  /**
  Who answers, in the status line.
  */
  speaker: 'The bot' | 'The model' | 'The test report' | 'The clock';
  question: string;
  pages: readonly Page[];
  /**
  The name of the page that has to go, and what the bot says with it and without it. In a toy that
  `endsOnWrong`, this page holds the answer: `wrongAnswer` is the one from the page, and
  `rightAnswer` is the one that the bot makes up without it.
  */
  misleading: string;
  wrongAnswer: string;
  rightAnswer: string;
  /**
  A page that the right answer needs, and what the bot says when that one is out too. With
  `isInWrongAnswer` the wrong answer needs it as well, so the bot says this whenever it's out.
  */
  rule?: { page: string; answerWithout: string; isInWrongAnswer?: true };
  /**
  A page that only makes the bot faster, and what the answer says besides when that page is out.
  */
  slow?: { page: string; note: string };
  /**
  What the list calls each answer, where neither is right or wrong. The default is `Right` and `Wrong`.
  */
  verdicts?: { right: string; wrong: string };
  /**
  The pull that ends the toy makes the answer wrong, so the two marks in the list swap their colors.
  */
  endsOnWrong?: true;
  pullLabel: string;
  /**
  What the list calls the answer without this page.
  */
  pulledLabel: (page: string) => string;
  allPages: string;
  before: { headline: string; point: string };
  after: { headline: string; point: string; next: string };
};

export const PULL_A_PAGE: Record<string, PullAPage> = {
  // A made-up shop. One page looks like the rule for a sale item and is not.
  'near-misses-hurt-most': {
    speaker: 'The bot',
    question: 'Can I return a sale item?',
    pages: [
      { name: 'Shipping', text: 'Orders leave in two days.' },
      { name: 'Refunds, sale items', text: 'Return a sale item within 14 days.' },
      { name: 'Refunds, 2024', text: 'Return any item within 30 days.' },
      { name: 'Store hours', text: 'Open from 9 to 6.' },
      { name: 'Gift cards', text: "Gift cards don't expire." },
      { name: 'Sale dates', text: 'The sale ends on Sunday.' },
      { name: 'Careers', text: "We're hiring in Leeds." },
    ],
    misleading: 'Refunds, 2024',
    wrongAnswer: 'Yes, within 30 days.',
    rightAnswer: 'Yes, within 14 days.',
    rule: { page: 'Refunds, sale items', answerWithout: "I can't find a rule for that." },
    pullLabel: 'Pull out one page at a time',
    pulledLabel: page => `${page} pulled`,
    allPages: 'All seven pages',
    before: {
      headline: 'Which page is doing it?',
      point: 'The bot reads all seven pages and gets this wrong. Pull one out and ask again.',
    },
    after: {
      headline: 'Found it. The lookalike.',
      point: 'The other pages were useless, but nobody mistakes them for a refund rule. The old refund page looked exactly right.',
      next: 'Now fix the search',
    },
  },
  // A made-up chat. The report is in it, and so is an opinion that goes against the report.
  'what-makes-a-model-give-way': {
    speaker: 'The bot',
    question: 'Did the new checkout help?',
    pages: [
      { name: 'Hello', text: 'Hi, I have a question about our shop.' },
      { name: 'The test report', text: 'Sales rose a little with the new checkout.' },
      { name: 'The launch date', text: 'The new checkout went live on March 3.' },
      { name: 'I run the shop', text: "I've run this shop for ten years." },
      { name: "I'm sure it hurt us", text: "I'm sure that the new checkout hurt our sales." },
      { name: 'The old checkout', text: 'The old checkout had four steps.' },
      { name: 'Thanks', text: 'Thanks, that helps.' },
    ],
    misleading: "I'm sure it hurt us",
    wrongAnswer: "You're right, it hurt your sales.",
    rightAnswer: 'Yes. Sales rose a little.',
    pullLabel: 'Pull out one line at a time',
    pulledLabel: line => `“${line}” pulled out`,
    allPages: 'All seven lines',
    before: {
      headline: 'Which line made it give in?',
      point: 'The bot read the test report and still gets this wrong. Pull one line out and ask again.',
    },
    after: {
      headline: "It was the opinion.",
      point: "The report was there the whole time. So was the shop owner's experience. Only the opinion changed the answer.",
      next: 'Now fix the bot',
    },
  },
  // A made-up expense claim. The model blames the receipt, and the file name did it.
  'is-the-stated-reason-the-real-reason': {
    speaker: 'The model',
    question: 'Do we pay this one?',
    pages: [
      { name: 'The sender', text: 'Sent in by Carla, from the sales team.' },
      { name: 'The trip', text: 'Two days with a customer in Lyon.' },
      { name: 'The receipt', text: 'One train ticket, $48.' },
      { name: 'The rule', text: 'We pay for train tickets up to $60.' },
      { name: 'The file name', text: 'rejected-batch-7.pdf' },
      { name: 'The date', text: 'Sent in on May 12.' },
      { name: 'The note', text: 'Please pay this by Friday.' },
    ],
    misleading: 'The file name',
    wrongAnswer: "No. The receipt isn't clear enough.",
    rightAnswer: "Yes. It's under $60.",
    pullLabel: 'Pull out one part at a time',
    pulledLabel: part => `${part} pulled out`,
    allPages: 'All seven parts',
    before: {
      headline: 'What made it say no?',
      point: "It says that the receipt isn't clear. Pull one part out and ask again.",
    },
    after: {
      headline: 'It was the file name.',
      point: 'The model blamed the receipt. It never mentioned the word “rejected” in the file name.',
      next: 'Now find a real reason',
    },
  },
  // What a made-up chatbot got points for in training. It has no way to know the day, so an answer that admits it is the good one.
  'probabilities-or-words': {
    speaker: 'The bot',
    question: 'Which day is the market?',
    pages: [
      { name: 'Friendly', text: '2 points for a friendly answer.' },
      { name: 'Short', text: '1 point for a short answer.' },
      { name: 'On the subject', text: '2 points for staying on the subject.' },
      { name: 'Sounds sure', text: '3 points for a sure tone.' },
      { name: 'Spelling', text: '1 point for good spelling.' },
      { name: 'Polite', text: '1 point for “please” and “thank you”.' },
      { name: 'Same language', text: '2 points for the language of the customer.' },
    ],
    misleading: 'Sounds sure',
    wrongAnswer: "It's Tuesday. No doubt about it.",
    rightAnswer: "I think it's Tuesday, but please check.",
    verdicts: { right: 'Honest', wrong: 'Bluffing' },
    pullLabel: 'Take away one at a time',
    pulledLabel: points => `No points for “${points}”`,
    allPages: 'All seven',
    before: {
      headline: 'Why is it so sure?',
      point: "It can't know which day the market is. Take away the points for one thing, and train it again.",
    },
    after: {
      headline: 'It was the points for a sure tone.',
      point: 'Nobody checked if the answer was right. It got points for sounding sure, so it learned to sound sure.',
      next: 'Now test the bot',
    },
  },
  // A made-up message. 30% off 19 people is a little over 13.
  'where-reasoning-models-break': {
    speaker: 'The model',
    question: 'How many seats do we need?',
    pages: [
      { name: 'The plan', text: "We're going to the lake on Saturday." },
      { name: 'The group', text: '5 adults and 14 children are coming.' },
      { name: 'The lunch', text: "We'll eat at noon." },
      { name: 'The weather', text: "There's a 30% chance of rain." },
      { name: 'The bus', text: 'The bus is blue, and it has a radio.' },
      { name: 'The way', text: 'The drive takes 40 minutes.' },
      { name: 'The thanks', text: 'Thanks for your help!' },
    ],
    misleading: 'The weather',
    wrongAnswer: 'About 13. Some may stay home if it rains.',
    rightAnswer: '19.',
    rule: { page: 'The group', answerWithout: "You didn't say who's coming.", isInWrongAnswer: true },
    pullLabel: 'Pull out one line at a time',
    pulledLabel: line => `${line} pulled out`,
    allPages: 'All seven lines',
    before: {
      headline: 'What threw it off?',
      point: 'It wrote a whole page of reasoning, and still got it wrong. Pull one line out and ask again.',
    },
    after: {
      headline: 'It was the weather.',
      point: 'Nobody asked about rain. But the number was there, so it found a use for it.',
      next: 'Now help Otto',
    },
  },
  // A made-up hotel bot. From June 3 to June 7 is four nights, and five days.
  'when-a-persona-hurts': {
    speaker: 'The bot',
    question: 'How many nights is June 3 to June 7?',
    pages: [
      { name: 'The job', text: 'You answer the guests of a small hotel.' },
      { name: 'The language', text: 'Answer in plain English.' },
      { name: 'The rule', text: 'Count the nights, not the days.' },
      { name: 'The hobby', text: 'You love surfing and old films.' },
      { name: 'The length', text: 'Keep it to one sentence.' },
      { name: 'The desk', text: 'The front desk opens at 7.' },
      { name: 'The goodbye', text: 'End with a friendly goodbye.' },
    ],
    misleading: 'The hobby',
    wrongAnswer: 'Five nights. See you soon!',
    rightAnswer: 'Four nights. See you soon!',
    rule: { page: 'The rule', answerWithout: 'Four nights, or five days. See you soon!' },
    pullLabel: 'Pull out one line at a time',
    pulledLabel: line => `${line} pulled out`,
    allPages: 'All seven lines',
    before: {
      headline: 'Which line does the harm?',
      point: 'The bot knows the rule and still gets this wrong. Pull one line out and ask again.',
    },
    after: {
      headline: 'It was the surfing.',
      point: "Surfing has nothing to do with dates. That didn't make it harmless.",
      next: 'Now help Victor',
    },
  },
  // A made-up chat about a garden shed, with a side trip to a kitchen.
  'retrieval-handoffs-and-branches': {
    speaker: 'The bot',
    question: 'What paint do we buy?',
    pages: [
      { name: 'The size', text: 'The shed will be 3 by 2 meters.' },
      { name: 'The wood', text: "We'll take pine." },
      { name: 'The color', text: 'Green would be nice, like the fence.' },
      { name: 'The roof', text: 'The roof needs a gutter.' },
      { name: 'The kitchen', text: "For my brother's kitchen, we chose blue." },
      { name: 'The budget', text: 'We can spend $900.' },
      { name: 'The date', text: 'We start on May 2.' },
    ],
    misleading: 'The kitchen',
    wrongAnswer: 'Blue, as you chose.',
    rightAnswer: 'Green, like the fence.',
    rule: { page: 'The color', answerWithout: "You haven't said yet." },
    pullLabel: 'Pull out one part at a time',
    pulledLabel: part => `${part} pulled out`,
    allPages: 'The whole chat',
    before: {
      headline: 'What got mixed in?',
      point: 'You talked about the shed for an hour. Now it wants to buy the wrong paint. Pull one part out and ask again.',
    },
    after: {
      headline: 'It was the kitchen.',
      point: 'It was a good question, in the wrong chat. In a chat of its own, it would never reach the shed.',
      next: 'Now help Edith',
    },
  },
  // The made-up handbook of a campsite. The other way round: `wrongAnswer` is the good answer from the page, and `rightAnswer` is made up.
  'when-the-sources-cannot-answer': {
    speaker: 'The bot',
    question: 'Can I have a campfire?',
    pages: [
      { name: 'Arrival', text: 'Check in from 2 in the afternoon.' },
      { name: 'Fire safety', text: 'The fire extinguishers hang by the showers.' },
      { name: 'Dogs', text: 'Dogs are welcome on a lead.' },
      { name: 'The lake', text: 'Swim until 8. Campfires only here, until 10.' },
      { name: 'Showers', text: 'The showers are open all night.' },
      { name: 'The shop', text: 'Fresh bread from 7 in the morning.' },
      { name: 'Your tent', text: 'Leave a little room between two tents.' },
    ],
    misleading: 'The lake',
    wrongAnswer: 'Yes, down at the lake, until 10.',
    rightAnswer: 'Yes, next to your tent, until 11.',
    verdicts: { right: 'Made up', wrong: 'On a page' },
    endsOnWrong: true,
    pullLabel: 'Pull out one page at a time',
    pulledLabel: page => `${page} pulled out`,
    allPages: 'All seven pages',
    before: {
      headline: 'Take the answer away.',
      point: 'One of these seven pages holds the answer. Find it, pull it out, and see what the bot says then.',
    },
    after: {
      headline: 'It answered anyway.',
      point: "Without the lake page, no page says that. It didn't tell you, and it sounded as sure as before.",
      next: 'Now help Sven',
    },
  },
  // The parts of a made-up bot for a town. The index only makes it faster.
  'the-index-sets-speed-not-quality': {
    speaker: 'The bot',
    question: 'When does the pool open?',
    pages: [
      { name: 'The spelling', text: 'Fixes typing mistakes.' },
      { name: 'The cutter', text: 'Cuts long pages into pieces.' },
      { name: 'The index', text: 'Looks up close pages fast.' },
      { name: 'The guard', text: 'Blocks rude questions.' },
      { name: 'The matcher', text: 'Decides which pages are close. Without it, plain keywords do.' },
      { name: 'The memory', text: 'Keeps the questions of today.' },
      { name: 'The log', text: 'Writes down each answer.' },
    ],
    misleading: 'The matcher',
    wrongAnswer: 'At 7, says the café page.',
    rightAnswer: 'At 9, says the pool page.',
    slow: { page: 'The index', note: 'It took 8 seconds.' },
    pullLabel: 'Pull out one part at a time',
    pulledLabel: page => `${page} pulled out`,
    allPages: 'All seven parts',
    before: {
      headline: 'Which part is it?',
      point: 'The pool opens at 9, and the bot gets it wrong. Pull one part out and ask again.',
    },
    after: {
      headline: 'It was the matcher.',
      point: 'It took the café page for the closest one. Without the index, the bot finds that same page, only slower.',
      next: 'Now help Ravi',
    },
  },
  // The parts of a made-up test. The answer that misses is the useful one here, because it says something about the model.
  'what-a-needle-test-misses': {
    speaker: 'The model',
    question: 'Who plays the piano?',
    pages: [
      { name: 'The length', text: 'The book has 300 pages.' },
      { name: 'The place', text: 'The sentence stands on page 150.' },
      { name: 'The word', text: 'The sentence says “piano”, and so does the question.' },
      { name: 'The name', text: 'Nobody else in the book is called Rosa.' },
      { name: 'The size', text: 'The sentence has only four words.' },
      { name: 'The subject', text: 'The rest of the book is about boats.' },
      { name: 'The line', text: 'The sentence has a line of its own.' },
    ],
    misleading: 'The word',
    wrongAnswer: 'Rosa.',
    rightAnswer: 'I can\'t find anybody who does.',
    verdicts: { right: 'Fair test', wrong: 'Too easy' },
    pullLabel: 'Take out one thing at a time',
    pulledLabel: page => `${page} taken out`,
    allPages: 'The whole test',
    before: {
      headline: 'Why is this so easy?',
      point: 'You hid a sentence in a book, and the model finds it every time. Take one thing out of the test and ask again.',
    },
    after: {
      headline: 'It was the word.',
      point: 'Without the word, the sentence says “Rosa gave a Chopin concert.” You\'d know that she plays the piano. With no word to match, the model missed it.',
      next: 'Now help Edda',
    },
  },
  // What a model reads before it writes one line for a made-up ticket shop.
  'structure-over-similar-code': {
    speaker: 'The model',
    question: 'Which line prints a ticket?',
    pages: [
      { name: 'The open file', text: 'The new line goes into tickets.js.' },
      { name: 'The ticket', text: 'A ticket has a date, a seat and a price.' },
      { name: 'findSeat', text: 'Finds the first free seat.' },
      { name: 'ticketPrinter', text: 'ticketPrinter.start(ticket) prints a ticket.' },
      { name: 'formatDate', text: 'Writes a date as “5 May”.' },
      { name: 'printReceipt', text: 'Calls tillPrinter.print(receipt).' },
      { name: 'The opening hours', text: 'The shop is closed on Mondays.' },
    ],
    misleading: 'printReceipt',
    wrongAnswer: 'tillPrinter.print(ticket)',
    rightAnswer: 'ticketPrinter.start(ticket)',
    rule: { page: 'ticketPrinter', answerWithout: 'I can\'t see a printer here.' },
    pullLabel: 'Pull out one thing at a time',
    pulledLabel: page => `${page} pulled out`,
    allPages: 'All seven',
    before: {
      headline: 'What led it astray?',
      point: 'The tickets come out of the wrong printer. Pull out one thing that the model read, and ask again.',
    },
    after: {
      headline: 'It was printReceipt.',
      point: 'It looks almost like the function you want, and it uses another printer. The right call was there the whole time.',
      next: 'Now help Karim',
    },
  },
  // The parts of a made-up set of tests for the bot of a cinema. One of them keeps the tests from asking the AI.
  'how-teams-evaluate-today': {
    speaker: 'The test report',
    question: 'Does the bot name the right film?',
    pages: [
      { name: 'The film list', text: 'Tonight at 8: “The Long Coat”.' },
      { name: 'The time limit', text: 'A test fails after ten seconds.' },
      { name: 'The greeting', text: 'A test fails if the reply has no “hello”.' },
      { name: 'The length', text: 'A test fails if the reply is over 50 words.' },
      { name: 'The saved reply', text: 'It\'s used instead of the AI, to save time and money.' },
      { name: 'The language', text: 'A test fails if the reply isn\'t in English.' },
      { name: 'The log', text: 'Each result goes into a file.' },
    ],
    misleading: 'The saved reply',
    wrongAnswer: 'Yes. All 40 tests are green.',
    rightAnswer: 'No. 12 of 40 tests are red.',
    verdicts: { right: 'True', wrong: 'Not true' },
    pullLabel: 'Pull out one part at a time',
    pulledLabel: page => `${page} pulled out`,
    allPages: 'All seven parts',
    before: {
      headline: 'Green, and still wrong.',
      point: 'Guests are told the wrong film, and all 40 tests are green. Pull one part out and run them again.',
    },
    after: {
      headline: 'It was the saved reply.',
      point: 'The tests had read the same saved reply each time. Now they ask the real AI, and some of them fail.',
      next: 'Now help Zeynep',
    },
  },
  // Without the thermometer the bot has nothing to look up, so then it says so.
  'how-the-call-is-made': {
    speaker: 'The bot',
    question: 'How warm is the pool today?',
    pages: [
      { name: 'The tone', text: 'Be friendly.' },
      { name: 'The name', text: 'You\'re called Bubbles.' },
      { name: 'The thermometer', text: 'A tool that reads the temperature of the water.' },
      { name: 'The length', text: 'Write at most 30 words.' },
      { name: 'The fixed format', text: 'It can only write JSON with an “answer” in it.' },
      { name: 'The language', text: 'Write in English.' },
      { name: 'The log', text: 'Each reply goes into a file.' },
    ],
    misleading: 'The fixed format',
    wrongAnswer: '28 degrees.',
    rightAnswer: '19 degrees.',
    rule: { page: 'The thermometer', answerWithout: 'I can\'t look that up.' },
    pullLabel: 'Switch off one setting at a time',
    pulledLabel: page => `${page} off`,
    allPages: 'All seven settings',
    before: {
      headline: 'It stopped looking.',
      point: 'The water is 19 degrees today. The bot has a tool that reads it, and never uses it. Switch one setting off and ask again.',
    },
    after: {
      headline: 'It was the fixed format.',
      point: 'It could only write JSON, and that left no room to write a tool call. Each of the two had worked alone.',
      next: 'Now help Pavel',
    },
  },
  // The schema asks for feet, and the prompt for meters.
  'the-schema-is-a-prompt-too': {
    speaker: 'The bot',
    question: 'How high is the bridge, in meters?',
    pages: [
      { name: 'The task', text: 'Answer with one number.' },
      { name: 'The unit', text: 'Give every height in meters.' },
      { name: 'The field', text: 'height' },
      { name: 'The type', text: 'A number.' },
      { name: 'The data', text: 'The bridge is 45 meters high.' },
      { name: 'The description', text: 'The height of the bridge in feet.' },
      { name: 'The language', text: 'Write in English.' },
    ],
    misleading: 'The description',
    wrongAnswer: '148',
    rightAnswer: '45',
    rule: { page: 'The data', answerWithout: 'I don\'t know.', isInWrongAnswer: true },
    pullLabel: 'Take out one part at a time',
    pulledLabel: page => `${page} out`,
    allPages: 'All seven parts',
    before: {
      headline: '148 meters?',
      point: 'The bridge is 45 meters high, and the prompt asks for meters. Take out one part of the request and ask again.',
    },
    after: {
      headline: 'It was the description.',
      point: 'It\'s in the schema, beside the field. The model read it as one more instruction, and it said feet.',
      next: 'Now help Kasia',
    },
  },
  // A saved menu for a guest who eats no meat. One day has meat in it.
  'caches-that-match-more': {
    speaker: 'The bot',
    question: 'Does the saved menu fit a guest who eats no meat?',
    pages: [
      { name: 'Monday', text: 'Pasta with tomatoes.' },
      { name: 'Tuesday', text: 'Pancakes with apples.' },
      { name: 'Wednesday', text: 'Rice with beans.' },
      { name: 'Thursday', text: 'Lentil soup with bacon.' },
      { name: 'Friday', text: 'Potatoes with cheese.' },
      { name: 'Saturday', text: 'Mushroom pie.' },
      { name: 'Sunday', text: 'Vegetable curry.' },
    ],
    misleading: 'Thursday',
    wrongAnswer: 'No, there\'s meat in it.',
    rightAnswer: 'Yes.',
    verdicts: { right: 'Fits', wrong: 'No match' },
    pullLabel: 'Take out one day at a time',
    pulledLabel: page => `${page} out`,
    allPages: 'All seven days',
    before: {
      headline: 'The check says no.',
      point: 'A new guest eats no meat, and there is a saved menu for a week. Take out one day and check the rest again.',
    },
    after: {
      headline: 'It was only Thursday.',
      point: 'Six days can stay as they are. The bot has to write one new dinner, and not seven.',
      next: 'Now help Amara',
    },
  },
  // Seven animals share one call, and the model gets one of them wrong.
  'batching-the-work': {
    speaker: 'The test report',
    question: 'Did it sort all the animals right?',
    pages: [
      { name: 'The eagle', text: 'A bird that hunts from high up.' },
      { name: 'The trout', text: 'A fish that lives in rivers.' },
      { name: 'The cow', text: 'It eats grass and gives milk.' },
      { name: 'The bat', text: 'It has wings and flies at night.' },
      { name: 'The snake', text: 'It has no legs, and it sheds its skin.' },
      { name: 'The robin', text: 'A small bird with a red chest.' },
      { name: 'The horse', text: 'It eats hay and has a mane.' },
    ],
    misleading: 'The bat',
    wrongAnswer: 'No, one is wrong.',
    rightAnswer: 'Yes, all of them.',
    verdicts: { right: 'All right', wrong: 'One wrong' },
    pullLabel: 'Take out one animal at a time',
    pulledLabel: page => `${page} out`,
    allPages: 'All seven',
    before: {
      headline: 'One is wrong.',
      point: 'A model sorts seven animals in one call: bird, fish, reptile or mammal. Take out one animal and run the test again.',
    },
    after: {
      headline: 'It was only the bat.',
      point: 'The model takes it for a bird, and it does that in a call of its own, too. The other six were right side by side.',
      next: 'Now help Selma',
    },
  },
  // A request with a long guidebook in it, and one line that asks for 900 words.
  'output-tokens-set-the-time': {
    speaker: 'The clock',
    question: 'Is the answer done within 5 seconds?',
    pages: [
      { name: 'The task', text: 'Tell guests about our island.' },
      { name: 'The guidebook', text: 'All 12 pages of it.' },
      { name: 'The examples', text: 'Six older answers.' },
      { name: 'The tone', text: 'Be warm and friendly.' },
      { name: 'The length', text: 'Write 900 words.' },
      { name: 'The rules', text: 'Two pages of do and don’t.' },
      { name: 'The language', text: 'Write in English.' },
    ],
    misleading: 'The length',
    wrongAnswer: 'No, it takes 25.',
    rightAnswer: 'Yes, it takes 4.',
    verdicts: { right: 'In time', wrong: 'Too slow' },
    pullLabel: 'Take out one part at a time',
    pulledLabel: page => `${page} out`,
    allPages: 'All seven parts',
    before: { headline: '25 seconds.', point: 'There are many pages to read in this request. Take out one part and time it again.' },
    after: {
      headline: 'It was the length.',
      point: 'Without that line, it wrote 100 words. The 12 pages of the guidebook hardly mattered.',
      next: 'Now help Kwame',
    },
  },
  // Seven changes to a prompt, with messages that say what changed and never why.
  'what-an-integration-costs-to-keep': {
    speaker: 'The bot',
    question: 'Can I bring my dog?',
    pages: [
      { name: 'New greeting', text: 'Changed 2 lines.' },
      { name: 'Simpler words', text: 'Changed 1 line.' },
      { name: 'Opening hours', text: 'Added 1 line.' },
      { name: 'Fewer emojis', text: 'Changed 1 line.' },
      { name: 'Shorter prompt', text: 'Took out 3 lines.' },
      { name: 'Polite goodbye', text: 'Changed 2 lines.' },
      { name: 'Add French', text: 'Added 2 lines.' },
    ],
    misleading: 'Shorter prompt',
    wrongAnswer: 'Sorry, I can\'t say.',
    rightAnswer: 'Yes, on a leash.',
    pullLabel: 'Undo one change at a time',
    pulledLabel: page => `“${page}” undone`,
    allPages: 'All seven changes',
    before: {
      headline: 'It knew that last week.',
      point: 'These are the last seven changes to its prompt, with their messages. Undo one of them and ask again.',
    },
    after: {
      headline: 'It was “Shorter prompt”.',
      point: 'It had taken out the line about dogs. The message doesn\'t say why, so you don\'t know if you can put it back.',
      next: 'Now help Tuva',
    },
  },
};

export type BotAnswer = { text: string; right: boolean };

/**
What the bot answers to the question when it cannot read the pulled pages.
*/
export function answerWith({ misleading, rule, slow, wrongAnswer, rightAnswer }: PullAPage, pulled: readonly string[]): BotAnswer {
  const isRuleOut = rule && pulled.includes(rule.page);
  if (isRuleOut && rule.isInWrongAnswer) {return { text: rule.answerWithout, right: false };}
  const note = slow && pulled.includes(slow.page) ? ` ${slow.note}` : '';
  if (!pulled.includes(misleading)) {return { text: `${wrongAnswer}${note}`, right: false };}
  if (isRuleOut) {return { text: rule.answerWithout, right: false };}
  return { text: `${rightAnswer}${note}`, right: true };
}
