import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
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
