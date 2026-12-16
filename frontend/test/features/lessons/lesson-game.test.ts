import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import LessonGame from '../../../src/features/lessons/LessonGame.vue';
import type { Game } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';
import { textAt, textsAt } from '../../support/lesson-wrapper';

const GAME: Game = {
  heading: 'Paraphrase Roulette',
  question: 'Which wording scored higher?',
  unit: '%',
  finding: 'The worst paraphrase cannot be predicted.',
  claimId: 'prompting-108',
  illustrative: true,
  rounds: [
    { task: 'Label reviews', options: [{ text: 'Classify it.', value: 61 }, { text: 'Is it positive?', value: 78 }] },
    { task: 'Summarize', options: [{ text: 'Summarize it.', value: 82 }, { text: 'Write a summary.', value: 54 }] },
  ],
};

const options = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('.game-option');

const pickGameOption = (wrapper: ReturnType<typeof mount>, index: number) => {
  const option = options(wrapper)[index]!;
  const clicked = option.trigger('click');
  return clicked;
};

const pressGameNext = (wrapper: ReturnType<typeof mount>) => {
  const next = wrapper.find('.game-next');
  const clicked = next.trigger('click');
  return clicked;
};

describe('LessonGame', () => {
  it('hides the values until the reader picks', () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    const round = textAt(wrapper, '.game-round');
    expect(round).toBe('Round 1 of 2');
    const values = wrapper.findAll('.game-value');
    expect(values).toHaveLength(0);
  });

  it('scores a correct pick and shows both values and the gap', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    await pickGameOption(wrapper, 1);

    const values = textsAt(wrapper, '.game-value');
    expect(values).toEqual(['(61%)', '(78%)']);
    const result = textAt(wrapper, '.game-result');
    expect(result).toBe('Right. The answer is “Is it positive?”. Gap: 17 points.');
    const score = textAt(wrapper, '.game-score');
    expect(score).toBe('Score: 1 of 2');
  });

  it('keeps the first pick when the reader clicks again', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    await pickGameOption(wrapper, 0);
    await pickGameOption(wrapper, 1);

    const result = textAt(wrapper, '.game-result');
    expect(result).toBe('Wrong. The answer is “Is it positive?”. Gap: 17 points.');
    const score = textAt(wrapper, '.game-score');
    expect(score).toBe('Score: 0 of 2');
  });

  it('names the picked and the correct option in words, with no pressed state', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    await pickGameOption(wrapper, 0);

    const answerLabels = textsAt(wrapper, '.game-answer-label');
    expect(answerLabels).toEqual(['Your answer', 'Correct answer']);
    const optionButtons = options(wrapper);
    const pressed = optionButtons.map(option => {
      const ariaPressed = option.attributes('aria-pressed');
      return ariaPressed;
    });
    expect(pressed).toEqual([undefined, undefined]);
  });

  it('shows the finding and the final score after the last round', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    await pickGameOption(wrapper, 1);
    await pressGameNext(wrapper);
    await pickGameOption(wrapper, 0);
    const nextLabel = textAt(wrapper, '.game-next');
    expect(nextLabel).toBe('See the result');
    await pressGameNext(wrapper);

    const final = textAt(wrapper, '.game-final');
    expect(final).toBe('Score: 2 of 2.');
    const finding = textAt(wrapper, '.game-finding');
    expect(finding).toBe('The worst paraphrase cannot be predicted.');
  });

  // QUIZ-704.
  it('announces each result from one live region', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });
    const region = wrapper.find('[role="status"]');
    const regionText = region.text();
    expect(regionText).toBe('');

    await pickGameOption(wrapper, 1);

    const announcement = region.text();
    expect(announcement).toBe('Right. The answer is “Is it positive?”. Gap: 17 points.');
    const liveRegions = wrapper.findAll('[role="status"]');
    expect(liveRegions).toHaveLength(1);
  });

  // QUIZ-672.
  it('reports finished only after the finding shows', async () => {
    const wrapper = mount(LessonGame, { props: { game: { ...GAME, rounds: [GAME.rounds[0]!] } } });

    await pickGameOption(wrapper, 1);
    await pressGameNext(wrapper);

    const finishedEvents = wrapper.emitted('finished');
    expect(finishedEvents).toEqual([[false], [true]]);
  });

  // QUIZ-701.
  it('moves the focus to the next control, then to the final score', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME }, attachTo: document.body });

    await pickGameOption(wrapper, 1);
    await flushPromises();
    const focusAfterPick = focused();
    expect(focusAfterPick).toBe('game-next');
    await pressGameNext(wrapper);
    await flushPromises();
    const focusAfterNext = focused();
    expect(focusAfterNext).toBe('game-option');
    await pickGameOption(wrapper, 0);
    await pressGameNext(wrapper);
    await flushPromises();

    const focusAfterLastRound = focused();
    expect(focusAfterLastRound).toBe('game-final');
    wrapper.unmount();
  });

  it('labels illustrative values, and only those', () => {
    const illustrative = mount(LessonGame, { props: { game: GAME } });
    const sourced = mount(LessonGame, { props: { game: { ...GAME, illustrative: false } } });

    const illustrativeLabel = textAt(illustrative, '.game-illustrative');
    expect(illustrativeLabel).toBe('Illustrative values, not study data.');
    const sourcedMatches = sourced.findAll('.game-illustrative');
    expect(sourcedMatches).toHaveLength(0);
  });
});
