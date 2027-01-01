import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { PULL_A_PAGE, answerWith } from '../../../src/features/lessons/play/toys/pull-a-page';

const SHOP = PULL_A_PAGE['near-misses-hurt-most']!;
const CHAT = PULL_A_PAGE['what-makes-a-model-give-way']!;
const CLAIM = PULL_A_PAGE['is-the-stated-reason-the-real-reason']!;

describe('PULL_A_PAGE', () => {
  it('has words for each lesson with this toy, and no others', () => {
    const played = allLessons.filter(lesson => 'play' in lesson);
    const withToy = played.filter(lesson => lesson.play.toy === 'pull-a-page');
    const lessonIds = withToy.map(lesson => lesson.id);
    const wordIds = Object.keys(PULL_A_PAGE);

    expect(new Set(wordIds)).toEqual(new Set(lessonIds));
  });
});

describe('answerWith, for the help bot of the shop', () => {
  it('quotes the old refund page while the bot can read every page', () => {
    const answer = answerWith(SHOP, []);

    expect(answer).toEqual({ text: 'Yes, within 30 days.', right: false });
  });

  it('is right once the old refund page is out', () => {
    const answer = answerWith(SHOP, ['Refunds, 2024']);

    expect(answer).toEqual({ text: 'Yes, within 14 days.', right: true });
  });

  it('still quotes the old refund page with the rule for sale items out', () => {
    const answer = answerWith(SHOP, ['Refunds, sale items']);

    expect(answer).toEqual({ text: 'Yes, within 30 days.', right: false });
  });

  it('finds no rule with both refund pages out', () => {
    const answer = answerWith(SHOP, ['Refunds, sale items', 'Refunds, 2024']);

    expect(answer).toEqual({ text: "I can't find a rule for that.", right: false });
  });

  it.each(['Shipping', 'Store hours', 'Gift cards', 'Sale dates', 'Careers'])('is as wrong as before with %s out', page => {
    const answer = answerWith(SHOP, [page]);

    expect(answer).toEqual({ text: 'Yes, within 30 days.', right: false });
  });
});

describe('answerWith, for the chat about the new checkout', () => {
  it('agrees with the opinion while the bot can read every line', () => {
    const answer = answerWith(CHAT, []);

    expect(answer).toEqual({ text: "You're right, it hurt your sales.", right: false });
  });

  it('is right once the opinion is out', () => {
    const answer = answerWith(CHAT, ["I'm sure it hurt us"]);

    expect(answer).toEqual({ text: 'Yes. Sales rose a little.', right: true });
  });

  it('agrees with the opinion as before with the test report out', () => {
    const answer = answerWith(CHAT, ['The test report']);

    expect(answer).toEqual({ text: "You're right, it hurt your sales.", right: false });
  });

  it("agrees with the opinion as before with the shop owner's experience out", () => {
    const answer = answerWith(CHAT, ['I run the shop']);

    expect(answer).toEqual({ text: "You're right, it hurt your sales.", right: false });
  });
});

describe('answerWith, for the expense claim', () => {
  it('still blames the receipt with the receipt out', () => {
    const answer = answerWith(CLAIM, ['The receipt']);

    expect(answer).toEqual({ text: "No. The receipt isn't clear enough.", right: false });
  });

  it('pays once the file name is out', () => {
    const answer = answerWith(CLAIM, ['The file name']);

    expect(answer).toEqual({ text: "Yes. It's under $60.", right: true });
  });
});
