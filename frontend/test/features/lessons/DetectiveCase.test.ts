import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import DetectiveCase from '../../../src/features/lessons/DetectiveCase.vue';
import type { Detective } from '../../../src/features/lessons/lesson-types';

const DETECTIVE: Detective = {
  heading: 'Detective Case',
  case: 'The score fell.',
  clues: [
    { label: 'The model log', text: 'The model did not change.' },
    { label: 'The study', text: 'Wording moves scores.', claimId: 'prompting-108' },
  ],
  suspects: ['A new model', 'The new wording'],
  culprit: 1,
  solution: 'The wording.',
  illustrative: true,
};

describe('DetectiveCase', () => {
  // QUIZ-684. jsdom has no layout, so the test pins the class that stops the stretch.
  it('keeps each clue at its own height in the grid', () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });

    expect(wrapper.find('.detective-clues').classes()).toContain('items-start');
  });

  // QUIZ-704.
  it('announces the verdict from one live region', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });
    const region = wrapper.find('[role="status"]');
    expect(region.text()).toBe('');

    await wrapper.findAll('.detective-suspect')[1]!.trigger('click');

    expect(region.text()).toBe('Right. The culprit is “The new wording”. The wording.');
    expect(wrapper.findAll('[role="status"]')).toHaveLength(1);
  });

  // QUIZ-672.
  it('reports finished once the reader accuses a suspect', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });

    await wrapper.findAll('.detective-suspect')[0]!.trigger('click');

    expect(wrapper.emitted('finished')).toEqual([[false], [true]]);
  });

  it('hides each clue until the reader opens it', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });

    await wrapper.findAll('.detective-clue')[1]!.trigger('click');

    expect(wrapper.findAll('.detective-clue-text').map(clue => clue.text())).toEqual(['Wording moves scores.']);
  });

  it('closes the case for the culprit and counts the clues opened', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });
    await wrapper.findAll('.detective-clue')[0]!.trigger('click');
    await wrapper.findAll('.detective-clue')[0]!.trigger('click');

    await wrapper.findAll('.detective-suspect')[1]!.trigger('click');

    expect(wrapper.findAll('.detective-verdict p').map(part => part.text()))
      .toEqual(['Right. The culprit is “The new wording”.', 'The wording.', 'You opened 1 of 2 clues.']);
  });

  it('names a wrong suspect and keeps the first accusation', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });

    await wrapper.findAll('.detective-suspect')[0]!.trigger('click');
    await wrapper.findAll('.detective-suspect')[1]!.trigger('click');

    expect(wrapper.find('.detective-verdict p').text()).toBe('Wrong. The culprit is “The new wording”.');
    expect(wrapper.findAll('.detective-suspect').map(suspect => suspect.attributes('aria-pressed'))).toEqual(['true', 'false']);
  });
});
