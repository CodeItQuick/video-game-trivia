/**
QUIZ-1415. A made-up shop with seven pages, and a help bot that reads them. One page looks like
the rule for a sale item and is not, so the bot quotes it as long as it can read it.
*/
export const PAGES = [
  { name: 'Shipping', text: 'Orders leave in two days.' },
  { name: 'Refunds, sale items', text: 'Return a sale item within 14 days.' },
  { name: 'Refunds, 2024', text: 'Return any item within 30 days.' },
  { name: 'Store hours', text: 'Open from 9 to 6.' },
  { name: 'Gift cards', text: "Gift cards don't expire." },
  { name: 'Sale dates', text: 'The sale ends on Sunday.' },
  { name: 'Careers', text: "We're hiring in Leeds." },
] as const;

export type PageName = (typeof PAGES)[number]['name'];

export const RULE: PageName = 'Refunds, sale items';
export const LOOKALIKE: PageName = 'Refunds, 2024';

export const QUESTION = 'Can I return a sale item?';

export type BotAnswer = { text: string; right: boolean };

/**
What the bot answers to the question when it cannot read the pulled pages.
*/
export function answerWith(pulled: readonly PageName[]): BotAnswer {
  if (!pulled.includes(LOOKALIKE)) {return { text: 'Yes, within 30 days.', right: false };}
  if (!pulled.includes(RULE)) {return { text: 'Yes, within 14 days.', right: true };}
  return { text: "I can't find a rule for that.", right: false };
}
