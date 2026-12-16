import { describe, it, expect, vi } from 'vitest';
import { nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import type { DOMWrapper } from '@vue/test-utils';
import GraphicView from '../../../src/features/lessons/graphics/GraphicView.vue';
import ToggleGraphic from '../../../src/features/lessons/graphics/ToggleGraphic.vue';
import TableGraphic from '../../../src/features/lessons/graphics/TableGraphic.vue';
import FlowGraphic from '../../../src/features/lessons/graphics/FlowGraphic.vue';
import { mermaidSource } from '../../../src/features/lessons/graphics/mermaid-source';
import BarsGraphic from '../../../src/features/lessons/graphics/BarsGraphic.vue';
import { barChartConfig, wrapLabel } from '../../../src/features/lessons/graphics/bar-chart-config';
import type { LessonClaim } from '../../../src/features/lessons/lesson-types';
import { firstRowBadgeOnly as jsonBadges } from '../../fixtures/lesson-graphics.json';

// JSON widens each grade to string. The fixture holds a known grade.
const firstRowBadgeOnly = jsonBadges as ({ label: string; grade: LessonClaim['grade'] } | null)[];

const mermaidRender = vi.hoisted(() => vi.fn());
const mermaidInitialize = vi.hoisted(() => vi.fn());
vi.mock('mermaid', () => ({ default: { initialize: mermaidInitialize, render: mermaidRender } }));

vi.mock('vue-chartjs', () => {
  const Bar = {
    setup() {
      throw new Error('canvas failed');
    },
  };
  return { Bar };
});

const BARS = {
  kind: 'bars' as const,
  claimId: 'c1',
  unit: '%',
  bars: [{ label: 'Without', value: 13.62 }, { label: 'With', value: 43.13 }],
};
const COLORS = { bar: '#7a9', text: '#555' };

const names = (count: number, prefix: string) =>
  Array.from({ length: count }, (_, index) => ({ name: `${prefix}${index}` }));

const MANY_ITEMS = names(80, 'many_');
const FEW_ITEMS = [...names(4, 'few_'), { name: 'grep_repo' }];

const TOGGLE = {
  kind: 'toggle' as const,
  prompt: 'Find where the session timeout is set.',
  states: [
    { label: '80 tools visible', caption: 'The 7 marked tools all search code.', items: MANY_ITEMS },
    { label: '5 tools visible', caption: 'One search tool remains.', items: FEW_ITEMS },
  ],
};

const itemCount = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('.toggle-item').length;

const badgeTextsOf = (row: DOMWrapper<Element>) => {
  const parts = row.findAll('.table-badge span');
  const badgeTexts = parts.map(part => {
    const partText = part.text();
    return partText;
  });
  return badgeTexts;
};

const waitForDrawnSvg = (wrapper: ReturnType<typeof mount>) => vi.waitFor(() => {
  const drawn = wrapper.find('#drawn');
  const svgDrawn = drawn.exists();
  expect(svgDrawn).toBe(true);
});

describe('ToggleGraphic', () => {
  it('opens the first state, then the second on a click', async () => {
    const wrapper = mount(ToggleGraphic, { props: { graphic: TOGGLE } });
    const countBefore = itemCount(wrapper);
    const textBefore = wrapper.text();
    expect(countBefore).toBe(80);
    expect(textBefore).toContain('The 7 marked tools all search code.');

    const second = wrapper.findAll('button')[1]!;
    await second.trigger('click');

    const countAfter = itemCount(wrapper);
    const textAfter = wrapper.text();
    expect(countAfter).toBe(5);
    expect(textAfter).toContain('One search tool remains.');
  });

  it('keeps the open state on a second click of the open control', async () => {
    const wrapper = mount(ToggleGraphic, { props: { graphic: TOGGLE } });
    const second = wrapper.findAll('button')[1]!;

    await second.trigger('click');
    await second.trigger('click');

    const count = itemCount(wrapper);
    expect(count).toBe(5);
  });

  it('marks warn and good items with text', () => {
    const marked = {
      kind: 'toggle' as const,
      prompt: 'p',
      states: [{ label: 'a', caption: 'c', items: [{ name: 'x', mark: 'warn' as const }, { name: 'y', mark: 'good' as const }] }],
    };
    const wrapper = mount(ToggleGraphic, { props: { graphic: marked } });
    const items = wrapper.findAll('.toggle-item');
    const itemTexts = items.map(item => {
      const itemText = item.text();
      return itemText;
    });
    expect(itemTexts).toEqual(['! x', '+ y']);
  });
});

describe('TableGraphic', () => {
  it('shows each header and cell in a scrolling wrapper', () => {
    const wrapper = mount(TableGraphic, { props: { graphic: { kind: 'table', columns: ['Tool', 'Job'], rows: [['grep', 'search'], ['cat', 'read']] } } });
    const headers = wrapper.findAll('th[scope="col"]');
    const cells = wrapper.findAll('td');
    const headerTexts = headers.map(cell => {
      const cellText = cell.text();
      return cellText;
    });
    const cellTexts = cells.map(cell => {
      const cellText = cell.text();
      return cellText;
    });
    expect(headerTexts).toEqual(['Tool', 'Job']);
    const classes = wrapper.classes();
    expect(cellTexts).toEqual(['grep', 'search', 'cat', 'read']);
    expect(classes).toContain('overflow-x-auto');
  });

  // QUIZ-729.
  it('puts the badge of each row under its first cell, and none on a row with no badge', () => {
    const graphic = { kind: 'table' as const, columns: ['Tool', 'Job'], rows: [['grep', 'search'], ['cat', 'read']] };
    const wrapper = mount(TableGraphic, { props: { graphic, rowBadges: firstRowBadgeOnly } });

    const rows = wrapper.findAll('tr');
    const badgesByRow = rows.map(row => badgeTextsOf(row));
    expect(badgesByRow).toEqual([[], ['strong', 'Search tools'], []]);
  });
});

describe('barChartConfig', () => {
  it('maps the bars to one dataset', () => {
    const { data } = barChartConfig(BARS, COLORS);
    expect(data.labels).toEqual([['Without'], ['With']]);
    expect(data.datasets[0]!.data).toEqual([13.62, 43.13]);
  });

  it('starts the value axis at zero and sizes to the container', () => {
    const { options } = barChartConfig(BARS, COLORS);
    expect(options.scales.x.min).toBe(0);
    expect(options.responsive).toBe(true);
    expect(options.indexAxis).toBe('y');
  });

  it('draws the bars at their final length on the first frame', () => {
    const { options } = barChartConfig(BARS, COLORS);
    expect(options.animation).toBe(false);
  });

  it('wraps a long label into lines of at most 15 characters', () => {
    const lines = wrapLabel('Inherited SWE-Bench Pro tests');
    expect(lines).toEqual(['Inherited', 'SWE-Bench Pro', 'tests']);
  });

  it('draws every bar label, so a wrapped label does not hide the next one', () => {
    const { options } = barChartConfig(BARS, COLORS);
    expect(options.scales.y.ticks.autoSkip).toBe(false);
  });

  it('titles the value axis with the unit', () => {
    const { options } = barChartConfig(BARS, COLORS);
    expect(options.scales.x.title).toEqual({ display: true, text: '%', color: '#555' });
  });
});

describe('BarsGraphic', () => {
  it('shows the alt text, the values and the note when the chart fails', async () => {
    const wrapper = mount(BarsGraphic, { props: { graphic: { ...BARS, note: 'Measured on 40 runs.' }, alt: 'Bars alt text' } });
    await nextTick();
    const text = wrapper.text();
    expect(text).toContain('Bars alt text');
    expect(text).toContain('13.62');
    expect(text).toContain('Measured on 40 runs.');
  });
});

const FLOW = {
  kind: 'flow' as const,
  nodes: [{ id: 'task', label: 'Task' }, { id: 'filter', label: 'The "filter"' }],
  edges: [{ from: 'task', to: 'filter' }],
  highlight: 'filter',
};

describe('mermaidSource', () => {
  it('maps ids to short names, escapes quotes and styles the highlight', () => {
    const source = mermaidSource(FLOW);
    expect(source).toBe(
      'flowchart TB\n  n0["Task"]\n  n1["The #quot;filter#quot;"]\n  n0 --> n1\n  style n1 stroke-width:3px',
    );
  });

  it('writes an edge label', () => {
    const source = mermaidSource({ ...FLOW, edges: [{ from: 'task', to: 'filter', label: 'Yes' }] });
    expect(source).toContain('  n0 -->|"Yes"| n1');
  });

  it('throws for an edge to an unknown node', () => {
    const toMissing = { ...FLOW, edges: [{ from: 'task', to: 'missing' }] };
    const sourceOfMissing = () => mermaidSource(toMissing);
    expect(sourceOfMissing).toThrow('missing');
  });
});

describe('FlowGraphic', () => {
  it('shows the alt text and each label when Mermaid fails', async () => {
    const renderFailure = new Error('render failed');
    mermaidRender.mockRejectedValue(renderFailure);
    const wrapper = mount(FlowGraphic, { props: { graphic: FLOW, alt: 'Flow alt text' } });
    await vi.waitFor(() => {
      const text = wrapper.text();
      expect(text).toContain('Flow alt text');
    });
    const items = wrapper.findAll('li');
    const itemTexts = items.map(item => {
      const itemText = item.text();
      return itemText;
    });
    expect(itemTexts).toEqual(['Task', 'The "filter"']);
  });

  it('puts the SVG in a scrolling container with the alt label', async () => {
    mermaidRender.mockResolvedValue({ svg: '<svg id="drawn"></svg>' });
    const wrapper = mount(FlowGraphic, { props: { graphic: FLOW, alt: 'Flow alt text' } });
    await waitForDrawnSvg(wrapper);
    const classes = wrapper.classes();
    const ariaLabel = wrapper.attributes('aria-label');
    expect(classes).toContain('overflow-x-auto');
    expect(ariaLabel).toBe('Flow alt text');
  });

  // A top-down flow scales to its column: two nodes side by side keep 15.2 px text at 375 px.
  // Without the base theme Mermaid ignores primaryColor and draws white text on a white node.
  it('scales the SVG to its column and uses the theme colors', async () => {
    mermaidRender.mockResolvedValue({ svg: '<svg id="drawn"></svg>' });
    const wrapper = mount(FlowGraphic, { props: { graphic: FLOW, alt: 'Flow alt text' } });
    await waitForDrawnSvg(wrapper);
    const themeAndFlowchart = expect.objectContaining({ theme: 'base', flowchart: { useMaxWidth: true, nodeSpacing: 24 } });
    expect(mermaidInitialize).toHaveBeenLastCalledWith(themeAndFlowchart);
  });

  // Mermaid colors edge label text like node text, which is white, so the label needs its own color.
  it('draws edge labels in dark text on the page color', async () => {
    mermaidRender.mockResolvedValue({ svg: '<svg id="drawn"></svg>' });
    const wrapper = mount(FlowGraphic, { props: { graphic: FLOW, alt: 'Flow alt text' } });
    await waitForDrawnSvg(wrapper);
    const config = mermaidInitialize.mock.lastCall?.[0];
    expect(config.themeCSS).toContain('.edgeLabel');
    const themeVariableNames = Object.keys(config.themeVariables);
    expect(themeVariableNames).toContain('edgeLabelBackground');
  });
});

describe('GraphicView', () => {
  it('draws a flow graphic with FlowGraphic', () => {
    mermaidRender.mockResolvedValue({ svg: '<svg></svg>' });
    const wrapper = mount(GraphicView, { props: { graphic: FLOW, alt: 'Flow alt text' } });
    const flow = wrapper.findComponent(FlowGraphic);
    const drawn = flow.exists();
    expect(drawn).toBe(true);
  });
});
