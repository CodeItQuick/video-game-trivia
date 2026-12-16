import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import TruthCheckView from '../../../src/features/lessons/TruthCheckView.vue';
import type { TruthCheck } from '../../../src/features/lessons/lesson-types';

const CHECKS: TruthCheck[] = [
  { statement: 'Two wordings can differ by 40 points.', verdict: 'True' },
  { statement: 'A larger model is stable.', verdict: 'Partly' },
];
const mountCheck = () => mount(TruthCheckView, { props: { checks: CHECKS } });
const choose = (wrapper: ReturnType<typeof mount>, item: number, verdict: string) => {
  const items = wrapper.findAll('.truth-item');
  const choices = items[item]!.findAll('.truth-choice');
  const picked = choices.find(choice => {
    const choiceText = choice.text();
    return choiceText === verdict;
  })!;
  const clicked = picked.trigger('click');
  return clicked;
};

describe('TruthCheckView', () => {
  // QUIZ-672.
  it('reports finished only when every statement is judged', async () => {
    const wrapper = mountCheck();

    await choose(wrapper, 0, 'True');
    await choose(wrapper, 1, 'True');

    const finishedEvents = wrapper.emitted('finished');
    expect(finishedEvents).toEqual([[false], [false], [true]]);
  });

  // QUIZ-701.
  it('moves the focus to the result that replaces the verdict buttons', async () => {
    const wrapper = mount(TruthCheckView, { props: { checks: CHECKS }, attachTo: document.body });

    await choose(wrapper, 1, 'True');
    await flushPromises();

    const items = wrapper.findAll('.truth-item');
    const result = items[1]!.find('.truth-result');
    expect(document.activeElement).toBe(result.element);
    wrapper.unmount();
  });

  // QUIZ-704.
  it('announces each verdict from one live region', async () => {
    const wrapper = mountCheck();
    const region = wrapper.find('[role="status"]');
    const regionText = region.text();
    expect(regionText).toBe('');

    await choose(wrapper, 0, 'True');
    const firstAnnouncement = region.text();
    expect(firstAnnouncement).toBe('Statement 1: Right. The statement is true.');
    await choose(wrapper, 1, 'False');

    const secondAnnouncement = region.text();
    expect(secondAnnouncement).toBe('Statement 2: Wrong. You said false. The statement is partly true.');
    const liveRegions = wrapper.findAll('[role="status"]');
    expect(liveRegions).toHaveLength(1);
  });

  it('shows every statement at once, with no result and no stamp', () => {
    const wrapper = mountCheck();

    const statements = wrapper.findAll('.truth-statement');
    const statementTexts = statements.map(statement => {
      const statementText = statement.text();
      return statementText;
    });

    expect(statementTexts).toEqual([
      '“Two wordings can differ by 40 points.”',
      '“A larger model is stable.”',
    ]);
    const results = wrapper.findAll('.truth-result');
    expect(results).toHaveLength(0);
    const stamps = wrapper.findAll('.truth-stamp');
    expect(stamps).toHaveLength(0);
    const tallies = wrapper.findAll('.truth-tally');
    expect(tallies).toHaveLength(0);
  });

  it('stamps a right pick, shows its result, and fills its dot', async () => {
    const wrapper = mountCheck();

    await choose(wrapper, 0, 'True');

    const item = wrapper.findAll('.truth-item')[0]!;
    const stampElement = item.find('.truth-stamp');
    const stamp = stampElement.text();
    const resultElement = item.find('.truth-result');
    const result = resultElement.text();
    const dot = wrapper.findAll('.truth-dot')[0]!;
    const tallyElement = wrapper.find('.truth-tally');
    const tally = tallyElement.text();
    expect(stamp).toBe('True');
    expect(result).toBe('Right. The statement is true.');
    const choicesLeft = item.findAll('.truth-choice');
    expect(choicesLeft).toHaveLength(0);
    const dotClasses = dot.classes();
    expect(dotClasses).toContain('bg-correct');
    expect(tally).toBe('Score: 1 of 2');
  });

  it('stamps the real verdict on a wrong pick, and says what the reader picked', async () => {
    const wrapper = mountCheck();

    await choose(wrapper, 1, 'True');

    const item = wrapper.findAll('.truth-item')[1]!;
    const stamp = item.find('.truth-stamp');
    const resultElement = item.find('.truth-result');
    const result = resultElement.text();
    const dot = wrapper.findAll('.truth-dot')[1]!;
    const tallyElement = wrapper.find('.truth-tally');
    const tally = tallyElement.text();
    const stampText = stamp.text();
    expect(stampText).toBe('Partly');
    const stampClasses = stamp.classes();
    expect(stampClasses).toContain('text-amber');
    expect(result).toBe('Wrong. You said true. The statement is partly true.');
    const dotClasses = dot.classes();
    expect(dotClasses).toContain('bg-incorrect');
    expect(tally).toBe('Score: 0 of 2');
  });
});
