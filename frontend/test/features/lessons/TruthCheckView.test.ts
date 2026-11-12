import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import TruthCheckView from '../../../src/features/lessons/TruthCheckView.vue';
import type { TruthCheck } from '../../../src/features/lessons/lesson-types';

const CHECKS: TruthCheck[] = [
  { statement: 'Two wordings can differ by 40 points.', verdict: 'True' },
  { statement: 'A larger model is stable.', verdict: 'Partly' },
];
const PARAGRAPHS = ['The gap can reach 45 points.', 'Pockets of variability remain.'];

const mountCheck = () => mount(TruthCheckView, { props: { checks: CHECKS, paragraphs: PARAGRAPHS } });
const choose = (wrapper: ReturnType<typeof mount>, item: number, verdict: string) =>
  wrapper.findAll('.truth-item')[item]!.findAll('.truth-choice').find(choice => choice.text() === verdict)!.trigger('click');

describe('TruthCheckView', () => {
  // QUIZ-672.
  it('reports finished only when every statement is judged', async () => {
    const wrapper = mountCheck();

    await choose(wrapper, 0, 'True');
    await choose(wrapper, 1, 'True');

    expect(wrapper.emitted('finished')).toEqual([[false], [false], [true]]);
  });

  // QUIZ-701.
  it('moves the focus to the paragraph that replaces the verdict buttons', async () => {
    const wrapper = mount(TruthCheckView, { props: { checks: CHECKS, paragraphs: PARAGRAPHS }, attachTo: document.body });

    await choose(wrapper, 1, 'True');
    await flushPromises();

    expect(document.activeElement).toBe(wrapper.findAll('.truth-item')[1]!.find('.truth-paragraph').element);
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

  it('shows every statement at once, with no paragraph and no stamp', () => {
    const wrapper = mountCheck();

    expect(wrapper.findAll('.truth-statement').map(statement => statement.text())).toEqual([
      '“Two wordings can differ by 40 points.”',
      '“A larger model is stable.”',
    ]);
    expect(wrapper.findAll('.truth-paragraph')).toHaveLength(0);
    expect(wrapper.findAll('.truth-stamp')).toHaveLength(0);
    expect(wrapper.findAll('.truth-tally')).toHaveLength(0);
  });

  it('stamps a right pick, opens its paragraph, and fills its dot', async () => {
    const wrapper = mountCheck();

    await choose(wrapper, 0, 'True');

    const item = wrapper.findAll('.truth-item')[0]!;
    expect(item.find('.truth-stamp').text()).toBe('True');
    expect(item.find('.truth-result').text()).toBe('Right. The statement is true.');
    expect(item.find('.truth-paragraph').text()).toBe('The gap can reach 45 points.');
    expect(item.findAll('.truth-choice')).toHaveLength(0);
    expect(wrapper.findAll('.truth-dot')[0]!.classes()).toContain('bg-correct');
    expect(wrapper.find('.truth-tally').text()).toBe('Score: 1 of 2');
  });

  it('stamps the real verdict on a wrong pick, and says what the reader picked', async () => {
    const wrapper = mountCheck();

    await choose(wrapper, 1, 'True');

    const item = wrapper.findAll('.truth-item')[1]!;
    expect(item.find('.truth-stamp').text()).toBe('Partly');
    expect(item.find('.truth-stamp').classes()).toContain('text-amber');
    expect(item.find('.truth-result').text()).toBe('Wrong. You said true. The statement is partly true.');
    expect(wrapper.findAll('.truth-dot')[1]!.classes()).toContain('bg-incorrect');
    expect(wrapper.find('.truth-tally').text()).toBe('Score: 0 of 2');
  });
});
