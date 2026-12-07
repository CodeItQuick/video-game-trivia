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
  const choices = wrapper.findAll('.truth-item')[item]!.findAll('.truth-choice');
  const picked = choices.find(choice => choice.text() === verdict)!;
  return picked.trigger('click');
};

describe('TruthCheckView', () => {
  // QUIZ-672.
  it('reports finished only when every statement is judged', async () => {
    const wrapper = mountCheck();

    await choose(wrapper, 0, 'True');
    await choose(wrapper, 1, 'True');

    expect(wrapper.emitted('finished')).toEqual([[false], [false], [true]]);
  });

  // QUIZ-701.
  it('moves the focus to the result that replaces the verdict buttons', async () => {
    const wrapper = mount(TruthCheckView, { props: { checks: CHECKS }, attachTo: document.body });

    await choose(wrapper, 1, 'True');
    await flushPromises();

    const result = wrapper.findAll('.truth-item')[1]!.find('.truth-result');
    expect(document.activeElement).toBe(result.element);
    wrapper.unmount();
  });

  // QUIZ-704.
  it('announces each verdict from one live region', async () => {
    const wrapper = mountCheck();
    const region = wrapper.find('[role="status"]');
    expect(region.text()).toBe('');

    await choose(wrapper, 0, 'True');
    expect(region.text()).toBe('Statement 1: Right. The statement is true.');
    await choose(wrapper, 1, 'False');

    expect(region.text()).toBe('Statement 2: Wrong. You said false. The statement is partly true.');
    expect(wrapper.findAll('[role="status"]')).toHaveLength(1);
  });

  it('shows every statement at once, with no result and no stamp', () => {
    const wrapper = mountCheck();

    const statements = wrapper.findAll('.truth-statement');
    const statementTexts = statements.map(statement => statement.text());

    expect(statementTexts).toEqual([
      '“Two wordings can differ by 40 points.”',
      '“A larger model is stable.”',
    ]);
    expect(wrapper.findAll('.truth-result')).toHaveLength(0);
    expect(wrapper.findAll('.truth-stamp')).toHaveLength(0);
    expect(wrapper.findAll('.truth-tally')).toHaveLength(0);
  });

  it('stamps a right pick, shows its result, and fills its dot', async () => {
    const wrapper = mountCheck();

    await choose(wrapper, 0, 'True');

    const item = wrapper.findAll('.truth-item')[0]!;
    const stamp = item.find('.truth-stamp').text();
    const result = item.find('.truth-result').text();
    const dot = wrapper.findAll('.truth-dot')[0]!;
    const tally = wrapper.find('.truth-tally').text();
    expect(stamp).toBe('True');
    expect(result).toBe('Right. The statement is true.');
    expect(item.findAll('.truth-choice')).toHaveLength(0);
    expect(dot.classes()).toContain('bg-correct');
    expect(tally).toBe('Score: 1 of 2');
  });

  it('stamps the real verdict on a wrong pick, and says what the reader picked', async () => {
    const wrapper = mountCheck();

    await choose(wrapper, 1, 'True');

    const item = wrapper.findAll('.truth-item')[1]!;
    const stamp = item.find('.truth-stamp');
    const result = item.find('.truth-result').text();
    const dot = wrapper.findAll('.truth-dot')[1]!;
    const tally = wrapper.find('.truth-tally').text();
    expect(stamp.text()).toBe('Partly');
    expect(stamp.classes()).toContain('text-amber');
    expect(result).toBe('Wrong. You said true. The statement is partly true.');
    expect(dot.classes()).toContain('bg-incorrect');
    expect(tally).toBe('Score: 0 of 2');
  });
});
