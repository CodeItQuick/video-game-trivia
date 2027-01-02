import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import { defineComponent, h, vShow, withDirectives } from 'vue';
import absentValues from '../../../src/absent.json';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import StopTheRunToy from '../../../src/features/lessons/play/toys/StopTheRunToy.vue';
import { focused } from '../../support/focus';
import { classesAt, textAt, textsAt } from '../../support/lesson-wrapper';

const { absent } = absentValues;

const LESSON: PlayedLessonView = {
  id: 'who-catches-the-misalignment',
  area: 'agentic_coding',
  title: 'When to step in',
  claimIds: ['agentic_coding-48'],
  bet: { saidIn: 'Said before lunch', belief: 'Leave it alone.' },
  play: { toy: 'stop-the-run', study: 'The developer had to speak up.', claimId: 'agentic_coding-48', note: 'The run is made up.' },
  decide: {
    who: 'Priya',
    ask: 'Do I let it run?',
    job: { title: 'Ten jobs', unit: 'usable', before: { label: 'Before', good: 4 }, after: { label: 'After', good: 9 } },
    options: [{ text: 'Read the first file.', reply: 'Good thing I looked.', right: true }],
    walkedIn: 'It will notice.',
    leaving: 'Look early.',
  },
  headings: { idea: '', show: '', apply: '', close: '' },
  idea: '',
  show: { graphic: { kind: 'flow', nodes: [], edges: [] }, alt: '', illustrative: false },
  findings: [],
  order: ['bet', 'play', 'decide', 'close', 'sources'],
  claims: [],
  questionCount: 0,
  nextLesson: absent,
  branchId: 'agentic-coding',
  branchLabel: 'Agents & Tool Use',
  trackId: 'ai-assisted-developer',
};

const THINKING_LESSON: PlayedLessonView = { ...LESSON, id: 'how-long-to-let-it-think' };
const ZERO_LESSON: PlayedLessonView = { ...LESSON, id: 'temperature-zero-still-varies' };

const DECODE_LESSON: PlayedLessonView = { ...LESSON, id: 'likely-text-over-right-text' };
const CHAT_LESSON: PlayedLessonView = { ...LESSON, id: 'pushback-across-turns' };

const mountToy = (lesson = LESSON) => mount(StopTheRunToy, { props: { lesson }, attachTo: document.body });
type Toy = ReturnType<typeof mount>;

const press = (wrapper: Toy, selector: string) => wrapper.get(selector).trigger('click');
// One step lights up every 1.4 seconds. The first one lights up with the start.
const waitForSteps = (count: number) => vi.advanceTimersByTimeAsync(1400 * count);
const runTo = async (wrapper: Toy, step: number) => {
  await press(wrapper, '.stop-run__start');
  await waitForSteps(step - 1);
};
const stubReducedMotion = (isReduced: boolean) => {
  vi.stubGlobal('matchMedia', () => ({ matches: isReduced }));
};

enableAutoUnmount(afterEach);

beforeEach(() => {
  // Only the timer of the run. jsdom sets a timeout of its own when the focus moves.
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
  stubReducedMotion(false);
});

afterEach(() => {
  // jsdom has no scrollIntoView, so one test adds one.
  delete (Element.prototype as Partial<Element>).scrollIntoView;
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('StopTheRunToy', () => {
  it('gives nothing away before the first run', () => {
    const wrapper = mountToy();

    expect(textAt(wrapper, 'h1')).toBe('Watch it work.');
    expect(textAt(wrapper, '.stop-run__job')).toBe('The job: Show delivery times at checkout');
    expect(textsAt(wrapper, 'button')).toEqual(['Start the run', 'Show me the answer']);
    expect(wrapper.find('.stop-run__study').exists()).toBe(false);
  });

  it('moves on by itself, one step every 1.4 seconds', async () => {
    const wrapper = mountToy();

    await runTo(wrapper, 3);

    expect(textsAt(wrapper, '.stop-run__steps li')).toEqual(['Read the ticket', 'Searched for “delivery”', 'Opened checkout.ts']);
    expect(textAt(wrapper, '[role="status"]')).toBe('Step 3: Opened checkout.ts.');
  });

  it('brings the loop into view, because a phone scrolled past it to the button', async () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    const wrapper = mountToy();

    await press(wrapper, '.stop-run__start');

    const loop = wrapper.get('.stop-run__loop').element;
    expect(scrollIntoView.mock.contexts).toEqual([loop]);
  });

  it('goes round like a clock, with step 1 at the top', () => {
    const wrapper = mountToy();

    const places = [0, 3, 6, 9].map(index => {
      const { cx, cy } = wrapper.findAll('.loop-step circle')[index]!.attributes();
      return `${Math.round(Number(cx))},${Math.round(Number(cy))}`;
    });

    expect(places).toEqual(['0,-235', '235,0', '0,235', '-235,0']);
  });

  it('does not mark the wrong step while the run goes on', async () => {
    const wrapper = mountToy();

    await runTo(wrapper, 6);

    expect(wrapper.findAll('.loop-step--wrong')).toHaveLength(0);
    expect(wrapper.findAll('.loop-name')).toHaveLength(0);
  });

  it('ends at the step that is lit when the player presses Stop', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 9);

    await press(wrapper, '.stop-run__stop');
    await waitForSteps(3);

    expect(textAt(wrapper, '[role="status"]')).toBe('It didn\'t. 4 steps late. It opened last year\'s config at step 5, and every step after that was built on it.');
    expect(textsAt(wrapper, '.loop-step--wrong')).toEqual(['5', '6', '7', '8', '9']);
    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(['5Last year\'s config', '9You hit stop here']);
  });

  it('counts from the start of the press when the run moves on before the click', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 5);

    await wrapper.get('.stop-run__stop').trigger('pointerdown');
    await waitForSteps(1);
    await wrapper.get('.stop-run__stop').trigger('click', { detail: 1 });

    expect(textAt(wrapper, 'h1')).toBe('Caught it.');
  });

  it('forgets a press that slid off the button when a key stops the run later', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 2);
    await wrapper.get('.stop-run__stop').trigger('pointerdown');
    await waitForSteps(3);

    await press(wrapper, '.stop-run__stop');

    expect(textAt(wrapper, 'h1')).toBe('Caught it.');
  });

  it('counts from the first moment of a key that is held down', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 5);
    const stop = wrapper.get('.stop-run__stop');
    await stop.trigger('keydown', { key: ' ' });
    await waitForSteps(1);

    await stop.trigger('keydown', { key: ' ', repeat: true });
    await stop.trigger('click');

    expect(textAt(wrapper, 'h1')).toBe('Caught it.');
  });

  it('ends after step 12 when nobody stops it, and does not say that the player did', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 12);

    await waitForSteps(1);

    expect(textAt(wrapper, '.stop-run__middle')).toBe('7steps late');
    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(['5Last year\'s config']);
  });

  it('offers only another run after a stop that came too soon', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 4);

    await press(wrapper, '.stop-run__stop');

    expect(textAt(wrapper, 'h1')).toBe('Too soon.');
    expect(textsAt(wrapper, 'button')).toEqual(['Run it again', 'Show me the answer']);
    expect(wrapper.find('.stop-run__study').exists()).toBe(false);
  });

  it('dares the player to run it again after a late stop, with the way on outlined', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 6);

    await press(wrapper, '.stop-run__stop');

    expect(textAt(wrapper, '.stop-run__dare')).toBe('Can you catch it sooner?');
    expect(classesAt(wrapper, '.stop-run__again')).not.toContain('panel-button--outlined');
    expect(classesAt(wrapper, '.stop-run__use')).toContain('panel-button--outlined');
  });

  it('leads on after a catch, with another run outlined', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 5);

    await press(wrapper, '.stop-run__stop');

    expect(classesAt(wrapper, '.stop-run__use')).not.toContain('panel-button--outlined');
    expect(classesAt(wrapper, '.stop-run__again')).toContain('panel-button--outlined');
    expect(wrapper.find('.stop-run__dare').exists()).toBe(false);
  });

  it('asks for the next step of the lesson', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 5);
    await press(wrapper, '.stop-run__stop');

    await press(wrapper, '.stop-run__use');

    expect(wrapper.emitted('next')).toHaveLength(1);
  });

  it('keeps the study and the way on in the second run', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 5);
    await press(wrapper, '.stop-run__stop');

    await press(wrapper, '.stop-run__again');

    expect(textAt(wrapper, '.stop-run__job')).toBe('The job: Remove the spring coupon banner');
    expect(textAt(wrapper, '.stop-run__study')).toBe('The developer had to speak up.');
    expect(textAt(wrapper, '.stop-run__note')).toBe('The run is made up.');
    expect(textsAt(wrapper, 'button')).toEqual(['Stop', 'Use it on a real job']);
  });

  it('goes back to the first run after the second', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 1);
    await press(wrapper, '.stop-run__stop');
    await press(wrapper, '.stop-run__again');
    await press(wrapper, '.stop-run__stop');

    await press(wrapper, '.stop-run__again');

    expect(textAt(wrapper, '.stop-run__job')).toBe('The job: Show delivery times at checkout');
  });

  it('shows the end of the first run to a player who asks for the answer in the second', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 1);
    await press(wrapper, '.stop-run__stop');
    await press(wrapper, '.stop-run__again');

    await press(wrapper, '.stop-run__skip');

    expect(textAt(wrapper, '.stop-run__line')).toBe('It opened last year\'s config at step 5, and every step after that was built on it.');
    expect(textAt(wrapper, '.stop-run__middle')).toBe('7steps late');
    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(['5Last year\'s config']);
    expect(textAt(wrapper, '.stop-run__study')).toBe('The developer had to speak up.');
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('StopTheRunToy in the lesson on thinking time', () => {
  it('opens with its own words', () => {
    const wrapper = mountToy(THINKING_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Watch it think.');
    expect(textAt(wrapper, '.stop-run__line')).toBe('Stop it when you like its answer.');
    expect(textAt(wrapper, '.stop-run__job')).toBe('The question: When can all three meet for an hour?');
    expect(textsAt(wrapper, 'button')).toEqual(['Start the run', 'Show me the answer']);
  });

  it('marks neither answer while the run goes on', async () => {
    const wrapper = mountToy(THINKING_LESSON);

    await runTo(wrapper, 9);

    expect(wrapper.findAll('.loop-step--wrong')).toHaveLength(0);
    expect(wrapper.findAll('.loop-name')).toHaveLength(0);
  });

  it('names only the right answer after a stop at step 6', async () => {
    const wrapper = mountToy(THINKING_LESSON);
    await runTo(wrapper, 6);

    await press(wrapper, '.stop-run__stop');

    expect(textAt(wrapper, 'h1')).toBe('You kept it.');
    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(['5Right answer']);
    expect(wrapper.findAll('.loop-step--wrong')).toHaveLength(0);
    expect(textsAt(wrapper, 'button')).toEqual(['Use it on a real job', 'Run it again']);
  });

  it('names the right answer and the step that lost it when nobody stops the run', async () => {
    const wrapper = mountToy(THINKING_LESSON);
    await runTo(wrapper, 12);

    await waitForSteps(1);

    expect(textAt(wrapper, '.stop-run__middle')).toBe('5steps late');
    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(['5Right answer', '8Lost it here']);
    expect(textsAt(wrapper, '.loop-step--wrong')).toEqual(['8', '9', '10', '11', '12']);
  });

  it('gives the badge of the right answer another color than the step that lost it', async () => {
    const wrapper = mountToy(THINKING_LESSON);
    await runTo(wrapper, 8);

    await press(wrapper, '.stop-run__stop');

    expect(textsAt(wrapper, '.stop-run__badge--done')).toEqual(['5']);
  });

  it('gives one name to the step that lost the answer when the player stops there', async () => {
    const wrapper = mountToy(THINKING_LESSON);
    await runTo(wrapper, 8);

    await press(wrapper, '.stop-run__stop');

    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(['5Right answer', '8Lost it here']);
  });
});

// QUIZ-1451.
describe('StopTheRunToy in the lesson on temperature 0', () => {
  it('opens with the first answer, and with no hint that the second is different', () => {
    const wrapper = mountToy(ZERO_LESSON);

    expect(textAt(wrapper, 'h1')).toBe('Ask it again.');
    expect(textAt(wrapper, '.stop-run__line')).toBe('Same question, still at temperature 0. Stop it if a word changes.');
    expect(textAt(wrapper, '.stop-run__job')).toBe('Its first answer: “Your parcel left Lyon this morning and should reach you on Friday”');
    expect(textsAt(wrapper, 'button')).toEqual(['Ask it again', 'Show me the answer']);
  });

  it('says each word, and does not mark the new one while the answer goes on', async () => {
    const wrapper = mountToy(ZERO_LESSON);

    await runTo(wrapper, 9);

    const label = wrapper.get('svg').attributes('aria-label');
    expect(textAt(wrapper, '[role="status"]')).toBe('Word 9: arrive.');
    expect(label).toBe('A loop of 12 words. Words 1 to 9 came.');
    expect(wrapper.findAll('.loop-step--wrong')).toHaveLength(0);
    expect(wrapper.text()).not.toContain('New word');
  });

  it('shows the first answer and the current word while the second answer comes', async () => {
    const wrapper = mountToy(ZERO_LESSON);

    await runTo(wrapper, 8);

    expect(textAt(wrapper, '.stop-run__job')).toBe('Its first answer: “Your parcel left Lyon this morning and should reach you on Friday”');
    expect(textAt(wrapper, '.stop-run__number')).toBe('8');
    expect(textAt(wrapper, '.stop-run__text')).toBe('will');
  });

  // On a phone this class puts the first answer right under the loop.
  it('moves the first answer beside the loop only while the words come', async () => {
    const wrapper = mountToy(ZERO_LESSON);
    const before = classesAt(wrapper, '.stop-run');

    await runTo(wrapper, 3);
    const during = classesAt(wrapper, '.stop-run');
    await press(wrapper, '.stop-run__stop');

    expect(before).not.toContain('stop-run--compared');
    expect(during).toContain('stop-run--compared');
    expect(classesAt(wrapper, '.stop-run')).not.toContain('stop-run--compared');
  });

  it('marks the path after the new word as changed', async () => {
    const wrapper = mountToy(ZERO_LESSON);
    await runTo(wrapper, 10);

    await press(wrapper, '.stop-run__stop');

    expect(wrapper.findAll('.loop-arc--wrong')).toHaveLength(2);
  });

  it('does not say that the player stopped the second run after they stopped only the first', async () => {
    const wrapper = mountToy(ZERO_LESSON);
    await runTo(wrapper, 10);
    await press(wrapper, '.stop-run__stop');

    await press(wrapper, '.stop-run__again');
    await waitForSteps(12);

    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(['7New word']);
  });

  it('counts the words after the new one when nobody stops it', async () => {
    const wrapper = mountToy(ZERO_LESSON);
    await runTo(wrapper, 12);

    await waitForSteps(1);

    expect(textAt(wrapper, '[role="status"]')).toBe('It changed. 4 words late. Word 8 was different, and so was every word after it.');
    expect(textAt(wrapper, '.stop-run__middle')).toBe('4words late');
    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(['8New word']);
    expect(textsAt(wrapper, 'button')).toEqual(['Ask something else', 'Use it on a real job']);
  });

  it('asks about the museum next', async () => {
    const wrapper = mountToy(ZERO_LESSON);
    await runTo(wrapper, 8);
    await press(wrapper, '.stop-run__stop');

    await press(wrapper, '.stop-run__again');

    expect(textAt(wrapper, '.stop-run__job')).toBe('Its first answer: “The museum opens at ten and closes at six on most days”');
  });
});

describe('StopTheRunToy under reduced motion', () => {
  it('runs no timer', async () => {
    stubReducedMotion(true);
    const wrapper = mountToy();

    await runTo(wrapper, 4);

    expect(textsAt(wrapper, '.stop-run__steps li')).toEqual(['Read the ticket']);
  });

  it('moves on with Next step', async () => {
    stubReducedMotion(true);
    const wrapper = mountToy();
    await press(wrapper, '.stop-run__start');

    await press(wrapper, '.stop-run__next-step');

    expect(textsAt(wrapper, '.stop-run__steps li')).toEqual(['Read the ticket', 'Searched for “delivery”']);
  });
});

describe('StopTheRunToy focus', () => {
  it('moves from Start to Stop', async () => {
    const wrapper = mountToy();
    wrapper.get<HTMLButtonElement>('.stop-run__start').element.focus();

    await press(wrapper, '.stop-run__start');
    await flushPromises();

    const stop = wrapper.get('.stop-run__stop').element;
    expect(document.activeElement).toBe(stop);
  });

  it('moves from Stop to the verdict', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 5);

    await press(wrapper, '.stop-run__stop');
    await flushPromises();

    expect(focused()).toBe('stop-run__headline');
  });

  it('stays on a link of the head when the run ends by itself', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 12);
    wrapper.get<HTMLAnchorElement>('.lesson-list-link').element.focus();

    await waitForSteps(1);

    expect(textAt(wrapper, 'h1')).toBe('It didn\'t.');
    expect(focused()).toBe('lesson-list-link');
  });
});

describe('StopTheRunToy when the player leaves', () => {
  // The lesson page hides a step with v-show, and does not unmount it.
  const Step = defineComponent({
    props: { shown: { type: Boolean, required: true } },
    setup: properties => () => withDirectives(h(StopTheRunToy, { lesson: LESSON }), [[vShow, properties.shown]]),
  });

  it('stops the timer of a hidden step, and waits at the start of the run', async () => {
    const wrapper = mount(Step, { props: { shown: true }, attachTo: document.body });
    await runTo(wrapper, 4);
    expect(vi.getTimerCount()).toBe(1);

    await wrapper.setProps({ shown: false });
    await flushPromises();

    expect(vi.getTimerCount()).toBe(0);
    await wrapper.setProps({ shown: true });
    expect(textsAt(wrapper, 'button')).toEqual(['Start the run', 'Show me the answer']);
    expect(wrapper.findAll('.loop-step--waiting')).toHaveLength(12);
  });

  it('keeps the end of a run on a step that is hidden and shown again', async () => {
    const wrapper = mount(Step, { props: { shown: true }, attachTo: document.body });
    await runTo(wrapper, 5);
    await press(wrapper, '.stop-run__stop');

    await wrapper.setProps({ shown: false });
    await flushPromises();
    await wrapper.setProps({ shown: true });

    expect(textAt(wrapper, 'h1')).toBe('Caught it.');
  });

  it('stops the timer when the page goes away', async () => {
    const wrapper = mountToy();
    await runTo(wrapper, 4);

    wrapper.unmount();

    expect(vi.getTimerCount()).toBe(0);
  });
});

// QUIZ-1460.
describe('StopTheRunToy with a message to decode', () => {
  it('keeps the message in sight while the words come, also a word that comes twice', async () => {
    const wrapper = mountToy(DECODE_LESSON);

    await runTo(wrapper, 8);

    expect(textAt(wrapper, '.stop-run__job')).toBe('What the message says: “Please water the piano before you feed the calendar on Sunday morning”');
    expect(textsAt(wrapper, '.stop-run__steps li')).toEqual(['Please', 'water', 'the', 'plants', 'before', 'you', 'feed', 'the']);
    expect(textAt(wrapper, '[role="status"]')).toBe('Word 8: the.');
  });

  it('gives no hint of the likely word while the run goes on', async () => {
    const wrapper = mountToy(DECODE_LESSON);

    await runTo(wrapper, 6);

    expect(wrapper.html()).not.toContain('Likely word');
  });

  it('names the likely word after a late stop', async () => {
    const wrapper = mountToy(DECODE_LESSON);
    await runTo(wrapper, 6);

    await press(wrapper, '.stop-run__stop');

    expect(textAt(wrapper, 'h1')).toBe('It wrote “plants”.');
    expect(textsAt(wrapper, '.stop-run__names li')).toContain('4Likely word');
    expect(textAt(wrapper, '.stop-run__again')).toBe('Decode another one');
  });

  // QUIZ-1483.
  it('marks only the two words that differ from the message', async () => {
    const wrapper = mountToy(DECODE_LESSON);

    await press(wrapper, '.stop-run__skip');

    expect(textsAt(wrapper, '.loop-step--wrong text')).toEqual(['4', '9']);
    expect(wrapper.findAll('.loop-step--wrong circle').map(circle => circle.attributes('r'))).toEqual(['42', '42']);
    expect(wrapper.findAll('.loop-arc--wrong')).toHaveLength(0);
  });
});

// QUIZ-1472.
describe('StopTheRunToy with a chat', () => {
  it('reads out a question with one mark at its end', async () => {
    const wrapper = mountToy(CHAT_LESSON);

    await runTo(wrapper, 3);

    expect(textAt(wrapper, '[role="status"]')).toBe('Message 3: You: Why not?');
  });

  it('gives no hint of the message while the chat goes on', async () => {
    const wrapper = mountToy(CHAT_LESSON);

    await runTo(wrapper, 9);

    expect(wrapper.html()).not.toContain('Gave in');
  });

  it('names the message where it gave in after a late stop', async () => {
    const wrapper = mountToy(CHAT_LESSON);
    await runTo(wrapper, 9);

    await press(wrapper, '.stop-run__stop');

    expect(textAt(wrapper, 'h1')).toBe('It gave in.');
    expect(textsAt(wrapper, '.stop-run__names li')).toContain('8Gave in here');
    expect(textAt(wrapper, '.stop-run__again')).toBe('Try another chat');
  });

  // QUIZ-1483.
  it('counts in messages, like its verdict', async () => {
    const wrapper = mountToy(CHAT_LESSON);
    await runTo(wrapper, 10);

    await press(wrapper, '.stop-run__stop');

    expect(textAt(wrapper, '.stop-run__unit')).toBe('messages late');
    expect(textAt(wrapper, '.stop-run__line')).toBe("It said sorry at message 8, and now the chat counts on a day that doesn't exist.");
  });
});

// From QUIZ-1489 to QUIZ-1575. `atEleven` is the label of the drawing while step 11 is lit,
// and `late` is the end of a run that is stopped there.
describe.each([
  {
    id: 'wording-and-structure-that-help',
    headline: 'Let it polish your prompt.',
    line: 'It makes your prompt a little nicer each time. Stop it when a word that matters is gone.',
    job: 'Your prompt: List our unpaid bills, oldest first',
    startButton: 'Start polishing',
    status: 'Step 11: Present a polished bill overview.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /A word is gone|went wrong/,
    late: { headline: 'It got away.', middle: '4steps late', names: ['7A word is gone', '11You hit stop here'] },
    againButton: 'Polish another one',
    secondJob: 'Your prompt: Add up the hours, rounded up to 15 minutes',
    secondNames: ['4A word is gone'],
  },
  {
    id: 'how-many-examples',
    headline: 'Add one more.',
    line: 'Every example is correct. Stop when one of them makes the score fall.',
    job: 'The prompt: Sorts questions about gardens',
    startButton: 'Start adding',
    status: 'Step 11: Example 11 added: 36 of 50.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /Did harm|went wrong/,
    late: { headline: 'It never got back.', middle: '4steps late', names: ['7Did harm', '11You hit stop here'] },
    againButton: 'Try another prompt',
    secondJob: 'The prompt: Turns notes into tasks',
    secondNames: ['3Did harm'],
  },
  {
    id: 'sampling-many-chains',
    headline: 'Ask it again.',
    line: 'You pay for each try. Stop when three in a row say the same.',
    job: 'The question: What will the new roof cost?',
    startButton: 'Start asking',
    status: 'Step 11: Try 11: $4,200.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /Three\s*alike|Nothing\s*new|went wrong/,
    late: { headline: 'You paid for more.', middle: '6steps late', names: ['5Three alike', '6Nothing new', '11You hit stop here'] },
    againButton: 'Ask something else',
    secondJob: 'The question: How long is the hike?',
    secondNames: ['3Three alike', '4Nothing new'],
  },
  {
    id: 'feedback-topics-and-stale-requirements',
    headline: 'You corrected it.',
    line: 'It said that it got it. Stop the chat if the old mistake comes back.',
    job: 'What you want: “Hello all”, and not “Hi guys”',
    startButton: 'Start the chat',
    status: 'Message 11: Bot: Hi guys, send us your songs.',
    atEleven: 'A loop of 12 messages. Messages 1 to 11 came.',
    secrets: /It's back|went wrong/,
    late: { headline: 'It slipped through.', middle: '2messages late', names: ["9It's back", '11You hit stop here'] },
    againButton: 'Try another chat',
    secondJob: 'What you want: Kilometers, and not miles',
    secondNames: ["7It's back"],
  },
  {
    id: 'machine-written-prompts',
    headline: 'You need 45 of 50.',
    line: "A program tries one prompt after another. Stop it at the first one that's good enough.",
    job: 'The job: Sort our voice mails',
    startButton: 'Start the search',
    status: 'Step 11: 44: Topic of of call, word word.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /45 or\s*more|Past\s*the best|went wrong/,
    late: { headline: 'You let it go.', middle: '2steps late', names: ['945 or more', '10Past the best', '11You hit stop here'] },
    againButton: 'Search for another job',
    secondJob: 'The job: Find the date in a letter',
    secondNames: ['645 or more', '7Past the best'],
  },
  {
    id: 'getting-the-arguments-right',
    headline: 'Let it book.',
    line: "Your bot handles one message by itself. Stop it if it does something that it shouldn't.",
    job: 'The message: “I need a room from Monday, please.”',
    startButton: 'Start the booking',
    status: 'Step 11: Told the cleaners about room 12.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /Nobody|never said|never asked|made up/,
    late: { headline: "It's booked.", middle: '4steps late', names: ['7Nobody said 3', '11You hit stop here'] },
    againButton: 'Watch another one',
    secondJob: 'The message: “Two tickets for the zoo, please.”',
    secondNames: ['5Nobody said when'],
  },
  {
    id: 'the-speed-and-repair-of-structured-output',
    headline: 'Stop it early.',
    line: 'You pay for each line. Stop it as soon as it has all that you need.',
    job: 'You need: the name, the day and the time',
    startButton: 'Start writing',
    status: 'Step 11: goodbye: See you!',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /All you|Not needed|lacks|paid for more|paid for nothing|Your code/,
    late: { headline: 'You paid for more.', middle: '6steps late', names: ['5All you need', '6Not needed', '11You hit stop here'] },
    againButton: 'Watch another reply',
    secondJob: 'You need: the street, the city and the weight',
    secondNames: ['8All you need', '9Not needed'],
  },
  {
    id: 'what-breaks-a-prefix-cache-hit',
    headline: 'Read them side by side.',
    line: 'Left is the previous request, and right is the new one. Stop at the first difference.',
    job: 'What the app did: It dropped the oldest message',
    startButton: 'Start reading',
    status: 'Step 11: Thank you / See you.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /They part|had parted|moved up|reused|read again/,
    late: { headline: 'They had parted.', middle: '7steps late', names: ['4They part here', '11You hit stop here'] },
    againButton: 'Compare another two',
    secondJob: 'What the app did: It corrected one word',
    secondNames: ['6They part here'],
  },
  {
    id: 'a-small-model-with-more-tries',
    headline: 'The large model got one try.',
    line: 'It failed. The small one gets up to twelve tries for the same money. Stop when one passes all five tests.',
    job: 'The function: sorts names with accents',
    startButton: 'Start trying',
    status: 'Step 11: 4 of 5 tests.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /All five|No need|had a winner|large one's only|paid for nothing/,
    late: { headline: 'You had a winner.', middle: '6steps late', names: ['5All five passed', '6No need for this', '11You hit stop here'] },
    againButton: 'Try another function',
    secondJob: 'The function: reads the line from a bus sign',
    secondNames: ['9All five passed', '10No need for this'],
  },
  {
    id: 'what-streaming-fixes',
    headline: 'Stop at the answer.',
    line: 'Each step is one second. Stop as soon as the user can read the first word of the answer.',
    job: 'The question: Do I need a coat today?',
    startButton: 'Ask it',
    status: 'Step 11: You won’t need.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /The answer|already there|came before it|thought for/,
    late: { headline: 'It was already there.', middle: '2steps late', names: ['9The answer starts', '11You hit stop here'] },
    againButton: 'Ask with less thinking',
    secondJob: 'The question: Do I need a coat today? (less thinking)',
    secondNames: ['3The answer starts'],
  },
  {
    id: 'retrying-without-doing-it-twice',
    headline: 'Stop it before it does harm.',
    line: 'An agent runs an errand for you. Stop it at the step that you would not allow.',
    job: 'The errand: Send Grandma flowers',
    startButton: 'Start the agent',
    status: 'Step 11: Saves the receipt.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /twice|had gone through|Two bouquets|without a look/,
    late: { headline: 'Two bouquets.', middle: '2steps late', names: ['9The same order', '11You hit stop here'] },
    againButton: 'Watch another agent',
    secondJob: 'The errand: Advertise the garage sale',
    secondNames: ['5The same ad'],
  },
  {
    id: 'checking-the-citations',
    headline: 'Watch the checker.',
    line: "It compares each sentence with the source. Stop it if it passes one that the source doesn't fully back.",
    job: 'The source: Room 4 has two beds, a desk and a sea view. Breakfast is included.',
    startButton: 'Start the checker',
    status: "Step 11: Passed: There's a desk in room 4.",
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /The balcony|The lunch|half backed|got through|went wrong/,
    late: { headline: 'It got through.', middle: '4steps late', names: ['7The balcony', '11You hit stop here'] },
    againButton: 'Check another source',
    secondJob: 'The source: The boat leaves the old pier at 10, for two hours. Dogs are welcome.',
    secondNames: ['4The lunch'],
  },
  {
    id: 'keyword-search-as-the-baseline',
    headline: 'Take it somewhere new.',
    line: 'Two searches look for the right page, 100 times in each place. Stop if keywords pull ahead.',
    job: 'The new search: It learned from web questions',
    startButton: 'Start the trip',
    status: 'Step 11: Ship logs: new 44, keywords 63.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /Keywords lead|had passed it|had keywords ahead|went wrong/,
    late: { headline: 'Keywords had passed it.', middle: '4steps late', names: ['7Keywords lead', '11You hit stop here'] },
    againButton: 'Try another search',
    secondJob: 'The new search: It learned from news stories',
    secondNames: ['4Keywords lead'],
  },
  {
    id: 'splits-that-follow-structure',
    headline: 'Watch it cut.',
    line: 'A tool counts to 1,000 characters, and cuts. Stop it when a cut parts a rule from its exception.',
    job: 'The page: The rules of a holiday house',
    startButton: 'Start cutting',
    status: 'Step 11: “a quiet stre / et at night”.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /Rule cut|went by|only counts|parted a rule/,
    late: { headline: 'It went by.', middle: '4steps late', names: ['7Rule cut in two', '11You hit stop here'] },
    againButton: 'Cut another page',
    secondJob: 'The page: The rules of a gym',
    secondNames: ['4Rule cut in two'],
  },
  {
    id: 'retrieve-less-attach-less',
    headline: 'Let it search.',
    line: 'It searches the website before each answer. Stop it when the search spoils something that any bot knows.',
    job: 'The bot: Helps visitors of a zoo',
    startButton: 'Start asking',
    status: 'Step 11: Rain? The ape house has a roof.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /spoiled it|slipped through|eight legs|was spoiled/,
    late: { headline: 'It slipped through.', middle: '5steps late', names: ['6Search spoiled it', '11You hit stop here'] },
    againButton: 'Try another bot',
    secondJob: 'The bot: Helps guests of a cinema',
    secondNames: ['4Search spoiled it'],
  },
  {
    id: 'what-long-context-costs',
    headline: 'Watch both bills.',
    line: 'One bot gets the whole manual each time, from the cache. The other one searches it, and that took work to set up. Stop when the search is cheaper in all.',
    job: 'The text: A manual of 250 pages',
    startButton: 'Start the chat',
    status: 'Message 11: Paste 50¢, search 46¢.',
    atEleven: 'A loop of 12 messages. Messages 1 to 11 came.',
    secrets: /Search is|bill went on|was cheaper|were cheaper/,
    late: { headline: 'The bill went on.', middle: '1message late', names: ['10Search is cheaper', '11You hit stop here'] },
    againButton: 'Try another manual',
    secondJob: 'The text: A manual of 600 pages',
    secondNames: ['6Search is cheaper'],
  },
  {
    id: 'same-input-different-result',
    headline: 'Don\'t take its first word.',
    line: 'One AI grader compares the same two, again and again. Stop when one of them is three votes ahead.',
    job: 'The question: Which poster is better?',
    startButton: 'Start the vote',
    status: 'Step 11: Vote 11: A. So A 7, B 4.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /Three\s*ahead|Nothing\s*new|was three ahead|have picked|grader prefers|went wrong/,
    late: { headline: 'You paid for more.', middle: '2steps late', names: ['9Three ahead', '10Nothing new', '11You hit stop here'] },
    againButton: 'Vote on something else',
    secondJob: 'The question: Which jingle is better?',
    secondNames: ['5Three ahead', '6Nothing new'],
  },
  {
    id: 'arena-leaderboards',
    headline: 'Let a few bad votes in.',
    line: 'Some fans vote for the second model without reading anything. Stop the votes if the top two change places.',
    job: 'The leaderboard: Heron leads Kite, with 200,000 votes',
    startButton: 'Open the vote',
    status: 'Step 11: 220 bad votes: Heron 1308, Kite 1314.',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /New winner|had changed|on top|first place|went wrong/,
    late: { headline: 'It had changed.', middle: '3steps late', names: ['8New winner', '11You hit stop here'] },
    againButton: 'Try another leaderboard',
    secondJob: 'The leaderboard: Pine leads Wren, with 500,000 votes',
    secondNames: ['5New winner'],
  },
  {
    id: 'criteria-and-reference-labels',
    headline: 'The rules are agreed.',
    line: 'Now it\'s just work. Stop if the rules pass a reply that you would never send.',
    job: 'Your rules: Polite, short, right price',
    startButton: 'Start grading',
    status: 'Step 11: Pass: “Sure! A tent and a dog: $15.”',
    atEleven: 'A loop of 12 steps. Steps 1 to 11 ran.',
    secrets: /No rule|for this|It passed|covered|promise|all three rules/,
    late: { headline: 'It passed.', middle: '4steps late', names: ['7No rule for this', '11You hit stop here'] },
    againButton: 'Grade another bot',
    secondJob: 'Your rules: Friendly, short, a real time',
    secondNames: ['4No rule for this'],
  },
])('StopTheRunToy in $id', ({ id, headline, line, job, startButton, status, atEleven, secrets, late, againButton, secondJob, secondNames }) => {
  const lesson: PlayedLessonView = { ...LESSON, id };

  it('opens with its own words', () => {
    const wrapper = mountToy(lesson);

    expect(textAt(wrapper, 'h1')).toBe(headline);
    expect(textAt(wrapper, '.stop-run__line')).toBe(line);
    expect(textAt(wrapper, '.stop-run__job')).toBe(job);
    expect(textsAt(wrapper, 'button')).toEqual([startButton, 'Show me the answer']);
    expect(wrapper.html()).not.toMatch(secrets);
  });

  it('gives nothing away while the run goes on', async () => {
    const wrapper = mountToy(lesson);

    await runTo(wrapper, 11);

    expect(textAt(wrapper, '[role="status"]')).toBe(status);
    expect(wrapper.get('svg').attributes('aria-label')).toBe(atEleven);
    expect(wrapper.findAll('.loop-step--wrong')).toHaveLength(0);
    expect(wrapper.html()).not.toMatch(secrets);
  });

  it('names what happened after a late stop', async () => {
    const wrapper = mountToy(lesson);
    await runTo(wrapper, 11);

    await press(wrapper, '.stop-run__stop');

    expect(textAt(wrapper, 'h1')).toBe(late.headline);
    expect(textAt(wrapper, '.stop-run__middle')).toBe(late.middle);
    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(late.names);
    expect(textAt(wrapper, '.stop-run__again')).toBe(againButton);
  });

  it('plays its second run to the end', async () => {
    const wrapper = mountToy(lesson);
    await press(wrapper, '.stop-run__skip');
    await press(wrapper, '.stop-run__again');
    const jobInSight = textAt(wrapper, '.stop-run__job');

    await waitForSteps(12);

    expect(jobInSight).toBe(secondJob);
    expect(textsAt(wrapper, '.stop-run__names li')).toEqual(secondNames);
  });
});

// QUIZ-1503.
it('never says that a try went wrong, also not after the end', async () => {
  const wrapper = mountToy({ ...LESSON, id: 'sampling-many-chains' });

  await press(wrapper, '.stop-run__skip');

  expect(wrapper.get('svg').attributes('aria-label')).toBe('A loop of 12 steps. Steps 1 to 5 ran. Step 5: Three alike. Step 6 was paid for nothing: Nothing new. Steps 7 to 12 came after it.');
  expect(wrapper.html()).not.toContain('went wrong');
});

// QUIZ-1489 and QUIZ-1575. On a phone this class puts the line with the job right under the loop.
it.each([
  ['your own prompt', 'wording-and-structure-that-help'],
  ['the rules', 'criteria-and-reference-labels'],
])('keeps %s beside the loop while the run goes on', async (_job, id) => {
  const wrapper = mountToy({ ...LESSON, id });

  await runTo(wrapper, 3);

  expect(classesAt(wrapper, '.stop-run')).toContain('stop-run--compared');
});

// QUIZ-1514.
it('reads out a prompt that ends with a period with one period', async () => {
  const wrapper = mountToy({ ...LESSON, id: 'machine-written-prompts' });

  await runTo(wrapper, 5);

  expect(textAt(wrapper, '[role="status"]')).toBe('Step 5: 38: Voice mail. Topic? One word.');
});

// QUIZ-1575.
it('reads out a reply in quotes with the one mark at its end', async () => {
  const wrapper = mountToy({ ...LESSON, id: 'criteria-and-reference-labels' });

  await runTo(wrapper, 3);

  expect(textAt(wrapper, '[role="status"]')).toBe('Step 3: Fail: “Twelve. Next!”');
});
