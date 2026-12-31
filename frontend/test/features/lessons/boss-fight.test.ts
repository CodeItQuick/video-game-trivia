import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import type { DOMWrapper } from '@vue/test-utils';
import BossFight from '../../../src/features/lessons/BossFight.vue';
import type { BossQuestion } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';
import { textAt } from '../../support/lesson-wrapper';

const question = (n: number): BossQuestion => ({
  claimId: `p-${n}`,
  setup: `Setup ${n}.`,
  question: `Question ${n}?`,
  options: ['Alpha', 'Beta', 'Gamma', 'Delta'],
  answer: 1,
  explanation: `Because ${n}.`,
});
const QUESTIONS = [question(1), question(2), question(3), question(4)];
const ONE_QUESTION = [question(1)];

const mountFight = () => mount(BossFight, { props: { questions: QUESTIONS } });
const answer = async (wrapper: ReturnType<typeof mount>, option: number) => {
  const options = wrapper.findAll('.boss-option');
  const chosen = options[option]!;
  await chosen.trigger('click');
};
const clickOn = async (wrapper: ReturnType<typeof mount>, selector: string) => {
  const control = wrapper.get(selector);
  await control.trigger('click');
};
const answerAndGoOn = async (wrapper: ReturnType<typeof mount>, option: number) => {
  await answer(wrapper, option);
  await clickOn(wrapper, '.boss-next');
};
const isFullSegment = (segment: DOMWrapper<Element>) => {
  const classes = segment.classes();
  const isFull = classes.includes('bg-text-primary');
  return isFull;
};
const fullSegments = (wrapper: ReturnType<typeof mount>) => {
  const segments = wrapper.findAll('.boss-segment');
  const full = segments.filter(segment => isFullSegment(segment));
  return full.length;
};
const heartsLabel = (wrapper: ReturnType<typeof mount>) => {
  const hearts = wrapper.find('.boss-hearts');
  const label = hearts.attributes('aria-label');
  return label;
};
const mountOneQuestionFight = () => mount(BossFight, { props: { questions: ONE_QUESTION } });

describe('BossFight', () => {
  it('opens on the first question with three hearts and a full boss bar', () => {
    const wrapper = mountFight();
    const progress = textAt(wrapper, '.boss-progress');
    const hearts = heartsLabel(wrapper);
    const segments = fullSegments(wrapper);

    expect(progress).toBe('Round 1 of 4');
    expect(hearts).toBe('3 of 3 hearts');
    expect(segments).toBe(4);
  });

  // QUIZ-1336.
  it('puts the setup before the question', () => {
    const wrapper = mountFight();
    const texts = wrapper.findAll('.question-setup, .boss-question').map(element => element.text());
    expect(texts).toEqual(['Setup 1.', 'Question 1?']);
  });

  // QUIZ-704.
  it('announces each answer, and the end of the hearts, from one live region', async () => {
    const wrapper = mountOneQuestionFight();
    const region = wrapper.find('[role="status"]');
    const regionTextBefore = region.text();
    expect(regionTextBefore).toBe('');
    const oneHeart = mount(BossFight, { props: { questions: QUESTIONS } });
    await answerAndGoOn(oneHeart, 0);
    await answerAndGoOn(oneHeart, 0);

    await answer(wrapper, 1);
    await answer(oneHeart, 0);

    const regionTextAfter = region.text();
    expect(regionTextAfter).toBe('Right. The answer is “Beta”. The boss takes a hit.');
    const oneHeartRegion = textAt(oneHeart, '[role="status"]');
    expect(oneHeartRegion).toBe('Wrong. The answer is “Beta”. You lose a heart. Out of hearts.');
    const oneHeartRegions = oneHeart.findAll('[role="status"]');
    expect(oneHeartRegions).toHaveLength(1);
  });

  // QUIZ-703.
  it('names the hearts and the boss bar as images, so the glyphs are not read one by one', async () => {
    const wrapper = mountFight();

    await answer(wrapper, 1);

    const heartsElement = wrapper.find('.boss-hearts');
    const barElement = wrapper.find('.boss-bar');
    const heartsRole = heartsElement.attributes('role');
    const bar = barElement.attributes();

    expect(heartsRole).toBe('img');
    expect(bar).toMatchObject({ role: 'img', 'aria-label': 'Boss hit 1 of 4 times' });
  });

  it('knocks a segment off the boss bar on a right answer', async () => {
    const wrapper = mountFight();

    await answer(wrapper, 1);

    const result = textAt(wrapper, '.boss-result');
    const segments = fullSegments(wrapper);
    const explanations = wrapper.findAll('.boss-explanation');
    expect(result).toBe('Right. The answer is “Beta”. The boss takes a hit.');
    expect(segments).toBe(3);
    expect(explanations).toHaveLength(0);
  });

  it('costs a heart and shows the explanation on a wrong answer', async () => {
    const wrapper = mountFight();

    await answer(wrapper, 0);
    await answer(wrapper, 1);

    const result = textAt(wrapper, '.boss-result');
    const explanation = textAt(wrapper, '.boss-explanation');
    const hearts = heartsLabel(wrapper);
    const segments = fullSegments(wrapper);

    expect(result).toBe('Wrong. The answer is “Beta”. You lose a heart.');
    expect(explanation).toBe('Because 1.');
    expect(hearts).toBe('2 of 3 hearts');
    expect(segments).toBe(4);
  });

  it('declares the boss defeated only after a clean sweep', async () => {
    const wrapper = mountFight();

    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 1);

    const lines = wrapper.findAll('.boss-won p');
    const lineTexts = lines.map(line => {
      const lineText = line.text();
      return lineText;
    });
    const retryButtons = wrapper.findAll('.boss-won .boss-retry');
    expect(lineTexts).toEqual([
      'Boss defeated.',
      'Score: 4 of 4, with 3 hearts left.',
    ]);
    expect(retryButtons).toHaveLength(0);
  });

  // QUIZ-1410.
  it('names the belief to beat, and says that it is gone after a clean sweep', async () => {
    const wrapper = mount(BossFight, { props: { questions: ONE_QUESTION, belief: 'Low means smarter.' } });
    const beliefLine = textAt(wrapper, '.boss-belief');
    expect(beliefLine).toBe('The belief to beat: “Low means smarter.”');

    await answerAndGoOn(wrapper, 1);

    const victory = textAt(wrapper, '.boss-won p');
    expect(victory).toBe('“Low means smarter.” is gone.');
  });

  it('names no belief for a lesson without one', () => {
    const wrapper = mountFight();

    const beliefLines = wrapper.findAll('.boss-belief');
    expect(beliefLines).toHaveLength(0);
  });

  it('says the reader survived, with the hits the boss has left, after a miss', async () => {
    const wrapper = mountFight();

    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 0);
    await answerAndGoOn(wrapper, 1);
    await answerAndGoOn(wrapper, 1);

    const lines = wrapper.findAll('.boss-won p');
    const lineTexts = lines.map(line => {
      const lineText = line.text();
      return lineText;
    });
    expect(lineTexts).toEqual([
      'You survived.',
      'Score: 3 of 4, with 2 hearts left. The boss has 1 hit left.',
    ]);
    const retry = textAt(wrapper, '.boss-won .boss-retry');
    expect(retry).toBe('Try again');
  });

  // QUIZ-672.
  it('reports finished at the end of the fight, and unfinished on retry', async () => {
    const wrapper = mountOneQuestionFight();

    await answerAndGoOn(wrapper, 0);
    await clickOn(wrapper, '.boss-retry');

    const finished = wrapper.emitted('finished');
    expect(finished).toEqual([[false], [true], [false]]);
  });

  // QUIZ-701.
  it('moves the focus to the next control after each action', async () => {
    const questions = [question(1), question(2)];
    const wrapper = mount(BossFight, { props: { questions }, attachTo: document.body });

    await answer(wrapper, 0);
    await flushPromises();
    const focusAfterAnswer = focused();
    expect(focusAfterAnswer).toBe('boss-next');
    await clickOn(wrapper, '.boss-next');
    await flushPromises();
    const focusAfterNext = focused();
    expect(focusAfterNext).toBe('boss-option');
    await answerAndGoOn(wrapper, 1);
    await flushPromises();
    const focusAfterWin = focused();
    expect(focusAfterWin).toBe('boss-won');
    await clickOn(wrapper, '.boss-retry');
    await flushPromises();

    const focusAfterRetry = focused();
    expect(focusAfterRetry).toBe('boss-option');
    wrapper.unmount();
  });

  it('ends the fight at zero hearts, and starts it again on retry', async () => {
    const wrapper = mountFight();

    await answerAndGoOn(wrapper, 0);
    await answerAndGoOn(wrapper, 0);
    await answer(wrapper, 0);
    const lost = textAt(wrapper, '.boss-lost p.font-semibold');
    const nextButtons = wrapper.findAll('.boss-next');
    expect(lost).toBe('Out of hearts.');
    expect(nextButtons).toHaveLength(0);

    await clickOn(wrapper, '.boss-retry');

    const progress = textAt(wrapper, '.boss-progress');
    const hearts = heartsLabel(wrapper);
    expect(progress).toBe('Round 1 of 4');
    expect(hearts).toBe('3 of 3 hearts');
  });
});
