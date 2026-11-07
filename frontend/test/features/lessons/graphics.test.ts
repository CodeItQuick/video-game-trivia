import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import GraphicView from '../../../src/features/lessons/graphics/GraphicView.vue';
import ToggleGraphic from '../../../src/features/lessons/graphics/ToggleGraphic.vue';
import TableGraphic from '../../../src/features/lessons/graphics/TableGraphic.vue';

const names = (count: number, prefix: string) =>
  Array.from({ length: count }, (_, index) => ({ name: `${prefix}${index}` }));

const TOGGLE = {
  kind: 'toggle' as const,
  prompt: 'Find where the session timeout is set.',
  states: [
    { label: '80 tools visible', caption: 'The 7 marked tools all search code.', items: names(80, 'many_') },
    { label: '5 tools visible', caption: 'One search tool remains.', items: names(4, 'few_').concat({ name: 'grep_repo' }) },
  ],
};

const itemCount = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('.toggle-item').length;

describe('ToggleGraphic', () => {
  it('opens the first state, then the second on a click', async () => {
    const wrapper = mount(ToggleGraphic, { props: { graphic: TOGGLE } });
    expect(itemCount(wrapper)).toBe(80);
    expect(wrapper.text()).toContain('The 7 marked tools all search code.');

    await wrapper.findAll('button')[1].trigger('click');

    expect(itemCount(wrapper)).toBe(5);
    expect(wrapper.text()).toContain('One search tool remains.');
  });

  it('keeps the open state on a second click of the open control', async () => {
    const wrapper = mount(ToggleGraphic, { props: { graphic: TOGGLE } });
    const second = wrapper.findAll('button')[1];

    await second.trigger('click');
    await second.trigger('click');

    expect(itemCount(wrapper)).toBe(5);
  });

  it('marks warn and good items with text', () => {
    const marked = {
      kind: 'toggle' as const,
      prompt: 'p',
      states: [{ label: 'a', caption: 'c', items: [{ name: 'x', mark: 'warn' as const }, { name: 'y', mark: 'good' as const }] }],
    };
    const wrapper = mount(ToggleGraphic, { props: { graphic: marked } });
    expect(wrapper.findAll('.toggle-item').map(item => item.text())).toEqual(['! x', '+ y']);
  });
});

describe('TableGraphic', () => {
  it('shows each header and cell in a scrolling wrapper', () => {
    const wrapper = mount(TableGraphic, { props: { graphic: { kind: 'table', columns: ['Tool', 'Job'], rows: [['grep', 'search'], ['cat', 'read']] } } });
    expect(wrapper.findAll('th[scope="col"]').map(cell => cell.text())).toEqual(['Tool', 'Job']);
    expect(wrapper.findAll('td').map(cell => cell.text())).toEqual(['grep', 'search', 'cat', 'read']);
    expect(wrapper.classes()).toContain('overflow-x-auto');
  });
});

describe('GraphicView', () => {
  it('keeps the alt text for a kind that is not drawn yet', () => {
    const wrapper = mount(GraphicView, {
      props: { graphic: { kind: 'bars', claimId: 'c', unit: '%', bars: [] }, alt: 'Bars alt text' },
    });
    expect(wrapper.text()).toBe('Bars alt text');
  });
});
