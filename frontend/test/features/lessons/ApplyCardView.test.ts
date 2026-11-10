import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import ApplyCardView from '../../../src/features/lessons/ApplyCardView.vue';
import type { ApplyCard } from '../../../src/features/lessons/lesson-types';

const CARD: ApplyCard = {
  scenario: 'You fine-tune for robustness. What happens to the gap?',
  choices: ['A large gap remains', 'The gap mostly closes'],
  answer: 0,
  headline: 'Expect robustness training to leave a large gap',
};
const TEXT = 'Expect a model fine-tuned for prompt robustness to keep a large gap.';

const mountCard = () => mount(ApplyCardView, { props: { card: CARD, text: TEXT } });

describe('ApplyCardView', () => {
  it('shows the scenario and hides the headline and the step text until a pick', () => {
    const wrapper = mountCard();

    expect(wrapper.find('.card-scenario').text()).toBe('You fine-tune for robustness. What happens to the gap?');
    expect(wrapper.findAll('.card-headline')).toHaveLength(0);
    expect(wrapper.findAll('.card-text')).toHaveLength(0);
  });

  it('shows the headline and the step text behind Why after a correct pick', async () => {
    const wrapper = mountCard();

    await wrapper.findAll('.card-choice')[0]!.trigger('click');

    expect(wrapper.find('.card-headline').text()).toBe('Correct. Expect robustness training to leave a large gap');
    expect(wrapper.find('details summary').text()).toBe('Why');
    expect(wrapper.find('.card-text').text()).toBe('Expect a model fine-tuned for prompt robustness to keep a large gap.');
  });

  it('keeps the first pick, and marks a wrong one', async () => {
    const wrapper = mountCard();

    await wrapper.findAll('.card-choice')[1]!.trigger('click');
    await wrapper.findAll('.card-choice')[0]!.trigger('click');

    expect(wrapper.find('.card-headline').text()).toBe('Not quite. Expect robustness training to leave a large gap');
    expect(wrapper.findAll('.card-choice').map(choice => choice.attributes('aria-pressed'))).toEqual(['false', 'true']);
  });

  it('emits whether the first pick is right, once', async () => {
    const wrapper = mountCard();

    await wrapper.findAll('.card-choice')[1]!.trigger('click');
    await wrapper.findAll('.card-choice')[0]!.trigger('click');

    expect(wrapper.emitted('pick')).toEqual([[false]]);
  });
});
