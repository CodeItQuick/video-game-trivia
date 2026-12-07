import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import type { DOMWrapper } from '@vue/test-utils';
import BossFight from '../../../src/features/lessons/BossFight.vue';
import type { BossQuestion } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';

const question = (n: number): BossQuestion => ({
  claimId: `p-${n}`,
  setup: `Setup ${n}.`,
  question: `Question ${n}?`,
  options: ['Alpha', 'Beta', 'Gamma', 'Delta'],
  answer: 1,
  explanation: `Because ${n}.`,
});
const QUESTIONS = [question(1), question(2), question(3), question(4)];

const mountFight = () => mount(BossFight, { props: { questions: QUESTIONS } });
const answer = async (wrapper: ReturnType<typeof mount>, option: number) => {
  await wrapper.findAll('.boss-option')[option]!.trigger('click');
};
const answerAndGoOn = async (wrapper: ReturnType<typeof mount>, option: number) => {
  await answer(wrapper, option);
  await wrapper.find('.boss-next').trigger('click');
};
const isFullSegment = (segment: DOMWrapper<Element>) => segment.classes().includes('bg-text-primary');
const fullSegments = (wrapper: ReturnType<typeof mount>) => {
  const segments = wrapper.findAll('.boss-segment');
  return segments.filter(segment => isFullSegment(segment)).length;
};
const mountFightWith = (questions: BossQuestion[]) => mount(BossFight, { props: { questions } });

describe('BossFight', () => {
  it('opens on the first question with three hearts and a full boss bar', () => {
    const wrapper = mountFight();
    const progress = wrapper.find('.boss-progress').text();
    const hearts = wrapper.find('.boss-hearts').attributes('aria-label');

    expect(progress).toBe('Round 1 of 4');
    expect(hearts).toBe('3 of 3 hearts');
    expect(fullSegments(wrapper)).toBe(4);
  });

  // QUIZ-704.
  it('announces each answer, and the end of the hearts, from one live region', async () => {
    const wrapper = mountFightWith([question(1)]);
    const region = wrapper.find('[role="status"]');
    expect(region.text()).toBe('');
    const oneHeart = mount(BossFight, { props: { questions: QUESTIONS } });
    await answerAndGoOn(oneHeart, 0);
    await answerAndGoOn(oneHeart, 0);

    await answer(wrapper, 1);
    await answer(oneHeart, 0);

    expect(region.text()).toBe('Right. The answer is “Beta”. The boss takes a hit.');
    const oneHeartRegion = oneHeart.find('[role="status"]').text();
    expect(oneHeartRegion).toBe('Wrong. The answer is “Beta”. You lose a heart. Out of hearts.');
    expect(oneHeart.findAll('[role="status"]')).toHaveLength(1);
  });

  // QUIZ-703.
  it('names the hearts and the boss bar as images, so the glyphs are not read one by one', async () => {
    const wrapper = mountFight();

    await answer(wrapper, 1);

    const heartsRole = wrapper.find('.boss-hearts').attributes('role');
    const bar = wrapper.find('.boss-bar').attributes();

    expect(heartsRole).toBe('img');
    expect(bar).toMatchObject({ role: 'img', 'aria-label': 'Boss hit 1 of 4 times' });
  });

  it('knocks a segment off the boss bar on a right answer', async () => {
    const wrapper = mountFight();

    await answer(wrapper, 1);

    const result = wrapper.find('.boss-result').text();
    expect(result).toBe('Right. The answer is “Beta”. The boss takes a hit.');
    expect(fullSegments(wrapper)).toBe(3);
    expect(wrapper.findAll('.boss-explanation')).toHaveLength(0);
  });

  it('costs a heart and shows the explanation on a wrong answer', async () => {
    const wrapper = mountFight();

    await answer(wrapper, 0);
    await answer(wrapper, 1);

    const result = wrapper.find('.boss-result').text();
    const explanation = wrapper.find('.boss-explanation').text();
    const hearts = wrapper.find('.boss-hearts').attributes('aria-label');

    expect(result).toBe('Wrong. The answer is “Beta”. You lose a heart.');
    expect(explanation).toBe('Because 1.');
    expect(hearts).toBe('2 of 3 hearts');
    expect(fullSegments(wrapper)).toBe(4);
  });

  it('declares the boss defeated only after a clean sweep', async () => {
    const wrapper = mountFight();

    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 1);

    const lines = wrapper.findAll('.boss-won p');
    const lineTexts = lines.map(line => line.text());
    expect(lineTexts).toEqual([
      'Boss defeated.',
      'Score: 4 of 4, with 3 hearts left.',
    ]);
    expect(wrapper.findAll('.boss-won .boss-retry')).toHaveLength(0);
  });

  it('says the reader survived, with the hits the boss has left, after a miss', async () => {
    const wrapper = mountFight();

    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 0);
    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 1);

    const lines = wrapper.findAll('.boss-won p');
    const lineTexts = lines.map(line => line.text());
    expect(lineTexts).toEqual([
      'You survived.',
      'Score: 3 of 4, with 2 hearts left. The boss has 1 hit left.',
    ]);
    const retry = wrapper.find('.boss-won .boss-retry').text();
    expect(retry).toBe('Try again');
  });

  // QUIZ-672.
  it('reports finished at the end of the fight, and unfinished on retry', async () => {
    const wrapper = mountFightWith([question(1)]);

    await answerAndGoOn(wrapper, 0);
    await wrapper.find('.boss-retry').trigger('click');

    expect(wrapper.emitted('finished')).toEqual([[false], [true], [false]]);
  });

  // QUIZ-701.
  it('moves the focus to the next control after each action', async () => {
    const questions = [question(1), question(2)];
    const wrapper = mount(BossFight, { props: { questions }, attachTo: document.body });

    await answer(wrapper, 0);
    await flushPromises();
    expect(focused()).toBe('boss-next');
    await wrapper.find('.boss-next').trigger('click');
    await flushPromises();
    expect(focused()).toBe('boss-option');
    await answerAndGoOn(wrapper, 1);
    await flushPromises();
    expect(focused()).toBe('boss-won');
    await wrapper.find('.boss-retry').trigger('click');
    await flushPromises();

    expect(focused()).toBe('boss-option');
    wrapper.unmount();
  });

  it('ends the fight at zero hearts, and starts it again on retry', async () => {
    const wrapper = mountFight();

    await answerAndGoOn(wrapper, 0);
    await answerAndGoOn(wrapper, 0);
    await answer(wrapper, 0);
    const lost = wrapper.find('.boss-lost p.font-semibold').text();
    expect(lost).toBe('Out of hearts.');
    expect(wrapper.findAll('.boss-next')).toHaveLength(0);

    await wrapper.find('.boss-retry').trigger('click');

    const progress = wrapper.find('.boss-progress').text();
    const hearts = wrapper.find('.boss-hearts').attributes('aria-label');
    expect(progress).toBe('Round 1 of 4');
    expect(hearts).toBe('3 of 3 hearts');
  });
});
