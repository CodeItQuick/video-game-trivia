import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import ApplyDeck from '../../../src/features/lessons/ApplyDeck.vue';

const STEPS = [
  { text: 'Expect a large gap.', claimId: 'p-1', card: { scenario: 'First?', choices: ['Right', 'Wrong'] as [string, string], answer: 0 as const, headline: 'Large gap' } },
  { text: 'Expect a brittle model.', claimId: 'p-2', card: { scenario: 'Second?', choices: ['Wrong', 'Right'] as [string, string], answer: 1 as const, headline: 'Brittle' } },
];
const TAKEAWAYS = [{ text: 'Run your own wordings.' }];

const mountDeck = () => mount(ApplyDeck, { props: { steps: STEPS, takeaways: TAKEAWAYS } });
const choose = (wrapper: ReturnType<typeof mount>, choice: number) => wrapper.findAll('.card-choice')[choice]!.trigger('click');

describe('ApplyDeck', () => {
  it('shows the first card only, with no next control and no takeaway', () => {
    const wrapper = mountDeck();

    expect(wrapper.find('.deck-progress').text()).toBe('Card 1 of 2');
    expect(wrapper.findAll('.card-scenario').map(scenario => scenario.text())).toEqual(['First?']);
    expect(wrapper.findAll('.deck-next')).toHaveLength(0);
    expect(wrapper.findAll('.lesson-takeaway')).toHaveLength(0);
  });

  it('scores a pick and moves to the next card', async () => {
    const wrapper = mountDeck();

    await choose(wrapper, 0);
    await wrapper.find('.deck-next').trigger('click');

    expect(wrapper.find('.deck-score').text()).toBe('Score: 1');
    expect(wrapper.find('.deck-progress').text()).toBe('Card 2 of 2');
    expect(wrapper.find('.card-scenario').text()).toBe('Second?');
    expect(wrapper.findAll('.card-headline')).toHaveLength(0);
  });

  it('shows the score and the takeaway after the last card', async () => {
    const wrapper = mountDeck();

    await choose(wrapper, 0);
    await wrapper.find('.deck-next').trigger('click');
    await choose(wrapper, 0);
    expect(wrapper.find('.deck-next').text()).toBe('See the takeaway');
    await wrapper.find('.deck-next').trigger('click');

    expect(wrapper.find('.deck-final').text()).toBe('You scored 1 of 2.');
    expect(wrapper.findAll('.lesson-takeaway h3, .lesson-takeaway p:not(.deck-final)').map(part => part.text())).toEqual([
      'So what do you do?',
      'Run your own wordings.',
      'Our conclusion from the findings above. No study tested it directly.',
    ]);
  });
});
