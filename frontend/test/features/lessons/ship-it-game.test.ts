import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import ShipItGame from '../../../src/features/lessons/ShipItGame.vue';
import type { ShipIt } from '../../../src/features/lessons/lesson-types';
import { focused } from '../../support/focus';
import { textAt } from '../../support/lesson-wrapper';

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
  const named = options.find(option => {
    const optionText = option.text();
    return optionText === text;
  })!;
  return named;
};

const pick = async (wrapper: ReturnType<typeof mount>, text: string) => {
  const option = optionNamed(wrapper, text);
  await option.trigger('click');
};

describe('ShipItGame', () => {
  it('lists the options in alphabetical order', () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });

    const options = wrapper.findAll('.ship-it-option');
    const optionTexts = options.map(option => {
      const optionText = option.text();
      return optionText;
    });

    expect(optionTexts).toEqual(['Run a few wordings.', 'Ship it now.']);
  });

  it('rules out a wrong pick with its refutation and leaves the rest open', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });

    await pick(wrapper, 'Ship it now.');

    const feedbacks = wrapper.findAll('.ship-it-feedback');
    const options = wrapper.findAll('.ship-it-option');
    const feedbackTexts = feedbacks.map(feedback => {
      const feedbackText = feedback.text();
      return feedbackText;
    });
    const disabled = options.map(option => {
      const disabledAttribute = option.attributes('disabled');
      return disabledAttribute;
    });

    expect(feedbackTexts).toEqual(['The worst wording cannot be predicted.']);
    const results = wrapper.findAll('.ship-it-result');
    expect(disabled).toEqual([undefined, '']);
    expect(results).toHaveLength(0);
  });

  // QUIZ-672.
  it('reports finished only when it ships', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });

    await pick(wrapper, 'Ship it now.');
    await pick(wrapper, 'Run a few wordings.');

    const finished = wrapper.emitted('finished');
    expect(finished).toEqual([[false], [true]]);
  });

  // QUIZ-701.
  it('moves the focus to the feedback of each pick', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT }, attachTo: document.body });

    await pick(wrapper, 'Ship it now.');
    await flushPromises();
    const focusAfterWrongPick = focused();
    expect(focusAfterWrongPick).toBe('ship-it-feedback');
    await pick(wrapper, 'Run a few wordings.');
    await flushPromises();

    expect(globalThis.document.activeElement?.textContent).toBe('The spread shows the gap.');
    wrapper.unmount();
  });

  // QUIZ-704.
  it('announces a wrong pick and the ship from one live region', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });
    const region = wrapper.find('[role="status"]');
    const announcementBefore = region.text();
    expect(announcementBefore).toBe('');

    await pick(wrapper, 'Ship it now.');
    const announcementAfterWrongPick = region.text();
    expect(announcementAfterWrongPick).toBe('Wrong call: Ship it now.');
    await pick(wrapper, 'Run a few wordings.');

    const announcementAfterShip = region.text();
    const regions = wrapper.findAll('[role="status"]');
    expect(announcementAfterShip).toBe('Shipped, after 1 wrong call.');
    expect(regions).toHaveLength(1);
  });

  it('ships on the option with no claim and says that no study tested it', async () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT } });
    await pick(wrapper, 'Ship it now.');

    await pick(wrapper, 'Run a few wordings.');

    const parts = wrapper.findAll('.ship-it-result p');
    const partTexts = parts.map(part => {
      const partText = part.text();
      return partText;
    });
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

    const scenario = textAt(wrapper, '.ship-it-scenario');
    const hold = textAt(wrapper, '.ship-it-hold');
    const options = wrapper.findAll('.ship-it-option');

    expect(scenario).toBe('The prompt changed.');
    expect(hold).toBe('Hold your answer. The lesson comes back to this question at the end.');
    expect(options).toHaveLength(0);
  });

  it('recalls the scenario above the options on the payoff page', () => {
    const wrapper = mount(ShipItGame, { props: { shipIt: SHIP_IT, part: 'payoff' } });

    const lines = wrapper.findAll('.ship-it-recall, .ship-it-scenario');
    const lineTexts = lines.map(line => {
      const lineText = line.text();
      return lineText;
    });

    expect(lineTexts)
      .toEqual(['Back to the question from the start', 'The prompt changed.']);
    const options = wrapper.findAll('.ship-it-option');
    const holds = wrapper.findAll('.ship-it-hold');
    expect(options).toHaveLength(2);
    expect(holds).toHaveLength(0);
  });
});
