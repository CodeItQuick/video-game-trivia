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
