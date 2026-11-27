import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import LessonGame from '../../../src/features/lessons/LessonGame.vue';
import type { Game } from '../../../src/features/lessons/lesson-types';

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

describe('LessonGame', () => {
  it('hides the values until the reader picks', () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    expect(wrapper.find('.game-round').text()).toBe('Round 1 of 2');
    expect(wrapper.findAll('.game-value')).toHaveLength(0);
  });

  it('scores a correct pick and shows both values and the gap', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    await options(wrapper)[1]!.trigger('click');

    expect(wrapper.findAll('.game-value').map(v => v.text())).toEqual(['(61%)', '(78%)']);
    expect(wrapper.find('.game-result').text()).toBe('Right. The answer is “Is it positive?”. Gap: 17 points.');
    expect(wrapper.find('.game-score').text()).toBe('Score: 1 of 2');
  });

  it('keeps the first pick when the reader clicks again', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    await options(wrapper)[0]!.trigger('click');
    await options(wrapper)[1]!.trigger('click');

    expect(wrapper.find('.game-result').text()).toBe('Wrong. The answer is “Is it positive?”. Gap: 17 points.');
    expect(wrapper.find('.game-score').text()).toBe('Score: 0 of 2');
  });

  it('names the picked and the correct option in words, with no pressed state', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    await options(wrapper)[0]!.trigger('click');

    expect(wrapper.findAll('.game-answer-label').map(label => label.text())).toEqual(['Your answer', 'Correct answer']);
    expect(options(wrapper).map(option => option.attributes('aria-pressed'))).toEqual([undefined, undefined]);
  });

  it('shows the finding and the final score after the last round', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });

    await options(wrapper)[1]!.trigger('click');
    await wrapper.find('.game-next').trigger('click');
    await options(wrapper)[0]!.trigger('click');
    expect(wrapper.find('.game-next').text()).toBe('See the result');
    await wrapper.find('.game-next').trigger('click');

    expect(wrapper.find('.game-final').text()).toBe('Score: 2 of 2.');
    expect(wrapper.find('.game-finding').text()).toBe('The worst paraphrase cannot be predicted.');
  });

  // QUIZ-704.
  it('announces each result from one live region', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME } });
    const region = wrapper.find('[role="status"]');
    expect(region.text()).toBe('');

    await options(wrapper)[1]!.trigger('click');

    expect(region.text()).toBe('Right. The answer is “Is it positive?”. Gap: 17 points.');
    expect(wrapper.findAll('[role="status"]')).toHaveLength(1);
  });

  // QUIZ-672.
  it('reports finished only after the finding shows', async () => {
    const wrapper = mount(LessonGame, { props: { game: { ...GAME, rounds: [GAME.rounds[0]!] } } });

    await options(wrapper)[1]!.trigger('click');
    await wrapper.find('.game-next').trigger('click');

    expect(wrapper.emitted('finished')).toEqual([[false], [true]]);
  });

  // QUIZ-701.
  it('moves the focus to the next control, then to the final score', async () => {
    const wrapper = mount(LessonGame, { props: { game: GAME }, attachTo: document.body });
    const focused = () => document.activeElement?.className.split(' ', 1)[0];

    await options(wrapper)[1]!.trigger('click');
    await flushPromises();
    expect(focused()).toBe('game-next');
    await wrapper.find('.game-next').trigger('click');
    await flushPromises();
    expect(focused()).toBe('game-option');
    await options(wrapper)[0]!.trigger('click');
    await wrapper.find('.game-next').trigger('click');
    await flushPromises();

    expect(focused()).toBe('game-final');
    wrapper.unmount();
  });

  it('labels illustrative values, and only those', () => {
    const illustrative = mount(LessonGame, { props: { game: GAME } });
    const sourced = mount(LessonGame, { props: { game: { ...GAME, illustrative: false } } });

    expect(illustrative.find('.game-illustrative').text()).toBe('Illustrative values, not study data.');
    expect(sourced.findAll('.game-illustrative')).toHaveLength(0);
  });
});
