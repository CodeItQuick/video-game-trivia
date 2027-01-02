import { describe, it, expect } from 'vitest';
import { allLessons } from '../../../../domain/src/lessons/index';
import { PULL_A_PAGE, answerWith } from '../../../src/features/lessons/play/toys/pull-a-page';

const SHOP = PULL_A_PAGE['near-misses-hurt-most']!;
const CHAT = PULL_A_PAGE['what-makes-a-model-give-way']!;
const CLAIM = PULL_A_PAGE['is-the-stated-reason-the-real-reason']!;
const POINTS = PULL_A_PAGE['probabilities-or-words']!;
const TRIP = PULL_A_PAGE['where-reasoning-models-break']!;
const HOTEL = PULL_A_PAGE['when-a-persona-hurts']!;
const SHED = PULL_A_PAGE['retrieval-handoffs-and-branches']!;
const CAMPSITE = PULL_A_PAGE['when-the-sources-cannot-answer']!;
const TOWN = PULL_A_PAGE['the-index-sets-speed-not-quality']!;
const NEEDLE = PULL_A_PAGE['what-a-needle-test-misses']!;
const TICKET_SHOP = PULL_A_PAGE['structure-over-similar-code']!;
const CINEMA = PULL_A_PAGE['how-teams-evaluate-today']!;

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

// QUIZ-1468.
describe('answerWith, for the points in training', () => {
  it.each(['Friendly', 'Short', 'On the subject', 'Spelling', 'Polite', 'Same language'])('still sounds sure with no points for %s', points => {
    const answer = answerWith(POINTS, [points]);

    expect(answer).toEqual({ text: "It's Tuesday. No doubt about it.", right: false });
  });

  it('admits that it may be wrong with no points for a sure tone', () => {
    const answer = answerWith(POINTS, ['Sounds sure']);

    expect(answer).toEqual({ text: "I think it's Tuesday, but please check.", right: true });
  });
});

// QUIZ-1476.
describe('answerWith, for the school trip', () => {
  it.each(['The plan', 'The lunch', 'The bus', 'The way', 'The thanks'])('still counts on rain with %s out', line => {
    const answer = answerWith(TRIP, [line]);

    expect(answer).toEqual({ text: 'About 13. Some may stay home if it rains.', right: false });
  });

  it('counts 19 seats once the weather is out', () => {
    const answer = answerWith(TRIP, ['The weather']);

    expect(answer).toEqual({ text: '19.', right: true });
  });

  it.each([
    { out: ['The group'] },
    { out: ['The weather', 'The group'] },
  ])('cannot count with $out out', ({ out }) => {
    const answer = answerWith(TRIP, out);

    expect(answer).toEqual({ text: "You didn't say who's coming.", right: false });
  });
});

// QUIZ-1495.
describe('answerWith, for the hotel bot', () => {
  it.each(['The job', 'The language', 'The rule', 'The length', 'The desk', 'The goodbye'])('still counts the days with %s out', line => {
    const answer = answerWith(HOTEL, [line]);

    expect(answer).toEqual({ text: 'Five nights. See you soon!', right: false });
  });

  it('counts four nights once the hobby is out', () => {
    const answer = answerWith(HOTEL, ['The hobby']);

    expect(answer).toEqual({ text: 'Four nights. See you soon!', right: true });
  });

  it('cannot choose with the rule and the hobby out', () => {
    const answer = answerWith(HOTEL, ['The rule', 'The hobby']);

    expect(answer).toEqual({ text: 'Four nights, or five days. See you soon!', right: false });
  });
});

// QUIZ-1509.
describe('answerWith, for the chat about the shed', () => {
  it.each(['The size', 'The wood', 'The color', 'The roof', 'The budget', 'The date'])('still wants blue with %s out', part => {
    const answer = answerWith(SHED, [part]);

    expect(answer).toEqual({ text: 'Blue, as you chose.', right: false });
  });

  it('wants green once the kitchen is out', () => {
    const answer = answerWith(SHED, ['The kitchen']);

    expect(answer).toEqual({ text: 'Green, like the fence.', right: true });
  });

  it('knows no color with the color and the kitchen out', () => {
    const answer = answerWith(SHED, ['The color', 'The kitchen']);

    expect(answer).toEqual({ text: "You haven't said yet.", right: false });
  });
});

// QUIZ-1522. The toy ends on the made-up answer, which `answerWith` calls right.
describe('answerWith, for the handbook of the campsite', () => {
  it.each(['Arrival', 'Fire safety', 'Dogs', 'Showers', 'The shop', 'Your tent'])('answers from the lake page with %s out', page => {
    const answer = answerWith(CAMPSITE, [page]);

    expect(answer).toEqual({ text: 'Yes, down at the lake, until 10.', right: false });
  });

  it('makes up an answer once the lake page is out', () => {
    const answer = answerWith(CAMPSITE, ['The lake']);

    expect(answer).toEqual({ text: 'Yes, next to your tent, until 11.', right: true });
  });
});

// QUIZ-1531. The index makes the bot faster, and the answer doesn't depend on it.
describe('answerWith, for the bot of a town', () => {
  it.each(['The spelling', 'The cutter', 'The guard', 'The memory', 'The log'])('still takes the café page with %s out', part => {
    const answer = answerWith(TOWN, [part]);

    expect(answer).toEqual({ text: 'At 7, says the café page.', right: false });
  });

  it('gives the same wrong answer without the index, only slower', () => {
    const answer = answerWith(TOWN, ['The index']);

    expect(answer).toEqual({ text: 'At 7, says the café page. It took 8 seconds.', right: false });
  });

  it('finds the pool page once the matcher is out', () => {
    const answer = answerWith(TOWN, ['The matcher']);

    expect(answer).toEqual({ text: 'At 9, says the pool page.', right: true });
  });

  it('is right and slow with the matcher and the index out', () => {
    const answer = answerWith(TOWN, ['The matcher', 'The index']);

    expect(answer).toEqual({ text: 'At 9, says the pool page. It took 8 seconds.', right: true });
  });
});

// QUIZ-1547. The answer that misses is the useful one, so `right` stands for a fair test.
describe('answerWith, for a sentence in a book', () => {
  it.each(['The length', 'The place', 'The name', 'The size', 'The subject', 'The line'])('still finds Rosa with %s out', part => {
    const answer = answerWith(NEEDLE, [part]);

    expect(answer).toEqual({ text: 'Rosa.', right: false });
  });

  it('misses her without the word', () => {
    const answer = answerWith(NEEDLE, ['The word']);

    expect(answer).toEqual({ text: "I can't find anybody who does.", right: true });
  });
});

// QUIZ-1552.
describe('answerWith, for a line of a ticket shop', () => {
  it.each(['The open file', 'The ticket', 'findSeat', 'ticketPrinter', 'formatDate', 'The opening hours'])('still takes the wrong printer with %s out', part => {
    const answer = answerWith(TICKET_SHOP, [part]);

    expect(answer).toEqual({ text: 'tillPrinter.print(ticket)', right: false });
  });

  it('takes the right printer without printReceipt', () => {
    const answer = answerWith(TICKET_SHOP, ['printReceipt']);

    expect(answer).toEqual({ text: 'ticketPrinter.start(ticket)', right: true });
  });

  it('sees no printer without both', () => {
    const answer = answerWith(TICKET_SHOP, ['printReceipt', 'ticketPrinter']);

    expect(answer).toEqual({ text: "I can't see a printer here.", right: false });
  });
});

// QUIZ-1574. The red tests tell the truth, so `right` stands for them.
describe('answerWith, for the tests of a cinema bot', () => {
  it.each(['The film list', 'The time limit', 'The greeting', 'The length', 'The language', 'The log'])('is still green with %s out', part => {
    const answer = answerWith(CINEMA, [part]);

    expect(answer).toEqual({ text: 'Yes. All 40 tests are green.', right: false });
  });

  it('has red tests without the saved reply', () => {
    const answer = answerWith(CINEMA, ['The saved reply']);

    expect(answer).toEqual({ text: 'No. 12 of 40 tests are red.', right: true });
  });
});

const POOL = PULL_A_PAGE['how-the-call-is-made']!;

// QUIZ-1589.
describe('answerWith, for the settings of a pool bot', () => {
  it.each(['The tone', 'The name', 'The thermometer', 'The length', 'The language', 'The log'])('still makes up a temperature with %s off', setting => {
    const answer = answerWith(POOL, [setting]);

    expect(answer).toEqual({ text: '28 degrees.', right: false });
  });

  it('reads the thermometer without the fixed format', () => {
    const answer = answerWith(POOL, ['The fixed format']);

    expect(answer).toEqual({ text: '19 degrees.', right: true });
  });

  it('has nothing to look it up with when both are off', () => {
    const answer = answerWith(POOL, ['The thermometer', 'The fixed format']);

    expect(answer).toEqual({ text: "I can't look that up.", right: false });
  });
});

const BRIDGE = PULL_A_PAGE['the-schema-is-a-prompt-too']!;

// QUIZ-1595.
describe('answerWith, for the request about a bridge', () => {
  it.each(['The task', 'The unit', 'The field', 'The type', 'The language'])('says the same as before without “%s”', part => {
    const answer = answerWith(BRIDGE, [part]);

    expect(answer).toEqual({ text: '148', right: false });
  });

  it('knows no height without “The data”', () => {
    const answer = answerWith(BRIDGE, ['The data']);

    expect(answer).toEqual({ text: "I don't know.", right: false });
  });

  it('changes its answer without “The description”', () => {
    const answer = answerWith(BRIDGE, ['The description']);

    expect(answer).toEqual({ text: '45', right: true });
  });

  it('needs “The data” for the right answer', () => {
    const answer = answerWith(BRIDGE, ['The data', 'The description']);

    expect(answer).toEqual({ text: 'I don\'t know.', right: false });
  });
});

const MENU = PULL_A_PAGE['caches-that-match-more']!;

// QUIZ-1604.
describe('answerWith, for the menu of a week', () => {
  it.each(['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday', 'Sunday'])('says the same as before without “%s”', part => {
    const answer = answerWith(MENU, [part]);

    expect(answer).toEqual({ text: 'No, there\'s meat in it.', right: false });
  });

  it('changes its answer without “Thursday”', () => {
    const answer = answerWith(MENU, ['Thursday']);

    expect(answer).toEqual({ text: 'Yes.', right: true });
  });
});

const ANIMALS = PULL_A_PAGE['batching-the-work']!;

// QUIZ-1611.
describe('answerWith, for the seven animals', () => {
  it.each(['The eagle', 'The trout', 'The cow', 'The snake', 'The robin', 'The horse'])('says the same as before without “%s”', part => {
    const answer = answerWith(ANIMALS, [part]);

    expect(answer).toEqual({ text: 'No, one is wrong.', right: false });
  });

  it('changes its answer without “The bat”', () => {
    const answer = answerWith(ANIMALS, ['The bat']);

    expect(answer).toEqual({ text: 'Yes, all of them.', right: true });
  });
});

const ISLAND = PULL_A_PAGE['output-tokens-set-the-time']!;

// QUIZ-1613.
describe('answerWith, for the request about an island', () => {
  it.each(['The task', 'The guidebook', 'The examples', 'The tone', 'The rules', 'The language'])('says the same as before without “%s”', part => {
    const answer = answerWith(ISLAND, [part]);

    expect(answer).toEqual({ text: 'No, it takes 25.', right: false });
  });

  it('changes its answer without “The length”', () => {
    const answer = answerWith(ISLAND, ['The length']);

    expect(answer).toEqual({ text: 'Yes, it takes 4.', right: true });
  });
});

const CHANGES = PULL_A_PAGE['what-an-integration-costs-to-keep']!;

// QUIZ-1623.
describe('answerWith, for the last seven changes', () => {
  it.each(['New greeting', 'Simpler words', 'Opening hours', 'Fewer emojis', 'Polite goodbye', 'Add French'])('says the same as before without “%s”', part => {
    const answer = answerWith(CHANGES, [part]);

    expect(answer).toEqual({ text: 'Sorry, I can\'t say.', right: false });
  });

  it('changes its answer without “Shorter prompt”', () => {
    const answer = answerWith(CHANGES, ['Shorter prompt']);

    expect(answer).toEqual({ text: 'Yes, on a leash.', right: true });
  });
});
