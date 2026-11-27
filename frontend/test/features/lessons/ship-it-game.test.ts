import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import ShipItGame from '../../../src/features/lessons/ShipItGame.vue';
import type { ShipIt } from '../../../src/features/lessons/lesson-types';

const SHIP_IT: ShipIt = {
  heading: 'Ship It',
  scenario: 'The prompt changed.',
  options: [
    { text: 'Ship it now.', claimId: 'prompting-108', feedback: 'The worst wording cannot be predicted.' },
    { text: 'Run a few wordings.', feedback: 'The spread shows the gap.' },
  ],
};

const optionNamed = (wrapper: ReturnType<typeof mount>, text: string) =>
  wrapper.findAll('.ship-it-option').find(option => option.text() === text)!;

describe('ShipItGame', () => {
  it('lists the options in alphabetical order', () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });

    expect(wrapper.findAll('.ship-it-option').map(option => option.text())).toEqual(['Run a few wordings.', 'Ship it now.']);
  });

  it('rules out a wrong pick with its refutation and leaves the rest open', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });

    await optionNamed(wrapper, 'Ship it now.').trigger('click');

    expect(wrapper.findAll('.ship-it-feedback').map(feedback => feedback.text())).toEqual(['The worst wording cannot be predicted.']);
    expect(wrapper.findAll('.ship-it-option').map(option => option.attributes('disabled'))).toEqual([undefined, '']);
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
    const focused = () => document.activeElement?.className.split(' ', 1)[0];

    await optionNamed(wrapper, 'Ship it now.').trigger('click');
    await flushPromises();
    expect(focused()).toBe('ship-it-feedback');
    await optionNamed(wrapper, 'Run a few wordings.').trigger('click');
    await flushPromises();

    expect(document.activeElement?.textContent).toBe('The spread shows the gap.');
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

    expect(wrapper.findAll('.ship-it-result p').map(part => part.text())).toEqual([
      'Shipped, after 1 wrong call.',
      'Our conclusion from the findings above. No study tested it directly.',
    ]);
  });
});

// QUIZ-727. The scenario opens the lesson, and the payoff page recalls it above the options.
describe('ShipItGame in two parts', () => {
  it('poses the scenario alone, with no options', () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT, part: 'scenario' } });

    expect(wrapper.find('.ship-it-scenario').text()).toBe('The prompt changed.');
    expect(wrapper.find('.ship-it-hold').text()).toBe('Hold your answer. The lesson comes back to this question at the end.');
    expect(wrapper.findAll('.ship-it-option')).toHaveLength(0);
  });

  it('recalls the scenario above the options on the payoff page', () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT, part: 'payoff' } });

    expect(wrapper.findAll('.ship-it-recall, .ship-it-scenario').map(line => line.text()))
      .toEqual(['Back to the question from the start', 'The prompt changed.']);
    expect(wrapper.findAll('.ship-it-option')).toHaveLength(2);
    expect(wrapper.findAll('.ship-it-hold')).toHaveLength(0);
  });
});
