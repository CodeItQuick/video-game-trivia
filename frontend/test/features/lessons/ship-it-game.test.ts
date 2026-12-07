import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import ShipItGame from '../../../src/features/lessons/ShipItGame.vue';
import type { ShipIt } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';

const SHIP_IT: ShipIt = {
  heading: 'Ship It',
  scenario: 'The prompt changed.',
  options: [
    { text: 'Ship it now.', claimId: 'prompting-108', feedback: 'The worst wording cannot be predicted.' },
    { text: 'Run a few wordings.', feedback: 'The spread shows the gap.' },
  ],
};

const optionNamed = (wrapper: ReturnType<typeof mount>, text: string) => {
  const options = wrapper.findAll('.ship-it-option');
  return options.find(option => option.text() === text)!;
};

describe('ShipItGame', () => {
  it('lists the options in alphabetical order', () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });

    const options = wrapper.findAll('.ship-it-option');
    const optionTexts = options.map(option => option.text());

    expect(optionTexts).toEqual(['Run a few wordings.', 'Ship it now.']);
  });

  it('rules out a wrong pick with its refutation and leaves the rest open', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });

    await optionNamed(wrapper, 'Ship it now.').trigger('click');

    const feedbacks = wrapper.findAll('.ship-it-feedback');
    const options = wrapper.findAll('.ship-it-option');
    const feedbackTexts = feedbacks.map(feedback => feedback.text());
    const disabled = options.map(option => option.attributes('disabled'));

    expect(feedbackTexts).toEqual(['The worst wording cannot be predicted.']);
    expect(disabled).toEqual([undefined, '']);
    expect(wrapper.findAll('.ship-it-result')).toHaveLength(0);
  });

  // QUIZ-672.
  it('reports finished only when it ships', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });

    await optionNamed(wrapper, 'Ship it now.').trigger('click');
    await optionNamed(wrapper, 'Run a few wordings.').trigger('click');

    expect(wrapper.emitted('finished')).toEqual([[false], [true]]);
  });

  // QUIZ-701.
  it('moves the focus to the feedback of each pick', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT }, attachTo: document.body });

    await optionNamed(wrapper, 'Ship it now.').trigger('click');
    await flushPromises();
    expect(focused()).toBe('ship-it-feedback');
    await optionNamed(wrapper, 'Run a few wordings.').trigger('click');
    await flushPromises();

    expect(globalThis.document.activeElement?.textContent).toBe('The spread shows the gap.');
    wrapper.unmount();
  });

  // QUIZ-704.
  it('announces a wrong pick and the ship from one live region', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });
    const region = wrapper.find('[role="status"]');
    expect(region.text()).toBe('');

    await optionNamed(wrapper, 'Ship it now.').trigger('click');
    expect(region.text()).toBe('Wrong call: Ship it now.');
    await optionNamed(wrapper, 'Run a few wordings.').trigger('click');

    expect(region.text()).toBe('Shipped, after 1 wrong call.');
    expect(wrapper.findAll('[role="status"]')).toHaveLength(1);
  });

  it('ships on the option with no claim and says that no study tested it', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });
    await optionNamed(wrapper, 'Ship it now.').trigger('click');

    await optionNamed(wrapper, 'Run a few wordings.').trigger('click');

    const parts = wrapper.findAll('.ship-it-result p');
    const partTexts = parts.map(part => part.text());
    expect(partTexts).toEqual([
      'Shipped, after 1 wrong call.',
      'Our conclusion from the findings above. No study tested it directly.',
    ]);
  });
});

// QUIZ-727. The scenario opens the lesson, and the payoff page recalls it above the options.
describe('ShipItGame in two parts', () => {
  it('poses the scenario alone, with no options', () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT, part: 'scenario' } });

    const scenario = wrapper.find('.ship-it-scenario').text();
    const hold = wrapper.find('.ship-it-hold').text();

    expect(scenario).toBe('The prompt changed.');
    expect(hold).toBe('Hold your answer. The lesson comes back to this question at the end.');
    expect(wrapper.findAll('.ship-it-option')).toHaveLength(0);
  });

  it('recalls the scenario above the options on the payoff page', () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT, part: 'payoff' } });

    const lines = wrapper.findAll('.ship-it-recall, .ship-it-scenario');
    const lineTexts = lines.map(line => line.text());

    expect(lineTexts)
      .toEqual(['Back to the question from the start', 'The prompt changed.']);
    expect(wrapper.findAll('.ship-it-option')).toHaveLength(2);
    expect(wrapper.findAll('.ship-it-hold')).toHaveLength(0);
  });
});
