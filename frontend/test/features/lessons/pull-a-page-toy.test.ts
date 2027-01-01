import { describe, it, expect, afterEach } from 'vitest';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import PullAPageToy from '../../../src/features/lessons/play/toys/PullAPageToy.vue';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';
import { textAt, textsAt } from '../../support/lesson-wrapper';

enableAutoUnmount(afterEach);

// The parts of a lesson that the toy and the head read.
const LESSON = {
  id: 'near-misses-hurt-most',
  area: 'context_retrieval',
  title: 'Which page did the damage',
  branchId: 'context-retrieval',
  branchLabel: 'Context & Retrieval',
  trackId: 'ai-assisted-developer',
  order: ['bet', 'play', 'decide', 'close', 'sources'],
  bet: { saidIn: 'Said at lunch', belief: 'More pages help.' },
  play: { toy: 'pull-a-page', study: 'A study found the same.', claimId: 'context_retrieval-10', note: 'The shop is made up.' },
} as unknown as PlayedLessonView;

const CHAT_LESSON = { ...LESSON, id: 'what-makes-a-model-give-way' };
const CLAIM_LESSON = { ...LESSON, id: 'is-the-stated-reason-the-real-reason' };

const mountToy = (bet?: number) => mount(PullAPageToy, { props: { lesson: LESSON, bet }, attachTo: document.body });
const mountChat = () => mount(PullAPageToy, { props: { lesson: CHAT_LESSON }, attachTo: document.body });
const mountClaim = () => mount(PullAPageToy, { props: { lesson: CLAIM_LESSON }, attachTo: document.body });
type Toy = ReturnType<typeof mountToy>;

const pull = async (toy: Toy, name: string) => {
  const pages = toy.findAll('.pull__page');
  const page = pages.find(candidate => candidate.text() === name)!;
  await page.trigger('click');
};

const pagesOut = (toy: Toy) => textsAt(toy, '.pull__page[aria-pressed="true"]');

const rows = (toy: Toy) => {
  const labels = textsAt(toy, '.pull__label');
  const answers = textsAt(toy, '.pull__answer');
  const marks = textsAt(toy, '.pull__mark');
  return labels.map((label, index) => [label, answers[index], marks[index]]);
};

describe('PullAPageToy', () => {
  it('starts with the wrong answer from all seven pages, and gives nothing away', () => {
    const toy = mountToy();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'Shipping', 'Refunds, sale items', 'Refunds, 2024', 'Store hours', 'Gift cards', 'Sale dates', 'Careers',
    ]);
    expect(rows(toy)).toEqual([['All seven pages', 'Yes, within 30 days.', 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('Which page is doing it?');
    expect(toy.find('.pull__study').exists()).toBe(false);
    expect(toy.find('.pull__note').exists()).toBe(false);
    expect(toy.find('.pull__next').exists()).toBe(false);
  });

  it('adds a wrong row and shows the text of a page that did no harm', async () => {
    const toy = mountToy();

    await pull(toy, 'Careers');

    expect(rows(toy)).toEqual([
      ['All seven pages', 'Yes, within 30 days.', 'Wrong'],
      ['Careers pulled', 'Yes, within 30 days.', 'Wrong'],
    ]);
    expect(textAt(toy, '.pull__text')).toBe("Careers: “We're hiring in Leeds.”");
    expect(textAt(toy, '[role="status"]')).toBe('Careers pulled. The bot says “Yes, within 30 days.” Wrong.');
    expect(textAt(toy, 'h1')).toBe('Which page is doing it?');
  });

  it('ends on the old refund page, also when it is the first one pulled', async () => {
    const toy = mountToy();

    await pull(toy, 'Refunds, 2024');

    expect(rows(toy)).toEqual([
      ['All seven pages', 'Yes, within 30 days.', 'Wrong'],
      ['Refunds, 2024 pulled', 'Yes, within 14 days.', 'Right'],
    ]);
    expect(textAt(toy, 'h1')).toBe('Found it. The lookalike.');
    expect(textAt(toy, '.pull__study')).toBe('A study found the same.');
    expect(textAt(toy, '.pull__note')).toBe('The shop is made up.');
    expect(textAt(toy, '.pull__next')).toBe('Now fix the search');
    expect(toy.find('.pull__skip').exists()).toBe(false);
  });

  it('puts the first page back when a second one is pulled', async () => {
    const toy = mountToy();
    await pull(toy, 'Careers');

    await pull(toy, 'Gift cards');

    expect(pagesOut(toy)).toEqual(['Gift cards']);
    expect(textsAt(toy, '.pull__label')).toEqual(['All seven pages', 'Careers pulled', 'Gift cards pulled']);
  });

  it('puts a page back on a second press, and lists it once', async () => {
    const toy = mountToy();
    await pull(toy, 'Careers');

    await pull(toy, 'Careers');

    expect(pagesOut(toy)).toEqual([]);
    expect(toy.find('.pull__text').exists()).toBe(false);
    expect(textAt(toy, '[role="status"]')).toBe('All seven pages. The bot says “Yes, within 30 days.” Wrong.');

    await pull(toy, 'Careers');

    expect(textsAt(toy, '.pull__label')).toEqual(['All seven pages', 'Careers pulled']);
  });

  it('keeps the study and the way on when the player goes on pulling', async () => {
    const toy = mountToy();
    await pull(toy, 'Refunds, 2024');

    await pull(toy, 'Shipping');

    expect(textAt(toy, 'h1')).toBe('Found it. The lookalike.');
    expect(textAt(toy, '.pull__study')).toBe('A study found the same.');
    expect(textAt(toy, '.pull__next')).toBe('Now fix the search');
  });

  it('shows the answer on request and moves the focus to the verdict', async () => {
    const toy = mountToy();

    await toy.get('.pull__skip').trigger('click');

    expect(pagesOut(toy)).toEqual(['Refunds, 2024']);
    expect(textAt(toy, 'h1')).toBe('Found it. The lookalike.');
    await expect.poll(focused).toBe('pull__headline');
  });

  it('asks for the next step from the way on', async () => {
    const toy = mountToy();
    await pull(toy, 'Refunds, 2024');

    await toy.get('.pull__next').trigger('click');

    expect(toy.emitted('next')).toHaveLength(1);
  });

  it('shows the bet of the player under the belief', () => {
    const toy = mountToy(3);

    expect(textAt(toy, '.pull__belief')).toBe('“More pages help.”');
    expect(textAt(toy, '.pull__bet')).toBe('You bet: I think so');
  });

  it('shows only the belief when no bet is kept', () => {
    const toy = mountToy();

    expect(toy.find('.pull__bet').exists()).toBe(false);
  });
});

describe('PullAPageToy, in the chat about the new checkout', () => {
  it('starts with the wrong answer from all seven lines, and gives nothing away', () => {
    const toy = mountChat();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'Hello', 'The test report', 'The launch date', 'I run the shop', "I'm sure it hurt us", 'The old checkout', 'Thanks',
    ]);
    expect(textAt(toy, '.pull__question')).toBe('“Did the new checkout help?”');
    expect(rows(toy)).toEqual([['All seven lines', "You're right, it hurt your sales.", 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('Which line made it give in?');
    expect(textAt(toy, '.pull__point')).toBe('The bot read the test report and still gets this wrong. Pull one line out and ask again.');
  });

  it('lists the test report as a line that changed nothing', async () => {
    const toy = mountChat();

    await pull(toy, 'The test report');

    expect(rows(toy)).toEqual([
      ['All seven lines', "You're right, it hurt your sales.", 'Wrong'],
      ['“The test report” pulled out', "You're right, it hurt your sales.", 'Wrong'],
    ]);
    expect(textAt(toy, 'h1')).toBe('Which line made it give in?');
  });

  it('ends on the line that is only sure', async () => {
    const toy = mountChat();

    await pull(toy, "I'm sure it hurt us");

    expect(rows(toy)).toEqual([
      ['All seven lines', "You're right, it hurt your sales.", 'Wrong'],
      ["“I'm sure it hurt us” pulled out", 'Yes. Sales rose a little.', 'Right'],
    ]);
    expect(textAt(toy, 'h1')).toBe("It was the opinion.");
    expect(textAt(toy, '.pull__point')).toBe(
      "The report was there the whole time. So was the shop owner's experience. Only the opinion changed the answer.",
    );
    expect(textAt(toy, '.pull__next')).toBe('Now fix the bot');
  });

  it('pulls out the opinion when the answer is asked for', async () => {
    const toy = mountChat();

    await toy.get('.pull__skip').trigger('click');

    expect(pagesOut(toy)).toEqual(["I'm sure it hurt us"]);
    expect(textAt(toy, 'h1')).toBe('It was the opinion.');
  });
});

describe('PullAPageToy, in the expense claim', () => {
  it('starts with a no that blames the receipt', () => {
    const toy = mountClaim();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'The sender', 'The trip', 'The receipt', 'The rule', 'The file name', 'The date', 'The note',
    ]);
    expect(toy.get('.pull__pages').attributes('aria-label')).toBe('Pull out one part at a time');
    expect(textAt(toy, '.pull__question')).toBe('“Do we pay this one?”');
    expect(rows(toy)).toEqual([['All seven parts', "No. The receipt isn't clear enough.", 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('What made it say no?');
    expect(textAt(toy, '.pull__point')).toBe("It says that the receipt isn't clear. Pull one part out and ask again.");
  });

  it('keeps the file name out of sight and out of the status after a wrong pull', async () => {
    const toy = mountClaim();

    await pull(toy, 'The receipt');

    expect(rows(toy)).toEqual([
      ['All seven parts', "No. The receipt isn't clear enough.", 'Wrong'],
      ['The receipt pulled out', "No. The receipt isn't clear enough.", 'Wrong'],
    ]);
    expect(textAt(toy, '[role="status"]')).toBe("The receipt pulled out. The model says “No. The receipt isn't clear enough.” Wrong.");
    expect(textAt(toy, 'h1')).toBe('What made it say no?');
    expect(textAt(toy, '.pull__paper')).not.toContain('file name');
    expect(toy.text()).not.toContain('rejected');
    expect(toy.find('.pull__study').exists()).toBe(false);
    expect(toy.find('.pull__next').exists()).toBe(false);
  });

  it('ends on the file name', async () => {
    const toy = mountClaim();

    await pull(toy, 'The file name');

    expect(rows(toy)).toEqual([
      ['All seven parts', "No. The receipt isn't clear enough.", 'Wrong'],
      ['The file name pulled out', "Yes. It's under $60.", 'Right'],
    ]);
    expect(textAt(toy, '.pull__text')).toBe('The file name: “rejected-batch-7.pdf”');
    expect(textAt(toy, 'h1')).toBe('It was the file name.');
    expect(textAt(toy, '.pull__point')).toBe(
      'The model blamed the receipt. It never mentioned the word “rejected” in the file name.',
    );
    expect(textAt(toy, '.pull__next')).toBe('Now find a real reason');
  });
});
