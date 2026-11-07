import { describe, it, expect, vi } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import GraphicView from '../../../src/features/lessons/graphics/GraphicView.vue';
import ToggleGraphic from '../../../src/features/lessons/graphics/ToggleGraphic.vue';
import TableGraphic from '../../../src/features/lessons/graphics/TableGraphic.vue';
import BarsGraphic from '../../../src/features/lessons/graphics/BarsGraphic.vue';
import { barChartConfig } from '../../../src/features/lessons/graphics/bar-chart-config';

vi.mock('vue-chartjs', () => ({
  Bar: {
    setup() {
      throw new Error('canvas failed');
    },
  },
}));

const BARS = {
  kind: 'bars' as const,
  claimId: 'c1',
  unit: '%',
  bars: [{ label: 'Without', value: 13.62 }, { label: 'With', value: 43.13 }],
};
const COLORS = { bar: '#7a9', text: '#555' };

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

describe('barChartConfig', () => {
  it('maps the bars to one dataset', () => {
    const { data } = barChartConfig(BARS, COLORS);
    expect(data.labels).toEqual(['Without', 'With']);
    expect(data.datasets[0].data).toEqual([13.62, 43.13]);
  });

  it('starts the value axis at zero and sizes to the container', () => {
    const { options } = barChartConfig(BARS, COLORS);
    expect(options.scales.x.min).toBe(0);
    expect(options.responsive).toBe(true);
    expect(options.indexAxis).toBe('y');
  });
});

describe('BarsGraphic', () => {
  it('shows the alt text, the values and the note when the chart fails', async () => {
    const wrapper = mount(BarsGraphic, { props: { graphic: { ...BARS, note: 'Measured on 40 runs.' }, alt: 'Bars alt text' } });
    await nextTick();
    expect(wrapper.text()).toContain('Bars alt text');
    expect(wrapper.text()).toContain('13.62');
    expect(wrapper.text()).toContain('Measured on 40 runs.');
  });
});

describe('GraphicView', () => {
  it('keeps the alt text for a kind that is not drawn yet', () => {
    const wrapper = mount(GraphicView, {
      props: { graphic: { kind: 'flow', nodes: [], edges: [] }, alt: 'Flow alt text' },
    });
    expect(wrapper.text()).toBe('Flow alt text');
  });
});
