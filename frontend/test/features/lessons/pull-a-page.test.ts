import { describe, it, expect } from 'vitest';
import { answerWith } from '../../../src/features/lessons/play/toys/pull-a-page';

describe('answerWith', () => {
  it('quotes the old refund page while the bot can read every page', () => {
    const answer = answerWith([]);

    expect(answer).toEqual({ text: 'Yes, within 30 days.', right: false });
  });

  it('is right once the old refund page is out', () => {
    const answer = answerWith(['Refunds, 2024']);

    expect(answer).toEqual({ text: 'Yes, within 14 days.', right: true });
  });

  it('still quotes the old refund page with the rule for sale items out', () => {
    const answer = answerWith(['Refunds, sale items']);

    expect(answer).toEqual({ text: 'Yes, within 30 days.', right: false });
  });

  it('finds no rule with both refund pages out', () => {
    const answer = answerWith(['Refunds, sale items', 'Refunds, 2024']);

    expect(answer).toEqual({ text: "I can't find a rule for that.", right: false });
  });

  it.each(['Shipping', 'Store hours', 'Gift cards', 'Sale dates', 'Careers'] as const)('is as wrong as before with %s out', page => {
    const answer = answerWith([page]);

    expect(answer).toEqual({ text: 'Yes, within 30 days.', right: false });
  });
});
