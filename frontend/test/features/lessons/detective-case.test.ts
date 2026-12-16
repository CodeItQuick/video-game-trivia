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

    const clueGrid = wrapper.find('.detective-clues');
    const clueClasses = clueGrid.classes();

    expect(clueClasses).toContain('items-start');
  });

  // QUIZ-704.
  it('announces the verdict from one live region', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });
    const region = wrapper.find('[role="status"]');
    const textBefore = region.text();
    expect(textBefore).toBe('');

    const secondSuspect = wrapper.findAll('.detective-suspect')[1]!;
    await secondSuspect.trigger('click');

    const textAfter = region.text();
    const liveRegions = wrapper.findAll('[role="status"]');
    expect(textAfter).toBe('Right. The culprit is “The new wording”. The wording.');
    expect(liveRegions).toHaveLength(1);
  });

  // QUIZ-672.
  it('reports finished once the reader accuses a suspect', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });

    const firstSuspect = wrapper.findAll('.detective-suspect')[0]!;
    await firstSuspect.trigger('click');

    const finished = wrapper.emitted('finished');
    expect(finished).toEqual([[false], [true]]);
  });

  it('hides each clue until the reader opens it', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });

    const secondClue = wrapper.findAll('.detective-clue')[1]!;
    await secondClue.trigger('click');

    const clues = wrapper.findAll('.detective-clue-text');
    const clueTexts = clues.map(clue => {
      const clueText = clue.text();
      return clueText;
    });
    expect(clueTexts).toEqual(['Wording moves scores.']);
  });

  it('closes the case for the culprit and counts the clues opened', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });
    const firstClue = wrapper.findAll('.detective-clue')[0]!;
    await firstClue.trigger('click');
    const firstClueAgain = wrapper.findAll('.detective-clue')[0]!;
    await firstClueAgain.trigger('click');

    const secondSuspect = wrapper.findAll('.detective-suspect')[1]!;
    await secondSuspect.trigger('click');

    const parts = wrapper.findAll('.detective-verdict p');
    const partTexts = parts.map(part => {
      const partText = part.text();
      return partText;
    });
    expect(partTexts)
      .toEqual(['Right. The culprit is “The new wording”.', 'The wording.', 'You opened 1 of 2 clues.']);
  });

  it('names a wrong suspect and keeps the first accusation', async () => {
    const wrapper = mount(DetectiveCase, { props: { detective: DETECTIVE } });

    const firstSuspect = wrapper.findAll('.detective-suspect')[0]!;
    await firstSuspect.trigger('click');
    const secondSuspect = wrapper.findAll('.detective-suspect')[1]!;
    await secondSuspect.trigger('click');

    const verdictLine = wrapper.find('.detective-verdict p');
    const verdict = verdictLine.text();
    const labels = wrapper.findAll('.detective-answer-label');
    const labelTexts = labels.map(label => {
      const labelText = label.text();
      return labelText;
    });

    expect(verdict).toBe('Wrong. The culprit is “The new wording”.');
    expect(labelTexts).toEqual(['Your answer', 'Correct answer']);
  });
});
