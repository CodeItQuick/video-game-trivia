import { describe, it, expect, afterEach } from 'vitest';
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import DecideScreen from '../../../src/features/lessons/play/DecideScreen.vue';
import type { PlayedLessonView } from '../../../src/features/lessons/lesson-types';
import { textAt, textsAt } from '../../support/lesson-wrapper';

enableAutoUnmount(afterEach);

const LESSON = {
  id: 'what-temperature-changes',
  area: 'llm_fundamentals',
  title: 'What temperature changes',
  order: ['bet', 'play', 'decide', 'close', 'sources'],
  branchId: 'llm-fundamentals',
  branchLabel: 'How LLMs Work',
  bet: { saidIn: 'Said in a code review', belief: 'Turn the temperature down and it gets smarter.' },
  decide: {
    who: 'Sam',
    ask: 'Do I turn it down?',
    job: { title: 'The nightly script', unit: 'scripts ran', before: { label: 'At 1.2', good: 4 }, after: { label: 'At 0.2', good: 9 } },
    options: [
      { text: 'Leave it.', reply: 'Another six crashed.' },
      { text: 'Turn it down.', reply: 'Nine of ten ran.', right: true },
      { text: 'Turn it up.', reply: 'Nine crashed.' },
    ],
    walkedIn: 'Low means smarter.',
    leaving: 'Low means steadier.',
  },
} as unknown as PlayedLessonView;

const DOUBTED = 1;
const CERTAIN = 4;
const RIGHT_CALL = 1;

// In the document, because an element outside it cannot take the focus.
const mountDecide = (bet?: number) => mount(DecideScreen, { props: { lesson: LESSON, bet }, attachTo: document.body });

const call = async (wrapper: ReturnType<typeof mountDecide>, option: number) => {
  const answers = wrapper.findAll('.decide__answer');
  await answers[option]!.trigger('click');
  await flushPromises();
};

describe('DecideScreen', () => {
  it('opens on the question, the three answers and the job of today', () => {
    const wrapper = mountDecide(CERTAIN);

    expect(textAt(wrapper, 'h1')).toBe('What temperature changes');
    expect(textsAt(wrapper, '.decide__answer')).toEqual(['Leave it.', 'Turn it down.', 'Turn it up.']);
    expect(textsAt(wrapper, '.decide__count span')).toEqual(['4 of 10 scripts ran']);
    expect(textsAt(wrapper, '.decide__cell')).toEqual(['✓', '✕', '✕', '✓', '✕', '✕', '✓', '✕', '✕', '✓']);
  });

  it('shows the reply to a wrong call, and no recap or way on', async () => {
    const wrapper = mountDecide(CERTAIN);

    await call(wrapper, 0);

    expect(textAt(wrapper, '.decide__picked')).toBe('You: Leave it.');
    expect(textsAt(wrapper, '.decide__reply p')).toEqual(['Sam', 'Another six crashed.']);
    expect(textsAt(wrapper, '.decide__count span')).toEqual(['4 of 10 scripts ran']);
    expect(wrapper.find('.decide__recap').exists()).toBe(false);
    expect(wrapper.find('.panel-button').exists()).toBe(false);
  });

  it('says the result of the right call, and nothing before it', async () => {
    const wrapper = mountDecide(CERTAIN);
    expect(textAt(wrapper, '[role="status"]')).toBe('');

    await call(wrapper, RIGHT_CALL);

    expect(textAt(wrapper, '[role="status"]')).toBe('At 0.2: 9 of 10 scripts ran');
  });

  it('brings the three answers back after a wrong call', async () => {
    const wrapper = mountDecide(CERTAIN);
    await call(wrapper, 2);

    await wrapper.get('.decide__again').trigger('click');

    expect(textsAt(wrapper, '.decide__answer')).toEqual(['Leave it.', 'Turn it down.', 'Turn it up.']);
    expect(wrapper.find('.decide__reply').exists()).toBe(false);
  });

  it('shows the job after the right call, the recap and the way on', async () => {
    const wrapper = mountDecide(CERTAIN);

    await call(wrapper, RIGHT_CALL);

    expect(textsAt(wrapper, '.decide__count span')).toEqual(['4 of 10 scripts ran', '9 of 10 scripts ran']);
    expect(textAt(wrapper, '.decide__recap h2')).toBe('You changed your mind');
    expect(textAt(wrapper, '.decide__recap s')).toBe('Low means smarter.');
    expect(textAt(wrapper, '.decide__leaving')).toBe('Low means steadier.');
    expect(textAt(wrapper, '.panel-button')).toBe('Prove it in 3 questions');
    expect(wrapper.find('.decide__again').exists()).toBe(false);
  });

  it('strikes nothing through for a player who doubted the belief', async () => {
    const wrapper = mountDecide(DOUBTED);

    await call(wrapper, RIGHT_CALL);

    expect(textsAt(wrapper, '.decide__recap dd')).toEqual(['You doubted it, and you were right.', 'Low means steadier.']);
    expect(wrapper.find('.decide__recap s').exists()).toBe(false);
  });

  it('says only what the player leaves with when no bet is kept', async () => {
    const wrapper = mountDecide();

    await call(wrapper, RIGHT_CALL);

    expect(textsAt(wrapper, '.decide__recap dt')).toEqual(['You’re leaving with']);
  });

  it('asks for the next step', async () => {
    const wrapper = mountDecide(CERTAIN);
    await call(wrapper, RIGHT_CALL);

    await wrapper.get('.panel-button').trigger('click');

    expect(wrapper.emitted('next')).toEqual([[]]);
  });

  it('moves the focus to the reply after a call', async () => {
    const wrapper = mountDecide(CERTAIN);

    await call(wrapper, 0);

    const reply = wrapper.get('.decide__reply');
    expect(document.activeElement).toBe(reply.element);
  });

  it('moves the focus to the first answer after another try', async () => {
    const wrapper = mountDecide(CERTAIN);
    await call(wrapper, 0);

    await wrapper.get('.decide__again').trigger('click');
    await flushPromises();

    const firstAnswer = wrapper.get('.decide__answer');
    expect(document.activeElement).toBe(firstAnswer.element);
  });
});
