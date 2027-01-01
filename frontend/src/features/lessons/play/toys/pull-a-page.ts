/**
QUIZ-1415, QUIZ-1439, QUIZ-1448, QUIZ-1468 and QUIZ-1476. Seven texts that a bot reads, and one that misleads it. The bot is wrong as
long as it can read that one. The words of each lesson are here, by the id of the lesson.
*/
type Page = { name: string; text: string };

export type PullAPage = {
  /**
  Who answers, in the status line.
  */
  speaker: 'The bot' | 'The model';
  question: string;
  pages: readonly Page[];
  /**
  The name of the page that has to go, and what the bot says with it and without it.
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
  What the list calls each answer, where neither is right or wrong. The default is `Right` and `Wrong`.
  */
  verdicts?: { right: string; wrong: string };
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
};

export type BotAnswer = { text: string; right: boolean };

/**
What the bot answers to the question when it cannot read the pulled pages.
*/
export function answerWith({ misleading, rule, wrongAnswer, rightAnswer }: PullAPage, pulled: readonly string[]): BotAnswer {
  const isRuleOut = rule && pulled.includes(rule.page);
  if (isRuleOut && rule.isInWrongAnswer) {return { text: rule.answerWithout, right: false };}
  if (!pulled.includes(misleading)) {return { text: wrongAnswer, right: false };}
  if (isRuleOut) {return { text: rule.answerWithout, right: false };}
  return { text: rightAnswer, right: true };
}
