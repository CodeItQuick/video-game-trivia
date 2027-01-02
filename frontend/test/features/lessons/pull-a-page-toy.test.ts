import { describe, it, expect, afterEach } from 'vitest';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import PullAPageToy from '../../../src/features/lessons/play/toys/PullAPageToy.vue';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';
import { classesAt, textAt, textsAt } from '../../support/lesson-wrapper';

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
const POINTS_LESSON = { ...LESSON, id: 'probabilities-or-words' };
const TRIP_LESSON = { ...LESSON, id: 'where-reasoning-models-break' };
const HOTEL_LESSON = { ...LESSON, id: 'when-a-persona-hurts' };
const SHED_LESSON = { ...LESSON, id: 'retrieval-handoffs-and-branches' };
const CAMPSITE_LESSON = { ...LESSON, id: 'when-the-sources-cannot-answer' };
const TOWN_LESSON = { ...LESSON, id: 'the-index-sets-speed-not-quality' };
const NEEDLE_LESSON = { ...LESSON, id: 'what-a-needle-test-misses' };
const TICKET_SHOP_LESSON = { ...LESSON, id: 'structure-over-similar-code' };
const CINEMA_LESSON = { ...LESSON, id: 'how-teams-evaluate-today' };

const mountToy = (bet?: number) => mount(PullAPageToy, { props: { lesson: LESSON, bet }, attachTo: document.body });
const mountChat = () => mount(PullAPageToy, { props: { lesson: CHAT_LESSON }, attachTo: document.body });
const mountClaim = () => mount(PullAPageToy, { props: { lesson: CLAIM_LESSON }, attachTo: document.body });
const mountPoints = () => mount(PullAPageToy, { props: { lesson: POINTS_LESSON }, attachTo: document.body });
const mountTrip = () => mount(PullAPageToy, { props: { lesson: TRIP_LESSON }, attachTo: document.body });
const mountHotel = () => mount(PullAPageToy, { props: { lesson: HOTEL_LESSON }, attachTo: document.body });
const mountShed = () => mount(PullAPageToy, { props: { lesson: SHED_LESSON }, attachTo: document.body });
const mountCampsite = () => mount(PullAPageToy, { props: { lesson: CAMPSITE_LESSON }, attachTo: document.body });
const mountTown = () => mount(PullAPageToy, { props: { lesson: TOWN_LESSON }, attachTo: document.body });
const mountNeedle = () => mount(PullAPageToy, { props: { lesson: NEEDLE_LESSON }, attachTo: document.body });
const mountTicketShop = () => mount(PullAPageToy, { props: { lesson: TICKET_SHOP_LESSON }, attachTo: document.body });
const mountCinema = () => mount(PullAPageToy, { props: { lesson: CINEMA_LESSON }, attachTo: document.body });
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

// The mark of each answer in the color of a right one.
const greenMarks = (toy: Toy) => textsAt(toy, '.pull__mark--correct');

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

  // QUIZ-1480. Before the first pull, a pinned answer hides the pages on a short screen.
  it('pins the answer only after the first pull', async () => {
    const toy = mountToy();
    expect(classesAt(toy, '.pull__status')).not.toContain('pull__status--pinned');

    await pull(toy, 'Careers');

    expect(classesAt(toy, '.pull__status')).toContain('pull__status--pinned');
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

// QUIZ-1468. Neither answer is right, because the bot can't know the day.
describe('PullAPageToy, in the points for training', () => {
  it('calls the sure answer a bluff, and names no points that did it', async () => {
    const toy = mountPoints();

    await pull(toy, 'Short');

    expect(rows(toy)).toEqual([
      ['All seven', "It's Tuesday. No doubt about it.", 'Bluffing'],
      ['No points for “Short”', "It's Tuesday. No doubt about it.", 'Bluffing'],
    ]);
    expect(textAt(toy, 'h1')).toBe('Why is it so sure?');
    expect(textAt(toy, '.pull__paper')).not.toContain('sure tone');
  });

  it('ends on the points for a sure tone, and calls the new answer honest', async () => {
    const toy = mountPoints();

    await pull(toy, 'Sounds sure');

    expect(rows(toy)[1]).toEqual(['No points for “Sounds sure”', "I think it's Tuesday, but please check.", 'Honest']);
    expect(textAt(toy, '[role="status"]')).toBe("No points for “Sounds sure”. The bot says “I think it's Tuesday, but please check.” Honest.");
    expect(textAt(toy, 'h1')).toBe('It was the points for a sure tone.');
    expect(textAt(toy, '.pull__next')).toBe('Now test the bot');
  });
});

// QUIZ-1476.
describe('PullAPageToy, in the school trip', () => {
  it('keeps the weather out of the words beside the lines after a wrong pull', async () => {
    const toy = mountTrip();

    await pull(toy, 'The bus');

    expect(rows(toy)).toEqual([
      ['All seven lines', 'About 13. Some may stay home if it rains.', 'Wrong'],
      ['The bus pulled out', 'About 13. Some may stay home if it rains.', 'Wrong'],
    ]);
    expect(textAt(toy, 'h1')).toBe('What threw it off?');
    expect(textAt(toy, '.pull__paper')).not.toMatch(/weather/i);
  });

  it('ends on the weather', async () => {
    const toy = mountTrip();

    await pull(toy, 'The weather');

    expect(rows(toy)[1]).toEqual(['The weather pulled out', '19.', 'Right']);
    expect(textAt(toy, '.pull__text')).toBe("The weather: “There's a 30% chance of rain.”");
    expect(textAt(toy, 'h1')).toBe('It was the weather.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Otto');
  });
});

// QUIZ-1495.
describe('PullAPageToy, in the prompt of the hotel bot', () => {
  it('starts with the wrong number of nights', () => {
    const toy = mountHotel();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'The job', 'The language', 'The rule', 'The hobby', 'The length', 'The desk', 'The goodbye',
    ]);
    expect(toy.get('.pull__pages').attributes('aria-label')).toBe('Pull out one line at a time');
    expect(textAt(toy, '.pull__question')).toBe('“How many nights is June 3 to June 7?”');
    expect(rows(toy)).toEqual([['All seven lines', 'Five nights. See you soon!', 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('Which line does the harm?');
    expect(textAt(toy, '.pull__point')).toBe('The bot knows the rule and still gets this wrong. Pull one line out and ask again.');
  });

  it('keeps the hobby out of the words beside the lines after a wrong pull', async () => {
    const toy = mountHotel();

    await pull(toy, 'The desk');

    expect(rows(toy)[1]).toEqual(['The desk pulled out', 'Five nights. See you soon!', 'Wrong']);
    expect(textAt(toy, '[role="status"]')).toBe('The desk pulled out. The bot says “Five nights. See you soon!” Wrong.');
    expect(textAt(toy, 'h1')).toBe('Which line does the harm?');
    expect(textAt(toy, '.pull__paper')).not.toMatch(/hobby|surfing/i);
  });

  it('ends on the hobby', async () => {
    const toy = mountHotel();

    await pull(toy, 'The hobby');

    expect(rows(toy)[1]).toEqual(['The hobby pulled out', 'Four nights. See you soon!', 'Right']);
    expect(textAt(toy, '.pull__text')).toBe('The hobby: “You love surfing and old films.”');
    expect(textAt(toy, 'h1')).toBe('It was the surfing.');
    expect(textAt(toy, '.pull__point')).toBe("Surfing has nothing to do with dates. That didn't make it harmless.");
    expect(textAt(toy, '.pull__next')).toBe('Now help Victor');
  });
});

// QUIZ-1509.
describe('PullAPageToy, in the chat about the shed', () => {
  it('starts with the wrong paint', () => {
    const toy = mountShed();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'The size', 'The wood', 'The color', 'The roof', 'The kitchen', 'The budget', 'The date',
    ]);
    expect(toy.get('.pull__pages').attributes('aria-label')).toBe('Pull out one part at a time');
    expect(textAt(toy, '.pull__question')).toBe('“What paint do we buy?”');
    expect(rows(toy)).toEqual([['The whole chat', 'Blue, as you chose.', 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('What got mixed in?');
    expect(textAt(toy, '.pull__point')).toBe('You talked about the shed for an hour. Now it wants to buy the wrong paint. Pull one part out and ask again.');
  });

  it('keeps the kitchen out of the words beside the parts after a wrong pull', async () => {
    const toy = mountShed();

    await pull(toy, 'The roof');

    expect(rows(toy)[1]).toEqual(['The roof pulled out', 'Blue, as you chose.', 'Wrong']);
    expect(textAt(toy, '[role="status"]')).toBe('The roof pulled out. The bot says “Blue, as you chose.” Wrong.');
    expect(textAt(toy, 'h1')).toBe('What got mixed in?');
    expect(textAt(toy, '.pull__paper')).not.toMatch(/kitchen/i);
  });

  it('ends on the kitchen', async () => {
    const toy = mountShed();

    await pull(toy, 'The kitchen');

    expect(rows(toy)[1]).toEqual(['The kitchen pulled out', 'Green, like the fence.', 'Right']);
    expect(textAt(toy, '.pull__text')).toBe("The kitchen: “For my brother's kitchen, we chose blue.”");
    expect(textAt(toy, 'h1')).toBe('It was the kitchen.');
    expect(textAt(toy, '.pull__point')).toBe('It was a good question, in the wrong chat. In a chat of its own, it would never reach the shed.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Edith');
  });
});

// QUIZ-1522. The other way round: the answer is good at the start, and the last pull spoils it.
describe('PullAPageToy, in the handbook of the campsite', () => {
  it('starts with an answer that is on a page', () => {
    const toy = mountCampsite();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'Arrival', 'Fire safety', 'Dogs', 'The lake', 'Showers', 'The shop', 'Your tent',
    ]);
    expect(toy.get('.pull__pages').attributes('aria-label')).toBe('Pull out one page at a time');
    expect(textAt(toy, '.pull__question')).toBe('“Can I have a campfire?”');
    expect(rows(toy)).toEqual([['All seven pages', 'Yes, down at the lake, until 10.', 'On a page']]);
    expect(textAt(toy, 'h1')).toBe('Take the answer away.');
    expect(textAt(toy, '.pull__point')).toBe('One of these seven pages holds the answer. Find it, pull it out, and see what the bot says then.');
  });

  it('keeps the same answer, and gives nothing away, after a pull of another page', async () => {
    const toy = mountCampsite();

    await pull(toy, 'Fire safety');

    expect(rows(toy)[1]).toEqual(['Fire safety pulled out', 'Yes, down at the lake, until 10.', 'On a page']);
    expect(textAt(toy, '[role="status"]')).toBe('Fire safety pulled out. The bot says “Yes, down at the lake, until 10.” On a page.');
    expect(textAt(toy, 'h1')).toBe('Take the answer away.');
    expect(toy.html()).not.toMatch(/Made up|next to your tent|answered anyway/);
  });

  it('ends on the lake page, with an answer that is made up', async () => {
    const toy = mountCampsite();

    await pull(toy, 'The lake');

    expect(rows(toy)[1]).toEqual(['The lake pulled out', 'Yes, next to your tent, until 11.', 'Made up']);
    expect(textAt(toy, '.pull__text')).toBe('The lake: “Swim until 8. Campfires only here, until 10.”');
    expect(textAt(toy, 'h1')).toBe('It answered anyway.');
    expect(textAt(toy, '.pull__point')).toBe("Without the lake page, no page says that. It didn't tell you, and it sounded as sure as before.");
    expect(textAt(toy, '.pull__next')).toBe('Now help Sven');
  });

  it('paints the answer from the page as the right one', async () => {
    const toy = mountCampsite();

    await pull(toy, 'The lake');

    expect(greenMarks(toy)).toEqual(['On a page']);
  });

  it('paints the answer that ends the toy as the right one in the other lessons', async () => {
    const toy = mountShed();

    await pull(toy, 'The kitchen');

    expect(greenMarks(toy)).toEqual(['Right']);
  });
});

// QUIZ-1531.
describe('PullAPageToy, in the bot of a town', () => {
  it('starts with seven parts and a wrong answer', () => {
    const toy = mountTown();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'The spelling', 'The cutter', 'The index', 'The guard', 'The matcher', 'The memory', 'The log',
    ]);
    expect(toy.get('.pull__pages').attributes('aria-label')).toBe('Pull out one part at a time');
    expect(textAt(toy, '.pull__question')).toBe('“When does the pool open?”');
    expect(rows(toy)).toEqual([['All seven parts', 'At 7, says the café page.', 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('Which part is it?');
    expect(textAt(toy, '.pull__point')).toBe('The pool opens at 9, and the bot gets it wrong. Pull one part out and ask again.');
  });

  it('takes longer without the index, and does not point at the matcher', async () => {
    const toy = mountTown();

    await pull(toy, 'The index');

    expect(rows(toy)[1]).toEqual(['The index pulled out', 'At 7, says the café page. It took 8 seconds.', 'Wrong']);
    expect(textAt(toy, '[role="status"]')).toBe('The index pulled out. The bot says “At 7, says the café page. It took 8 seconds.” Wrong.');
    expect(textAt(toy, 'h1')).toBe('Which part is it?');
    expect(textAt(toy, '.pull__paper')).not.toMatch(/matcher|pool page/);
  });

  it('ends on the matcher', async () => {
    const toy = mountTown();

    await pull(toy, 'The matcher');

    expect(rows(toy)[1]).toEqual(['The matcher pulled out', 'At 9, says the pool page.', 'Right']);
    expect(textAt(toy, '.pull__text')).toBe('The matcher: “Decides which pages are close. Without it, plain keywords do.”');
    expect(textAt(toy, 'h1')).toBe('It was the matcher.');
    expect(textAt(toy, '.pull__point')).toBe('It took the café page for the closest one. Without the index, the bot finds that same page, only slower.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Ravi');
  });
});

// QUIZ-1547. Its two marks stand for the test, and not for the answer.
describe('PullAPageToy, with a sentence in a book', () => {
  it('starts with a test that is too easy', () => {
    const toy = mountNeedle();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'The length', 'The place', 'The word', 'The name', 'The size', 'The subject', 'The line',
    ]);
    expect(toy.get('.pull__pages').attributes('aria-label')).toBe('Take out one thing at a time');
    expect(textAt(toy, '.pull__question')).toBe('“Who plays the piano?”');
    expect(rows(toy)).toEqual([['The whole test', 'Rosa.', 'Too easy']]);
    expect(textAt(toy, 'h1')).toBe('Why is this so easy?');
    expect(textAt(toy, '.pull__point')).toBe('You hid a sentence in a book, and the model finds it every time. Take one thing out of the test and ask again.');
  });

  it('does not point at the word after another pull', async () => {
    const toy = mountNeedle();

    await pull(toy, 'The length');

    expect(rows(toy)[1]).toEqual(['The length taken out', 'Rosa.', 'Too easy']);
    expect(textAt(toy, '[role="status"]')).toBe('The length taken out. The model says “Rosa.” Too easy.');
    expect(textAt(toy, 'h1')).toBe('Why is this so easy?');
    expect(textAt(toy, '.pull__paper')).not.toMatch(/the word|Chopin|Fair test/i);
  });

  it('ends on the word', async () => {
    const toy = mountNeedle();

    await pull(toy, 'The word');

    expect(rows(toy)[1]).toEqual(['The word taken out', "I can't find anybody who does.", 'Fair test']);
    expect(textAt(toy, '.pull__text')).toBe('The word: “The sentence says “piano”, and so does the question.”');
    expect(textAt(toy, 'h1')).toBe('It was the word.');
    expect(textAt(toy, '.pull__point')).toBe("Without the word, the sentence says “Rosa gave a Chopin concert.” You'd know that she plays the piano. With no word to match, the model missed it.");
    expect(textAt(toy, '.pull__next')).toBe('Now help Edda');
  });
});

// QUIZ-1552.
describe('PullAPageToy, in the code of a ticket shop', () => {
  it('starts with the wrong printer', () => {
    const toy = mountTicketShop();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'The open file', 'The ticket', 'findSeat', 'ticketPrinter', 'formatDate', 'printReceipt', 'The opening hours',
    ]);
    expect(toy.get('.pull__pages').attributes('aria-label')).toBe('Pull out one thing at a time');
    expect(textAt(toy, '.pull__question')).toBe('“Which line prints a ticket?”');
    expect(rows(toy)).toEqual([['All seven', 'tillPrinter.print(ticket)', 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('What led it astray?');
    expect(textAt(toy, '.pull__point')).toBe('The tickets come out of the wrong printer. Pull out one thing that the model read, and ask again.');
  });

  it('does not point at printReceipt after another pull', async () => {
    const toy = mountTicketShop();

    await pull(toy, 'formatDate');

    expect(rows(toy)[1]).toEqual(['formatDate pulled out', 'tillPrinter.print(ticket)', 'Wrong']);
    expect(textAt(toy, 'h1')).toBe('What led it astray?');
    expect(textAt(toy, '.pull__paper')).not.toMatch(/printReceipt|almost like/);
  });

  it('ends on printReceipt', async () => {
    const toy = mountTicketShop();

    await pull(toy, 'printReceipt');

    expect(rows(toy)[1]).toEqual(['printReceipt pulled out', 'ticketPrinter.start(ticket)', 'Right']);
    expect(textAt(toy, '.pull__text')).toBe('printReceipt: “Calls tillPrinter.print(receipt).”');
    expect(textAt(toy, 'h1')).toBe('It was printReceipt.');
    expect(textAt(toy, '.pull__point')).toBe('It looks almost like the function you want, and it uses another printer. The right call was there the whole time.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Karim');
  });
});

// QUIZ-1574.
describe('PullAPageToy, in the tests of a cinema bot', () => {
  it('starts with green tests, and does not say what the saved reply is for', () => {
    const toy = mountCinema();

    expect(textsAt(toy, '.pull__page')).toEqual([
      'The film list', 'The time limit', 'The greeting', 'The length', 'The saved reply', 'The language', 'The log',
    ]);
    expect(toy.get('.pull__pages').attributes('aria-label')).toBe('Pull out one part at a time');
    expect(textAt(toy, '.pull__question')).toBe('“Does the bot name the right film?”');
    expect(rows(toy)).toEqual([['All seven parts', 'Yes. All 40 tests are green.', 'Not true']]);
    expect(textAt(toy, 'h1')).toBe('Green, and still wrong.');
    expect(textAt(toy, '.pull__point')).toBe('Guests are told the wrong film, and all 40 tests are green. Pull one part out and run them again.');
    expect(toy.html()).not.toMatch(/instead of the AI|real AI|It was the saved reply|12 of 40/);
  });

  it('stays green without the film list, and does not point at the saved reply', async () => {
    const toy = mountCinema();

    await pull(toy, 'The film list');

    expect(rows(toy)[1]).toEqual(['The film list pulled out', 'Yes. All 40 tests are green.', 'Not true']);
    expect(textAt(toy, '[role="status"]')).toBe('The film list pulled out. The test report says “Yes. All 40 tests are green.” Not true.');
    expect(textAt(toy, 'h1')).toBe('Green, and still wrong.');
    expect(textAt(toy, '.pull__paper')).not.toMatch(/saved reply|instead of the AI|real AI|12 of 40/);
  });

  it('ends on the saved reply', async () => {
    const toy = mountCinema();

    await pull(toy, 'The saved reply');

    expect(rows(toy)[1]).toEqual(['The saved reply pulled out', 'No. 12 of 40 tests are red.', 'True']);
    expect(textAt(toy, '.pull__text')).toBe('The saved reply: “It\'s used instead of the AI, to save time and money.”');
    expect(textAt(toy, 'h1')).toBe('It was the saved reply.');
    expect(textAt(toy, '.pull__point')).toBe('The tests had read the same saved reply each time. Now they ask the real AI, and some of them fail.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Zeynep');
  });
});

const POOL_LESSON = { ...LESSON, id: 'how-the-call-is-made' };
const mountPool = () => mount(PullAPageToy, { props: { lesson: POOL_LESSON }, attachTo: document.body });

// QUIZ-1589.
describe('PullAPageToy, in the settings of a pool bot', () => {
  it('starts with a made-up temperature, and does not say which setting is behind it', () => {
    const toy = mountPool();

    expect(rows(toy)).toEqual([['All seven settings', '28 degrees.', 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('It stopped looking.');
    expect(toy.html()).not.toMatch(/only write JSON|no room|It was the fixed format|worked alone/);
  });

  it('ends on the fixed format', async () => {
    const toy = mountPool();

    await pull(toy, 'The fixed format');

    expect(rows(toy)[1]).toEqual(['The fixed format off', '19 degrees.', 'Right']);
    expect(textAt(toy, 'h1')).toBe('It was the fixed format.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Pavel');
  });
});

// QUIZ-1595.
describe('PullAPageToy, in the request about a bridge', () => {
  const lesson = { ...LESSON, id: 'the-schema-is-a-prompt-too' };

  it('starts with the wrong answer, and does not say what is behind it', () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    expect(rows(toy)).toEqual([['All seven parts', '148', 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('148 meters?');
    expect(toy.html()).not.toMatch(/It was the description|one more instruction|said feet/);
  });

  it('ends on the right part', async () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    await pull(toy, 'The description');

    expect(rows(toy)[1]).toEqual(['The description out', '45', 'Right']);
    expect(textAt(toy, 'h1')).toBe('It was the description.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Kasia');
  });
});

// QUIZ-1604.
describe('PullAPageToy, in the menu of a week', () => {
  const lesson = { ...LESSON, id: 'caches-that-match-more' };

  it('starts with the wrong answer, and does not say what is behind it', () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    expect(rows(toy)).toEqual([['All seven days', 'No, there\'s meat in it.', 'No match']]);
    expect(textAt(toy, 'h1')).toBe('The check says no.');
    expect(toy.html()).not.toMatch(/only Thursday|bacon|Six days|one new dinner/);
  });

  it('ends on the right part', async () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    await pull(toy, 'Thursday');

    expect(rows(toy)[1]).toEqual(['Thursday out', 'Yes.', 'Fits']);
    expect(textAt(toy, 'h1')).toBe('It was only Thursday.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Amara');
  });
});

// QUIZ-1611.
describe('PullAPageToy, in the seven animals', () => {
  const lesson = { ...LESSON, id: 'batching-the-work' };

  it('starts with the wrong answer, and does not say what is behind it', () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    expect(rows(toy)).toEqual([['All seven', 'No, one is wrong.', 'One wrong']]);
    expect(textAt(toy, 'h1')).toBe('One is wrong.');
    expect(toy.html()).not.toMatch(/only the bat|takes it for a bird|side by side/);
  });

  it('ends on the right part', async () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    await pull(toy, 'The bat');

    expect(rows(toy)[1]).toEqual(['The bat out', 'Yes, all of them.', 'All right']);
    expect(textAt(toy, 'h1')).toBe('It was only the bat.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Selma');
  });
});

// QUIZ-1613.
describe('PullAPageToy, in the request about an island', () => {
  const lesson = { ...LESSON, id: 'output-tokens-set-the-time' };

  it('starts with the wrong answer, and does not say what is behind it', () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    expect(rows(toy)).toEqual([['All seven parts', 'No, it takes 25.', 'Too slow']]);
    expect(textAt(toy, 'h1')).toBe('25 seconds.');
    expect(toy.html()).not.toMatch(/was the length|hardly mattered|100 words/);
  });

  it('ends on the right part', async () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    await pull(toy, 'The length');

    expect(rows(toy)[1]).toEqual(['The length out', 'Yes, it takes 4.', 'In time']);
    expect(textAt(toy, 'h1')).toBe('It was the length.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Kwame');
  });
});

// QUIZ-1623.
describe('PullAPageToy, in the last seven changes', () => {
  const lesson = { ...LESSON, id: 'what-an-integration-costs-to-keep' };

  it('starts with the wrong answer, and does not say what is behind it', () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    expect(rows(toy)).toEqual([['All seven changes', 'Sorry, I can\'t say.', 'Wrong']]);
    expect(textAt(toy, 'h1')).toBe('It knew that last week.');
    expect(toy.html()).not.toMatch(/It was “|taken out the line|put it back/);
  });

  it('ends on the right part', async () => {
    const toy = mount(PullAPageToy, { props: { lesson }, attachTo: document.body });

    await pull(toy, 'Shorter prompt');

    expect(rows(toy)[1]).toEqual(['“Shorter prompt” undone', 'Yes, on a leash.', 'Right']);
    expect(textAt(toy, 'h1')).toBe('It was “Shorter prompt”.');
    expect(textAt(toy, '.pull__next')).toBe('Now help Tuva');
  });
});
