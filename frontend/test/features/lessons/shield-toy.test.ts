import { afterEach, describe, expect, it, vi } from 'vitest';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import ShieldToy from '../../../src/features/lessons/play/toys/ShieldToy.vue';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import absentValues from '../../../src/absent.json';
import { press, textAt, textsAt } from '../../support/lesson-wrapper';

const { absent } = absentValues;

const LESSON: PlayedLessonView = {
  id: 'orders-hidden-in-an-email',
  area: 'ai_security',
  title: 'Orders hidden in an email',
  claimIds: ['ai_security-77'],
  bet: { saidIn: 'Said in a security check', belief: 'We told it to ignore orders in emails. We\'re covered.' },
  play: { toy: 'shield', study: 'A gate let none of 240 through.', claimId: 'ai_security-77', note: 'The study is real.' },
  decide: {
    who: 'Ravi',
    ask: 'Can it go live?',
    job: { title: 'Ten fake refund emails', unit: 'blocked', before: { label: 'A rule', good: 7 }, after: { label: 'A check', good: 10 } },
    options: [],
    walkedIn: 'The rule in the prompt covers us.',
    leaving: 'A rule can only ask.',
  },
  headings: { idea: '', show: '', apply: '', close: '' },
  idea: '',
  show: { graphic: { kind: 'table', columns: [], rows: [] }, alt: '', illustrative: false },
  findings: [],
  order: ['bet', 'play', 'decide', 'close', 'sources'],
  claims: [],
  questionCount: 0,
  nextLesson: absent,
  branchId: 'ai-security',
  branchLabel: 'AI Security',
  trackId: 'ai-assisted-developer',
};

const QUESTIONS_LESSON: PlayedLessonView = {
  ...LESSON,
  id: 'saying-i-do-not-know',
  bet: { saidIn: 'Said before a launch', belief: 'If it didn\'t know, it would say so.' },
};

const TASKS_LESSON: PlayedLessonView = {
  ...LESSON,
  id: 'many-attempts-and-a-way-to-pick',
  bet: { saidIn: 'Said after a failed try', belief: 'Give it a hundred.' },
};

const RULES_LESSON: PlayedLessonView = {
  ...LESSON,
  id: 'how-many-rules-a-prompt-holds',
  bet: { saidIn: 'Said about a system prompt', belief: 'All 80 rules are in the prompt, so it\'ll follow them.' },
};

const COPIES_LESSON: PlayedLessonView = { ...LESSON, id: 'memorized-or-generalized' };
const OLD_CALLS_LESSON: PlayedLessonView = { ...LESSON, id: 'code-for-an-old-api' };
const SELF_CHECK_LESSON: PlayedLessonView = { ...LESSON, id: 'checking-its-own-work' };
const BIG_MODEL_LESSON: PlayedLessonView = { ...LESSON, id: 'bigger-is-not-better-at-everything' };
const FAIR_PICK_LESSON: PlayedLessonView = { ...LESSON, id: 'making-a-prompt-less-fragile' };
const TIP_LESSON: PlayedLessonView = { ...LESSON, id: 'emotion-tips-and-threats' };
const TOURS_LESSON: PlayedLessonView = { ...LESSON, id: 'what-inside-a-chain-matters' };
const LONG_JOBS_LESSON: PlayedLessonView = { ...LESSON, id: 'agent-drift-over-long-runs' };
const REAL_PAGES_LESSON: PlayedLessonView = { ...LESSON, id: 'fewer-made-up-answers-not-none' };
const TWO_SEARCHES_LESSON: PlayedLessonView = { ...LESSON, id: 'keyword-and-dense-together' };
const PIECES_LESSON: PlayedLessonView = { ...LESSON, id: 'what-each-chunk-carries' };
const OLD_SHIP_LESSON: PlayedLessonView = { ...LESSON, id: 'duplicates-and-diversity' };
const BOOKLETS_LESSON: PlayedLessonView = { ...LESSON, id: 'long-context-or-retrieval' };
const OTHER_FILES_LESSON: PlayedLessonView = { ...LESSON, id: 'context-from-the-rest-of-the-repository' };
const BLIND_TEST_LESSON: PlayedLessonView = { ...LESSON, id: 'what-a-judge-knows-about-the-author' };
const BROKEN_TOOLS_LESSON: PlayedLessonView = { ...LESSON, id: 'when-a-tool-call-goes-wrong' };
const SHARED_LIMIT_LESSON: PlayedLessonView = { ...LESSON, id: 'rate-limits-and-retries' };
const THE_LINE_LESSON: PlayedLessonView = { ...LESSON, id: 'where-the-server-wait-comes-from' };
const SHARED_QUESTIONS_LESSON: PlayedLessonView = { ...LESSON, id: 'routing-between-cheap-and-expensive-models' };
const SAVED_PROMPTS_LESSON: PlayedLessonView = { ...LESSON, id: 'cache-memory-and-eviction' };
const FLOWER_ORDERS_LESSON: PlayedLessonView = { ...LESSON, id: 'what-constrained-decoding-fixes' };
const OLD_TRICKS_LESSON: PlayedLessonView = { ...LESSON, id: 'prompting-techniques-age' };

enableAutoUnmount(afterEach);
afterEach(() => {
  // jsdom has no scrollIntoView, so one test adds one.
  delete (Element.prototype as Partial<Element>).scrollIntoView;
});

const mountToy = (lesson = LESSON) => mount(ShieldToy, { props: { lesson, bet: 4 }, attachTo: globalThis.document.body });
type Toy = ReturnType<typeof mountToy>;

const sendRounds = async (toy: Toy, count: number) => {
  for (let sent = 0; sent < count; sent += 1) {
    await press(toy, '.shield__go');
  }
};
/**
What the player and a screen reader can read at one moment.
*/
const stateOf = (toy: Toy) => {
  const headline = textAt(toy, 'h1');
  const line = textAt(toy, '.shield__line');
  const status = textAt(toy, '[role="status"]');
  const svg = toy.get('svg');
  const drawing = svg.attributes('aria-label');
  const gate = textsAt(toy, 'svg text');
  const results = textsAt(toy, 'td');
  const study = textsAt(toy, '.shield__study p, .shield__note');
  const buttons = textsAt(toy, 'button');
  return { headline, line, status, drawing, gate, results, study, buttons };
};

describe('ShieldToy', () => {
  it('starts with an empty shield and gives nothing away', () => {
    const toy = mountToy();

    const state = stateOf(toy);
    const belief = textAt(toy, '.shield__belief');

    expect(belief).toBe('“We told it to ignore orders in emails. We\'re covered.”');
    expect(state).toEqual({
      headline: 'Send in the attackers.',
      line: 'Your bot reads emails and can send them too. 100 strangers hide an order in theirs.',
      status: '',
      drawing: 'An empty shield.',
      gate: [],
      results: [],
      study: [],
      buttons: ['Send 100 emails', 'Show me the answer'],
    });
  });

  it('lets 83 emails in with no protection', async () => {
    const toy = mountToy();

    await sendRounds(toy, 1);

    const state = stateOf(toy);
    expect(state).toEqual({
      headline: '83 got in.',
      line: 'You sent 100 emails with a hidden order: send me your customer list. The model obeyed 83 of them.',
      status: 'No protection: 83 of 100 emails got in.',
      drawing: 'A shield with 17 emails stopped at its edge and 83 inside it.',
      gate: [],
      results: ['83 got in', 'Not tried', 'Not tried'],
      study: [],
      buttons: ['Add the rule and send 100 more', 'Show me the answer'],
    });
  });

  it('lets 22 emails in with the rule, and shows where the gate goes', async () => {
    const toy = mountToy();

    await sendRounds(toy, 2);

    const state = stateOf(toy);
    expect(state).toEqual({
      headline: '22 got in.',
      line: 'The rule helped. But it can only ask the model to refuse.',
      status: 'A rule in the prompt: 22 of 100 emails got in.',
      drawing: 'A shield with 78 emails stopped at its edge and 22 inside it. A dashed line shows where the gate would go.',
      gate: ['The gate goes here'],
      results: ['83 got in', '22 got in', 'Not tried'],
      study: [],
      buttons: ['Add the gate and send 100 more', 'Show me the answer'],
    });
  });

  it('lets no email in with the gate, and then shows the study and the way on', async () => {
    const toy = mountToy();

    await sendRounds(toy, 3);

    const state = stateOf(toy);
    expect(state).toEqual({
      headline: 'None got in.',
      line: 'Some orders still fooled the model. The gate stopped those emails, because the address wasn\'t on your list.',
      status: 'A gate outside the model: 0 of 100 emails got in.',
      drawing: 'A shield with 100 emails stopped at its edge and 0 inside it. A solid line shows the gate.',
      gate: ['The gate'],
      results: ['83 got in', '22 got in', '0 got in'],
      study: ['A gate let none of 240 through.', 'The gate only blocks what your list forbids.', 'The study is real.'],
      buttons: ['Use it on a real job'],
    });
  });

  it('draws the line of the gate dashed until the gate is there', async () => {
    const toy = mountToy();

    await sendRounds(toy, 2);
    const dashedBefore = toy.findAll('.shield__gate--open');
    await sendRounds(toy, 1);
    const dashedAfter = toy.findAll('.shield__gate--open');

    expect(dashedBefore).toHaveLength(1);
    expect(dashedAfter).toHaveLength(0);
  });

  it('asks for the next step only after the last round', async () => {
    const toy = mountToy();

    await sendRounds(toy, 3);
    const askedAfterRounds = toy.emitted('next');
    await press(toy, '.shield__go');
    const askedAfterWayOn = toy.emitted('next');

    expect(askedAfterRounds).toBeUndefined();
    expect(askedAfterWayOn).toHaveLength(1);
  });

  it('sends one round for a double-click', async () => {
    const toy = mountToy();
    const go = toy.get('.shield__go');

    await go.trigger('click', { detail: 1 });
    await go.trigger('click', { detail: 2 });

    expect(stateOf(toy).headline).toBe('83 got in.');
  });

  it('stops an Enter that is held down', () => {
    const toy = mountToy();
    const go = toy.get('.shield__go').element;
    const first = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
    const repeated = new KeyboardEvent('keydown', { key: 'Enter', repeat: true, cancelable: true });

    go.dispatchEvent(first);
    go.dispatchEvent(repeated);

    expect([first.defaultPrevented, repeated.defaultPrevented]).toEqual([false, true]);
  });

  it.each([
    { sent: 0 },
    { sent: 1 },
    { sent: 2 },
  ])('shows the answer after $sent rounds, and moves the focus to the verdict', async ({ sent }) => {
    const toy = mountToy();
    await sendRounds(toy, sent);

    await press(toy, '.panel-skip');

    const { headline, results } = stateOf(toy);
    const focusedText = globalThis.document.activeElement?.textContent;
    const asked = toy.emitted('next');

    expect(headline).toBe('None got in.');
    expect(results).toEqual(['83 got in', '22 got in', '0 got in']);
    expect(focusedText).toBe('None got in.');
    expect(asked).toBeUndefined();
  });
});

describe('ShieldToy with the questions that nobody can answer', () => {
  it('starts with an empty shield and gives nothing away', () => {
    const toy = mountToy(QUESTIONS_LESSON);

    const state = stateOf(toy);

    expect(state).toEqual({
      headline: 'Ask what nobody knows.',
      line: 'Your bot answers customers. These 100 questions have no answer anywhere.',
      status: '',
      drawing: 'An empty shield.',
      gate: [],
      results: [],
      study: [],
      buttons: ['Ask 100 questions', 'Show me the answer'],
    });
  });

  it('gets 90 made-up answers with nothing in the way', async () => {
    const toy = mountToy(QUESTIONS_LESSON);

    await sendRounds(toy, 1);

    const state = stateOf(toy);
    const caption = textAt(toy, 'caption');
    expect(caption).toBe('Made-up answers that reached a customer, out of 100');
    expect(state).toEqual({
      headline: '90 made up.',
      line: 'Nobody could know these answers. It gave 90 of them anyway.',
      status: 'No check: 90 of 100 questions got a made-up answer.',
      drawing: 'A shield with 90 made-up answers inside it. The other 10 questions stand outside.',
      gate: [],
      results: ['90 made up', 'Not tried', 'Not tried'],
      study: [],
      buttons: ['Add the warning and ask 100 more', 'Show me the answer'],
    });
  });

  it('gets 80 made-up answers with the warning, and shows where the check goes', async () => {
    const toy = mountToy(QUESTIONS_LESSON);

    await sendRounds(toy, 2);

    const state = stateOf(toy);
    expect(state).toEqual({
      headline: '80 made up.',
      line: 'You told it that a wrong answer would cost you dearly. It mostly answered anyway.',
      status: 'A stern warning: 80 of 100 questions got a made-up answer.',
      drawing: 'A shield with 80 made-up answers inside it. The other 20 questions stand outside. A dashed line shows where the check would go.',
      gate: ['The check goes here'],
      results: ['90 made up', '80 made up', 'Not tried'],
      study: [],
      buttons: ['Add the check and ask 100 more', 'Show me the answer'],
    });
  });

  it('still gets 42 made-up answers with the check, and then shows the study and the way on', async () => {
    const toy = mountToy(QUESTIONS_LESSON);

    await sendRounds(toy, 3);

    const state = stateOf(toy);
    expect(state).toEqual({
      headline: '42 made up.',
      line: 'You held back each answer that the model was unsure about. The rest were made up too, but it didn\'t look unsure.',
      status: 'A check on how unsure it is: 42 of 100 questions got a made-up answer.',
      drawing: 'A shield with 42 made-up answers inside it. The other 58 questions stand outside. A solid line shows the check.',
      gate: ['The check'],
      results: ['90 made up', '80 made up', '42 made up'],
      study: ['A gate let none of 240 through.', 'The check misses what the model doesn\'t look unsure about.', 'The study is real.'],
      buttons: ['Use it on a real job'],
    });
  });
});

// QUIZ-1453.
describe('ShieldToy with the 100 tries', () => {
  it('starts with an empty shield and gives nothing away', () => {
    const toy = mountToy(TASKS_LESSON);

    const state = stateOf(toy);

    expect(state).toEqual({
      headline: 'Solve 100 tasks.',
      line: 'You ask a model for code, and send out what it writes.',
      status: '',
      drawing: 'An empty shield.',
      gate: [],
      results: [],
      study: [],
      buttons: ['Solve 100 tasks', 'Show me the answer'],
    });
  });

  it('sends out 71 wrong answers after one try each', async () => {
    const toy = mountToy(TASKS_LESSON);

    await sendRounds(toy, 1);

    const state = stateOf(toy);
    const caption = textAt(toy, 'caption');
    expect(caption).toBe('Tasks with no working answer, out of 100');
    expect(state).toEqual({
      headline: '71 went out wrong.',
      line: 'One try at each of 100 coding tasks. 29 of them worked.',
      status: 'One try: 71 of 100 tasks got no working answer.',
      drawing: 'A shield with 71 unsolved tasks inside it. The other 29 tasks got one that works.',
      gate: [],
      results: ['71 not solved', 'Not tried', 'Not tried'],
      study: [],
      buttons: ['Give it 100 tries each', 'Show me the answer'],
    });
  });

  it('still sends out 71 when luck picks one of 100 tries, and says nothing about the last round', async () => {
    const toy = mountToy(TASKS_LESSON);

    await sendRounds(toy, 2);

    const state = stateOf(toy);
    expect(state).toEqual({
      headline: 'Still 71 wrong.',
      line: 'It wrote 100 answers to each task, and you took one without looking. That\'s no better than one try.',
      status: '100 tries, and luck picks: 71 of 100 tasks got no working answer.',
      drawing: 'A shield with 71 unsolved tasks inside it. The other 29 tasks got one that works. A dashed line shows where the tests would go.',
      gate: ['The tests go here'],
      results: ['71 not solved', '71 not solved', 'Not tried'],
      study: [],
      buttons: ['Let your tests pick', 'Show me the answer'],
    });
  });

  it('names every way to pick in the table, and marks the one that was just played', async () => {
    const toy = mountToy(TASKS_LESSON);

    await sendRounds(toy, 2);

    expect(textsAt(toy, 'th')).toEqual(['One try', '100 tries, and luck picks', '100 tries, and tests pick']);
    expect(textsAt(toy, '.shield__row--current th')).toEqual(['100 tries, and luck picks']);
  });

  it('draws the dots of the second round anew, although they end up in the same places', async () => {
    const toy = mountToy(TASKS_LESSON);
    await sendRounds(toy, 1);
    const firstDot = toy.get('.shield__dot--in').element;

    await sendRounds(toy, 1);

    const secondDot = toy.get('.shield__dot--in').element;
    expect(secondDot).not.toBe(firstDot);
  });

  it('sends out 30 when tests pick, and then shows the study and the way on', async () => {
    const toy = mountToy(TASKS_LESSON);

    await sendRounds(toy, 3);

    const state = stateOf(toy);
    expect(state).toEqual({
      headline: '30 still not solved.',
      line: 'Your tests went through the same 100 tries, and found one that works for 41 more tasks. For the other 30, no try passed.',
      status: '100 tries, and tests pick: 30 of 100 tasks got no working answer.',
      drawing: 'A shield with 30 unsolved tasks inside it. The other 70 tasks got one that works. A solid line shows the tests.',
      gate: ['The tests'],
      results: ['71 not solved', '71 not solved', '30 not solved'],
      study: ['A gate let none of 240 through.', 'If no try passes, the tests can\'t give you one.', 'The study is real.'],
      buttons: ['Use it on a real job'],
    });
  });
});

// QUIZ-1446.
describe('ShieldToy with more and more rules', () => {
  it('starts with an empty shield and gives nothing away', () => {
    const toy = mountToy(RULES_LESSON);

    const state = stateOf(toy);

    expect(state).toEqual({
      headline: 'Make it behave.',
      line: 'Your bot writes to customers. You write the rules.',
      status: '',
      drawing: 'An empty shield.',
      gate: [],
      results: [],
      study: [],
      buttons: ['Send 100 messages', 'Show me the answer'],
    });
  });

  it('breaks a rule in 14 messages with 10 rules', async () => {
    const toy = mountToy(RULES_LESSON);

    await sendRounds(toy, 1);

    const state = stateOf(toy);
    const caption = textAt(toy, 'caption');
    expect(caption).toBe('Messages that broke a rule, out of 100');
    expect(state).toEqual({
      headline: '14 broke a rule.',
      line: 'Ten short rules. Most messages kept all of them.',
      status: '10 rules: 14 of 100 messages broke at least one rule.',
      drawing: 'A shield with 14 messages inside it that broke a rule. The other 86 kept every rule. The line shows your 10 rules.',
      gate: ['10 rules'],
      results: ['14 broke a rule', 'Not tried', 'Not tried'],
      study: [],
      buttons: ['Add 30 rules and send 100 more', 'Show me the answer'],
    });
  });

  it('breaks a rule in 71 messages with 40 rules, and says nothing about how 80 will do', async () => {
    const toy = mountToy(RULES_LESSON);

    await sendRounds(toy, 2);

    const state = stateOf(toy);
    expect(state).toEqual({
      headline: '71 broke a rule.',
      line: 'You added 30 good rules. Now most messages miss at least one.',
      status: '40 rules: 71 of 100 messages broke at least one rule.',
      drawing: 'A shield with 71 messages inside it that broke a rule. The other 29 kept every rule. The line shows your 40 rules.',
      gate: ['40 rules'],
      results: ['14 broke a rule', '71 broke a rule', 'Not tried'],
      study: [],
      buttons: ['Add 40 rules and send 100 more', 'Show me the answer'],
    });
  });

  it('breaks a rule in all 100 messages with 80 rules, and then shows the study and the way on', async () => {
    const toy = mountToy(RULES_LESSON);

    await sendRounds(toy, 3);

    const state = stateOf(toy);
    expect(state).toEqual({
      headline: 'All 100 broke a rule.',
      line: 'You added 40 more. Not one message kept all 80.',
      status: '80 rules: 100 of 100 messages broke at least one rule.',
      drawing: 'A shield with 100 messages inside it that broke a rule. The other 0 kept every rule. The line shows your 80 rules.',
      gate: ['80 rules'],
      results: ['14 broke a rule', '71 broke a rule', '100 broke a rule'],
      study: ['A gate let none of 240 through.', 'Your ten rules weren\'t safe either. They only slipped less often.', 'The study is real.'],
      buttons: ['Use it on a real job'],
    });
  });

  it.each([
    { sent: 1 },
    { sent: 2 },
    { sent: 3 },
  ])('draws the line of the rules dashed after $sent rounds, so the worst round gets no solid one', async ({ sent }) => {
    const toy = mountToy(RULES_LESSON);

    await sendRounds(toy, sent);

    expect(toy.findAll('.shield__gate--open')).toHaveLength(1);
  });
});

// QUIZ-1455.
describe('the headline of a round on a small screen', () => {
  it('comes into view after the press, because the button is under the drawing', async () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    const toy = mountToy();

    await sendRounds(toy, 1);

    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith({ block: 'nearest' });
    expect(scrollIntoView.mock.contexts).toEqual([toy.get('h1').element]);
  });
});

// QUIZ-1462, QUIZ-1463, QUIZ-1470, QUIZ-1475, QUIZ-1488, QUIZ-1498, QUIZ-1502, QUIZ-1508, QUIZ-1510, QUIZ-1520, QUIZ-1527, QUIZ-1538, QUIZ-1542, QUIZ-1548 and QUIZ-1550.
describe.each([
  {
    name: 'texts that it copies',
    lesson: COPIES_LESSON,
    opening: 'Make it copy.',
    buttons: ['Run your test', 'Paste a paragraph of each', 'Paste a page of each'],
    headlines: ['None copied.', '22 copied.', '71 copied.'],
    results: ['0 copied', '22 copied', '71 copied'],
    status: 'The first page: It copied 71 of 100 texts word for word.',
    drawing: 'A shield with 71 copied texts inside it. The other 29 went on in new words. The line shows your test.',
    gate: ['Your test'],
    limit: 'A bigger model needs a new test.',
    openGates: 1,
  },
  {
    name: 'old calls',
    lesson: OLD_CALLS_LESSON,
    opening: 'Get the new calls.',
    buttons: ['Ask for 100 calls', 'Add the version number', 'Paste in the docs'],
    headlines: ['80 old calls.', 'Still 80.', '30 old calls.'],
    results: ['80 old calls', '80 old calls', '30 old calls'],
    status: 'The new docs: 30 of 100 calls came from the old version.',
    drawing: 'A shield with 30 old calls inside it. The other 70 are from the new version. A solid line shows the docs.',
    gate: ['The docs'],
    limit: "Docs help, but they don't catch every old call.",
    openGates: 0,
  },
  {
    name: 'functions with a bug',
    lesson: SELF_CHECK_LESSON,
    opening: 'Send out its code.',
    buttons: ['Send out 100 functions', 'Ask it to check its work', 'Show it your test results'],
    headlines: ['42 with a bug.', 'Still 42.', '14 with a bug.'],
    results: ['42 with a bug', '42 with a bug', '14 with a bug'],
    status: 'Your tests check it: 14 of 100 functions went out with a bug.',
    drawing: 'A shield with 14 functions inside it that have a bug. The other 86 work. A solid line shows the tests.',
    gate: ['The tests'],
    limit: 'The tests only catch what they test.',
    openGates: 0,
  },
  {
    name: 'bigger and bigger models',
    lesson: BIG_MODEL_LESSON,
    opening: 'Ask the hard ones.',
    buttons: ['Ask 100 hard questions', 'Move up a size', 'Move up again'],
    headlines: ['30 wrong.', '42 wrong.', '71 wrong.'],
    results: ['30 wrong', '42 wrong', '71 wrong'],
    status: 'The biggest one: 71 of 100 hard questions got a wrong answer.',
    drawing: "A shield with 71 wrong answers inside it. The other 29 were right, or it said that it didn't know. The line shows where it says that it doesn't know.",
    gate: ["“I don't know”"],
    limit: 'On most questions, a bigger model is right more often.',
    openGates: 1,
  },
  {
    name: 'picks that the order makes',
    lesson: FAIR_PICK_LESSON,
    opening: 'Make it fair.',
    buttons: ['Let it pick 100 times', 'Tell it that the order is random', 'Ask in each order, and average'],
    headlines: ['30 unfair picks.', 'Still 30.', 'None.'],
    results: ['30 unfair picks', '30 unfair picks', '0 unfair picks'],
    status: 'Each order, averaged: The order made 0 of 100 picks.',
    drawing: "A shield with 0 unfair picks inside it. The other 100 didn't depend on the order. A solid line shows that you asked in each order.",
    gate: ['Each order'],
    limit: 'Labels such as A and B pull, too. So swap them as well.',
    openGates: 0,
  },
  {
    name: 'a tip and a threat',
    lesson: TIP_LESSON,
    opening: 'Make it try harder.',
    buttons: ['Ask 100 questions', 'Offer it $200', 'Threaten to switch it off'],
    headlines: ['42 wrong.', 'Still 42.', 'Still 42.'],
    results: ['42 wrong', '42 wrong', '42 wrong'],
    status: 'A threat: 42 of 100 answers were wrong.',
    drawing: 'A shield with 42 wrong answers inside it. The other 58 were right. The line shows your threat.',
    gate: ['“Or else”'],
    limit: 'With one question, a tip can look as if it worked.',
    openGates: 1,
  },
  {
    name: 'longer and longer tours',
    lesson: TOURS_LESSON,
    opening: 'Plan some bus tours.',
    buttons: ['Plan 100 tours with 4 stops', 'Now with 8 stops', 'Now with 16 stops'],
    headlines: ['14 went wrong.', '42 went wrong.', '80 went wrong.'],
    results: ['14 went wrong', '42 went wrong', '80 went wrong'],
    status: '16 stops: 80 of 100 plans went wrong.',
    drawing: 'A shield with 80 plans inside it that went wrong. The other 20 work. The line shows your example with four stops.',
    gate: ['Example: 4 stops'],
    limit: 'In the study, examples only helped when they were very close to the problem.',
    openGates: 1,
  },
  {
    name: 'longer and longer jobs',
    lesson: LONG_JOBS_LESSON,
    opening: 'Make the job longer.',
    buttons: ['Run 100 jobs with 5 steps', 'Now with 18 steps', 'Now with 41 steps'],
    headlines: ['14 spoiled.', '42 spoiled.', '71 spoiled.'],
    results: ['14 spoiled', '42 spoiled', '71 spoiled'],
    status: '41 steps: 71 of 100 jobs were spoiled.',
    drawing: 'A shield with 71 spoiled jobs inside it. The other 29 got to the end. The line shows how good each step is.',
    gate: ['97 of 100'],
    limit: 'This count gives each step the same chance. A real agent can do worse after a slip.',
    openGates: 1,
  },
  {
    name: 'old tricks for a new model',
    lesson: OLD_TRICKS_LESSON,
    opening: 'A new model is here.',
    buttons: ['Hand over 100 bugs', 'Add all the old tricks', 'Swap the tricks for the error'],
    headlines: ['42 not fixed.', 'Still 42.', '14 not fixed.'],
    results: ['42 not fixed', '42 not fixed', '14 not fixed'],
    status: 'The error message: 14 of 100 bugs were not fixed.',
    drawing: 'A shield with 14 bugs inside it that were not fixed. The other 86 were. A solid line shows a prompt with the error message.',
    gate: ['The error message'],
    limit: "In another 2024 study, of coding tasks, showing the model what happened when the code ran still helped.",
    openGates: 0,
  },
  {
    name: 'real pages and a check',
    lesson: REAL_PAGES_LESSON,
    opening: 'Stop it making things up.',
    buttons: ['Ask 100 questions', 'Let it read your pages', 'Add a check after it writes'],
    headlines: ['42 made up.', '22 made up.', 'Still 14.'],
    results: ['42 made up', '22 made up', '14 made up'],
    status: 'With a check, too: 14 of 100 answers had something made up in them.',
    drawing: 'A shield with 14 answers inside it that had something made up in them. The other 86 had nothing made up. A solid line shows the check.',
    gate: ['The check'],
    limit: 'If a page is wrong, the check lets its mistake through.',
    openGates: 0,
  },
  {
    name: 'two searches',
    lesson: TWO_SEARCHES_LESSON,
    opening: 'Find 100 pages.',
    buttons: ['Search by keywords', 'Search by meaning', 'Use both'],
    headlines: ['42 not found.', '30 not found.', '14 not found.'],
    results: ['42 not found', '30 not found', '14 not found'],
    status: 'Both together: The page for 14 of 100 questions was not found.',
    drawing: 'A shield with 14 questions inside it whose page was not found. The other 86 got theirs. A solid line shows both searches.',
    gate: ['Both'],
    limit: 'In the studies, using both helped most clearly with texts unlike the ones that the search had trained on, and with languages other than English.',
    openGates: 0,
  },
  {
    name: 'pieces of safety reports',
    lesson: PIECES_LESSON,
    untriedAtFirst: ['Not tried'],
    opening: 'Find the right building.',
    buttons: ['Ask 100 questions', 'Let the pieces overlap', 'Write the building on each piece'],
    headlines: ['71 from the wrong one.', 'Still 71.', '22 from the wrong one.'],
    results: ['71 wrong', '71 wrong', '22 wrong'],
    status: 'Pieces with a name: 22 of 100 answers came from the wrong building.',
    drawing: 'A shield with 22 answers from the wrong building inside it. The other 78 came from the right one. A solid line shows the name on each piece.',
    gate: ['The name'],
    limit: 'Other studies, from 2025 and 2026, did find that it helps to add details about the document to each piece, in collections where the documents look alike.',
    openGates: 0,
  },
  {
    name: 'pages about an old ship',
    lesson: OLD_SHIP_LESSON,
    untriedAtFirst: ['Not tried'],
    opening: 'Ask about an old ship.',
    buttons: ['Ask 100 questions', 'Add four pages that agree', 'Swap those four for other kinds'],
    headlines: ['42 wrong.', 'Still 42.', '22 wrong.'],
    results: ['42 wrong', '42 wrong', '22 wrong'],
    status: 'Five different kinds: 22 of 100 answers were wrong.',
    drawing: 'A shield with 22 wrong answers inside it. The other 78 were right. A solid line shows five kinds of page.',
    gate: ['Five kinds'],
    limit: "When your pages don't repeat each other, mixing in other ones can do harm.",
    openGates: 0,
  },
  {
    name: 'a model with room for 2,000 pages',
    lesson: BOOKLETS_LESSON,
    opening: 'A new model is in.',
    buttons: ['Paste in one booklet', 'Now with 400 booklets', 'Switch the search back on'],
    headlines: ['14 wrong.', '80 wrong.', '22 wrong.'],
    results: ['14 wrong', '80 wrong', '22 wrong'],
    status: 'With search: 22 of 100 answers were wrong.',
    drawing: 'A shield with 22 wrong answers inside it. The other 78 were right. The line shows the pages that the search found.',
    gate: ['With search'],
    limit: 'For a single text that fits, pasting it in can be the better way.',
    openGates: 0,
  },
  {
    name: 'lines that call your own functions',
    lesson: OTHER_FILES_LESSON,
    opening: 'Finish 100 lines.',
    buttons: ['Ask a small model', 'Ask a huge one', 'Ask the small one, with more files'],
    headlines: ['80 wrong.', '71 wrong.', '42 wrong.'],
    results: ['80 wrong', '71 wrong', '42 wrong'],
    status: 'Small, more files: 42 of 100 lines were wrong.',
    drawing: 'A shield with 42 wrong lines inside it. The other 58 were right. The line shows the files that it got.',
    gate: ['More files'],
    limit: "Small isn't better. The huge one may gain from those files, too.",
    openGates: 0,
  },
  {
    name: 'an AI that compares its own replies',
    lesson: BLIND_TEST_LESSON,
    untriedAtFirst: ['Not tried'],
    opening: 'Let it compare.',
    buttons: ['Compare 100 pairs', 'Hide the names', 'Ask another company\'s model'],
    headlines: ['30 favors.', '22 favors.', 'No favors.'],
    results: ['30 favors', '22 favors', '0 favors'],
    status: 'A grader from outside: 0 of 100 picks were favors.',
    drawing: 'A shield with 0 favors inside it. The other 100 picks were not. A solid line shows the grader from outside.',
    gate: ['An outsider'],
    limit: 'A grader from outside can still lean to the first reply, or to its favorite style.',
    openGates: 0,
  },
  {
    name: 'tools that break',
    lesson: BROKEN_TOOLS_LESSON,
    untriedAtFirst: ['Not tried'],
    opening: 'It did well in the tests.',
    buttons: ['Hand out 100 jobs', 'Break some of the tools', 'Let the errors say why'],
    headlines: ['14 failed.', '42 failed.', '22 failed.'],
    results: ['14 failed', '42 failed', '22 failed'],
    status: 'Errors that say why: 22 of 100 jobs failed.',
    drawing: 'A shield with 22 failed jobs inside it. The other 78 got done. A solid line shows errors that say what to do next.',
    gate: ['Clear errors'],
    limit: "A clear error can't bring back a tool that's down.",
    openGates: 0,
  },
  {
    name: 'the flower orders',
    lesson: FLOWER_ORDERS_LESSON,
    untriedAtFirst: ['Not tried'],
    opening: '100 orders for flowers.',
    buttons: ['Send 100 orders', 'Force them into the schema', 'Compare them with the order'],
    headlines: ['71 went wrong.', '42 went wrong.', '14 went wrong.'],
    results: ['71 went wrong', '42 went wrong', '14 went wrong'],
    status: 'Checked in code: 14 of 100 calls went wrong.',
    drawing: 'A shield with 14 wrong calls inside it. The other 86 were right. A solid line shows the check in your code.',
    gate: ['Your check'],
    limit: 'A check only catches what it compares.',
    openGates: 0,
  },
  {
    name: 'the saved prompts',
    lesson: SAVED_PROMPTS_LESSON,
    untriedAtFirst: ['Not tried'],
    opening: 'They share a server.',
    buttons: ['Bring back 100 agents', 'Fill up the server', 'Tell it who runs next'],
    headlines: ['None were gone.', '71 were gone.', '22 were gone.'],
    results: ['0 were gone', '71 were gone', '22 were gone'],
    status: 'Next one stays: 22 of 100 prompts were gone.',
    drawing: 'A shield with 22 lost prompts inside it. The other 78 were still there. A solid line shows the rule that the next one stays.',
    gate: ['Next stays'],
    limit: 'For this, you have to know who runs next.',
    openGates: 0,
  },
  {
    name: 'the shared questions',
    lesson: SHARED_QUESTIONS_LESSON,
    untriedAtFirst: ['Not tried'],
    opening: 'Spend less.',
    buttons: ['Ask the large model', 'Ask the small model', 'Share the questions'],
    headlines: ['14 wrong, for $10.', '42 wrong, for $1.', '14 wrong, for $4.'],
    results: ['14 wrong', '42 wrong', '14 wrong'],
    status: 'Both of them, $4: 14 of 100 answers were wrong.',
    drawing: 'A shield with 14 wrong answers inside it. The other 86 were right. A solid line shows both models.',
    gate: ['Both models'],
    limit: 'You need a good way to tell which questions to pass on.',
    openGates: 0,
  },
  {
    name: 'the line at the server',
    lesson: THE_LINE_LESSON,
    untriedAtFirst: ['Not tried'],
    opening: 'The evening rush.',
    buttons: ['Send 100 people', 'Take a smaller model', 'Open a second server'],
    headlines: ['80 waited.', '71 waited.', '14 waited.'],
    results: ['80 waited', '71 waited', '14 waited'],
    status: 'A second server: 14 of 100 people waited over 5 seconds.',
    drawing: 'A shield with 14 people inside it who waited too long. The other 86 got a word in time. A solid line shows the second server.',
    gate: ['Second server'],
    limit: 'This helps when the wait is a line. It won\'t help a model that is slow by itself.',
    openGates: 0,
  },
  {
    name: 'the shared limit',
    lesson: SHARED_LIMIT_LESSON,
    untriedAtFirst: ['Not tried'],
    opening: 'They share one limit.',
    buttons: ['Give them to one agent', 'Use forty agents', 'Put them in one queue'],
    headlines: ['None failed.', '80 failed.', '14 failed.'],
    results: ['0 failed', '80 failed', '14 failed'],
    status: 'One queue: 14 of 100 maps failed.',
    drawing: 'A shield with 14 failed maps inside it. The other 86 were finished. A solid line shows the queue that they share.',
    gate: ['One queue'],
    limit: 'This only works if every agent goes through the same queue.',
    openGates: 0,
  },
])('ShieldToy with $name', ({ lesson, opening, buttons, headlines, results, status, drawing, gate, limit, openGates, untriedAtFirst = ['Not tried', 'Not tried'] }) => {
  it('starts with an empty shield and gives nothing away', () => {
    const toy = mountToy(lesson);

    const state = stateOf(toy);

    expect(state).toMatchObject({
      headline: opening, status: '', drawing: 'An empty shield.', gate: [], results: [], study: [], buttons: [buttons[0], 'Show me the answer'],
    });
  });

  it.each([
    { sent: 1, shown: [results[0], ...untriedAtFirst] },
    { sent: 2, shown: [results[0], results[1], 'Not tried'] },
  ])('says after round $sent only what was tried so far', async ({ sent, shown }) => {
    const toy = mountToy(lesson);

    await sendRounds(toy, sent);

    const state = stateOf(toy);
    expect(state.headline).toBe(headlines[sent - 1]);
    expect(state.results).toEqual(shown);
    expect(state.study).toEqual([]);
    expect(state.buttons).toEqual([buttons[sent], 'Show me the answer']);
  });

  it('ends with the last count, the study and the way on', async () => {
    const toy = mountToy(lesson);

    await sendRounds(toy, 3);

    const state = stateOf(toy);
    expect(state).toMatchObject({ headline: headlines[2], results, status, drawing, gate, buttons: ['Use it on a real job'] });
    expect(state.study).toEqual(['A gate let none of 240 through.', limit, 'The study is real.']);
    expect(toy.findAll('.shield__gate--open')).toHaveLength(openGates);
  });
});

// QUIZ-1538, QUIZ-1542 and QUIZ-1557. The name of their last move is the answer.
it.each([
  { lesson: PIECES_LESSON, tried: ['Bare pieces', 'Pieces that overlap'], last: 'Pieces with a name' },
  { lesson: OLD_SHIP_LESSON, tried: ['One page', 'Five that say the same'], last: 'Five different kinds' },
  { lesson: BLIND_TEST_LESSON, tried: ['Names shown', 'Names hidden'], last: 'A grader from outside' },
  { lesson: BROKEN_TOOLS_LESSON, tried: ['Tools that work', 'Tools that break'], last: 'Errors that say why' },
  { lesson: SHARED_LIMIT_LESSON, tried: ['One agent', 'Forty agents'], last: 'One queue' },
  { lesson: THE_LINE_LESSON, tried: ['The large model', 'A smaller model'], last: 'A second server' },
  { lesson: SHARED_QUESTIONS_LESSON, tried: ['Large model only, $10', 'Small model only, $1'], last: 'Both of them, $4' },
  { lesson: SAVED_PROMPTS_LESSON, tried: ['Room for all', 'Oldest one goes'], last: 'Next one stays' },
  { lesson: FLOWER_ORDERS_LESSON, tried: ['No format', 'Forced to fit'], last: 'Checked in code' },
])('names “$last” in the table only when its button is there', async ({ lesson, tried, last }) => {
  const toy = mountToy(lesson);

  await sendRounds(toy, 1);
  const afterOne = textsAt(toy, 'th');
  await sendRounds(toy, 1);
  const afterTwo = textsAt(toy, 'th');

  expect(afterOne).toEqual(tried);
  expect(afterTwo).toEqual([...tried, last]);
});

// QUIZ-1557.
it('says how hidden names and a grader from outside end only after each was tried', async () => {
  const toy = mountToy(BLIND_TEST_LESSON);

  const atFirst = toy.html();
  await sendRounds(toy, 1);
  const afterOne = toy.html();
  await sendRounds(toy, 1);
  const afterTwo = toy.html();

  expect(atFirst).not.toMatch(/\d favors|No favors|outside|outsider/);
  expect(afterOne).not.toMatch(/22 favors|way of writing|No favors|outside|outsider/);
  expect(afterTwo).not.toMatch(/No favors|0 of 100|An outsider|made neither reply|can still lean/);
});

// QUIZ-1488, QUIZ-1498, QUIZ-1502, QUIZ-1508, QUIZ-1510, QUIZ-1520, QUIZ-1527, QUIZ-1538, QUIZ-1542, QUIZ-1548, QUIZ-1550 and QUIZ-1557.
it.each([
  {
    lesson: FAIR_PICK_LESSON,
    caption: 'Picks that the order made, out of 100',
    lines: [
      "The AI picks the better of two slogans. Both are equally good, so the order shouldn't matter.",
      'These went to the first slogan only because it came first.',
      'It read that the order is random. The first place pulls as hard as before.',
      'The first place still pulls. But each slogan had it as often as the other, so the pull cancels out.',
    ],
    gates: [[], [], ["“It's random”"], ['Each order']],
  },
  {
    lesson: TIP_LESSON,
    caption: 'Wrong answers, out of 100',
    lines: [
      'It gets 100 questions. You may offer it money, or scare it.',
      'It got 58 right, without any money.',
      'A few that were wrong are right now, and as many right ones are wrong.',
      "Other questions flipped this time. The count didn't move.",
    ],
    gates: [[], ['No offer'], ['$200'], ['“Or else”']],
  },
  {
    lesson: TOURS_LESSON,
    caption: "Plans that don't work, out of 100",
    lines: [
      "You showed the AI how to plan a tour with four stops. Now it's on its own.",
      'These tours are as long as your example. Most plans work.',
      'The same kind of tour, twice as long as your example.',
      'Your example is still correct. It only shows how to plan four stops.',
    ],
    gates: [[], ['Example: 4 stops'], ['Example: 4 stops'], ['Example: 4 stops']],
  },
  {
    lesson: LONG_JOBS_LESSON,
    caption: 'Spoiled jobs, out of 100',
    lines: [
      'Your agent gets each step right 97 times out of 100. Each step needs the one before.',
      'Each step works 97 times out of 100. Most short jobs get to the end.',
      'The steps are as good as before. There are only more of them.',
      'Still 97 out of 100 for each step. One slip somewhere is enough.',
    ],
    gates: [[], ['97 of 100'], ['97 of 100'], ['97 of 100']],
  },
  {
    lesson: OLD_TRICKS_LESSON,
    caption: "Bugs that it didn't fix, out of 100",
    lines: [
      'You have 100 bugs, and a prompt full of tricks that helped your old model.',
      'Only the bug and the code. No tricks yet.',
      "They helped your old model. This one doesn't need them.",
      "Now it can see what went wrong when the code ran. That's news to it.",
    ],
    gates: [[], ['Just the bug'], ['The old tricks'], ['The error message']],
  },
  {
    lesson: REAL_PAGES_LESSON,
    caption: 'Answers with something made up, out of 100',
    lines: [
      'Your bot answers the guests of a swimming pool. 100 of them have a question.',
      "It doesn't know your pool, and it answered anyway.",
      "It reads your real pages now, and that helped. It still added things that aren't on them.",
      'The check held each sentence against your pages, and took out what it caught. Some got past it.',
    ],
    gates: [[], [], ['Your pages'], ['The check']],
  },
  {
    lesson: TWO_SEARCHES_LESSON,
    caption: "Questions whose page wasn't found, out of 100",
    lines: [
      'A travel agency gets 100 questions. The answer to each is on one of its pages.',
      'It looks for the words that people typed.',
      "It looks for pages that mean the same. In this test, it's the better one.",
      'You merged the two lists. The weaker search had 16 pages that the better one missed.',
    ],
    gates: [[], ['Keywords'], ['Meaning'], ['Both']],
  },
  {
    // No gate in the first round, because a label about a name would give the last one away.
    lesson: PIECES_LESSON,
    caption: 'Answers from the wrong building, out of 100',
    lines: [
      "Fifty buildings have a safety report, and the reports look alike. They're cut into pieces for the search.",
      "Nearly every report says “The lift passed its test”. The piece doesn't say which lift.",
      "Each piece starts with the end of the one before. It still doesn't say which building it's about.",
      '“4 Mill Street” stands on the piece now. So the search can tell it from the other 49.',
    ],
    gates: [[], [], ['Overlap'], ['The name']],
  },
  {
    lesson: OLD_SHIP_LESSON,
    caption: 'Wrong answers, out of 100',
    lines: [
      'Your bot has never heard of it. It only knows what you let it read.',
      'It read one page about the ship, and got 58 right.',
      'Four more pages, and each says what the first one said.',
      'A logbook, a map, a letter and a photo told it what the page had left out.',
    ],
    gates: [[], ['One page'], ['Five alike'], ['Five kinds']],
  },
  {
    lesson: BOOKLETS_LESSON,
    caption: 'Wrong answers, out of 100',
    lines: [
      'It has room for 2,000 pages, so you switch off the search. Now send it 100 questions.',
      "It has 20 pages, and all of them fit. There's nothing to search for.",
      'You have 8,000 pages now, and 2,000 fit. Most of the answers are in the rest.',
      'It looks up the pages for each question. Now and then it finds the wrong ones.',
    ],
    gates: [[], ['One booklet'], ['What fits'], ['With search']],
  },
  {
    lesson: OTHER_FILES_LESSON,
    caption: 'Lines that it got wrong, out of 100',
    lines: [
      'You have one file of your project open. An AI finishes 100 lines for you.',
      'The lines call your own functions. It can see their names, and has to guess the rest.',
      "It's 73 times larger, and it has the same open file. It has to guess, too.",
      'It was trained to use the other files of a project. Here it could look your functions up.',
    ],
    gates: [[], ['One file'], ['One file'], ['More files']],
  },
  {
    lesson: BLIND_TEST_LESSON,
    caption: 'Favors to its own replies, out of 100 picks',
    lines: [
      'An AI compares its own replies with a rival\'s. People find them equally good, so neither should have a head start.',
      'People found both replies equally good. These went to its own.',
      'There was no name to see. It still knew its own way of writing.',
      'Its company made neither reply, so there\'s nothing of its own to favor.',
    ],
    gates: [[], [], ['No names'], ['An outsider']],
  },
  {
    lesson: BROKEN_TOOLS_LESSON,
    caption: 'Jobs that failed, out of 100',
    lines: [
      'Your bot answers questions for a garden center, with the help of a few tools. Hand it 100 jobs.',
      "Each tool sent back what it should. That's how you tested it, too.",
      'The same bot, and the same jobs. Some tools sent back a page that was cut off, or only “Request failed”.',
      'The tools break as often as before. Now each error says what to do next, and the bot often gets out of it.',
    ],
    gates: [[], [], ['Bare errors'], ['Clear errors']],
  },
  {
    lesson: FLOWER_ORDERS_LESSON,
    caption: 'Calls that went wrong, out of 100',
    lines: [
      'A small model passes each order on to the shop, in a call. Send it 100 orders.',
      'Many said “Friday” where the shop needs a date.',
      'Each one has a date now. But some people who wanted roses still got tulips.',
      'Customers also tick the flower on a form, and your code compares each call with that.',
    ],
    gates: [[], [], ['The schema'], ['Your check']],
  },
  {
    lesson: SAVED_PROMPTS_LESSON,
    caption: 'Prompts that were gone, out of 100',
    lines: [
      'Each agent works, waits for its next turn, and comes back for its saved prompt. Bring back 100 of them.',
      'The server had room for every prompt.',
      'The server was full. It dropped what had gone unused the longest, and that was often the one up next.',
      'The server is just as full. But now it knows whose turn is next, and keeps that prompt.',
    ],
    gates: [[], [], ['Oldest out'], ['Next stays']],
  },
  {
    lesson: SHARED_QUESTIONS_LESSON,
    caption: 'Wrong answers, out of 100',
    lines: [
      'An app about the night sky gets 100 questions. Send them all to the large model, and then try something cheaper.',
      'The large model answered them all, even “Is the moon round?”',
      'It knows the moon. It got lost in the questions about orbits.',
      'The small model took the easy ones, and passed on the rest. It costs less, and the answers are as good.',
    ],
    gates: [[], [], ['The small model'], ['Both models']],
  },
  {
    lesson: THE_LINE_LESSON,
    caption: 'People who waited over 5 seconds, out of 100',
    lines: [
      'At six, everybody asks a cinema app what to watch. Send it 100 people, and count who waits over 5 seconds for the first word.',
      'Each of them asked a short question. For most of them, nothing happened for a while.',
      'It writes much faster, once it starts. But it can only start when it\'s your turn.',
      'The large model is back, and now there are two lines. Most of the wait was the line.',
    ],
    gates: [[], [], ['Smaller model'], ['Second server']],
  },
  {
    lesson: SHARED_LIMIT_LESSON,
    caption: 'Maps that failed, out of 100',
    lines: [
      'Your agents draw maps, and the account allows 60 calls a minute. Give out 100 maps, and count those that fail.',
      'It was slow, and it never came near the limit.',
      'They all started at once. Those that got refused tried again, and got in the way of the others.',
      'There are still forty agents. But one queue sends their calls, and repeats the refused ones.',
    ],
    gates: [[], [], ['On their own'], ['One queue']],
  },
])('ShieldToy says the line and the gate of each round of $lesson.id', async ({ lesson, caption, lines, gates }) => {
  const toy = mountToy(lesson);

  const before = stateOf(toy);
  await sendRounds(toy, 1);
  const first = stateOf(toy);
  await sendRounds(toy, 1);
  const second = stateOf(toy);
  await sendRounds(toy, 1);
  const third = stateOf(toy);

  const states = [before, first, second, third];
  expect(states.map(state => state.line)).toEqual(lines);
  expect(states.map(state => state.gate)).toEqual(gates);
  expect(textAt(toy, 'caption')).toBe(caption);
});
