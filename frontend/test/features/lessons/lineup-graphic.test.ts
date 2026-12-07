import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import LineupGraphic from '../../../src/features/lessons/graphics/LineupGraphic.vue';
import GraphicView from '../../../src/features/lessons/graphics/GraphicView.vue';

const LINEUP = {
  kind: 'lineup' as const,
  prompt: 'Sort each finding.',
  bins: ['Steadier', 'More brittle'],
  cards: [
    { label: 'Larger models', bin: 0, result: 'More stable, 2024.' },
    { label: 'Clinical models', bin: 1, result: 'More brittle, 2024.' },
  ],
};

const mountLineup = () => mount(LineupGraphic, { props: { graphic: LINEUP } });
const sort = async (wrapper: ReturnType<typeof mount>, label: string, bin: number) => {
  const cards = wrapper.findAll('.lineup-card');
  const picked = cards.find(card => card.text() === label)!;
  await picked.trigger('click');
  await wrapper.findAll('.lineup-bin-target')[bin]!.trigger('click');
};

describe('LineupGraphic', () => {
  it('starts with every card in the tray and every bin empty', () => {
    const wrapper = mountLineup();

    const cards = wrapper.findAll('.lineup-card');
    const cardTexts = cards.map(card => card.text());
    expect(cardTexts).toEqual(['Larger models', 'Clinical models']);
    expect(wrapper.findAll('.lineup-placed')).toHaveLength(0);
  });

  it('does nothing when a bin is tapped before a card', async () => {
    const wrapper = mountLineup();

    await wrapper.findAll('.lineup-bin-target')[0]!.trigger('click');

    expect(wrapper.findAll('.lineup-card')).toHaveLength(2);
  });

  it('moves a card into the right bin and shows its result', async () => {
    const wrapper = mountLineup();

    await sort(wrapper, 'Larger models', 0);

    const placed = wrapper.findAll('.lineup-bin')[0]!.find('.lineup-placed');
    const result = placed.find('.lineup-result').text();
    const cards = wrapper.findAll('.lineup-card');
    const cardTexts = cards.map(card => card.text());
    expect(result).toBe('More stable, 2024.');
    expect(placed.classes()).toContain('border-correct');
    expect(placed.findAll('.lineup-belongs')).toHaveLength(0);
    expect(cardTexts).toEqual(['Clinical models']);
  });

  it('marks a card in the wrong bin and names the right one', async () => {
    const wrapper = mountLineup();

    await sort(wrapper, 'Clinical models', 0);

    const placed = wrapper.findAll('.lineup-bin')[0]!.find('.lineup-placed');
    expect(placed.classes()).toContain('border-incorrect');
    const belongs = placed.find('.lineup-belongs').text();
    expect(belongs).toBe('Belongs in: More brittle');
  });

  it('shows the tally once every card is placed', async () => {
    const wrapper = mountLineup();

    await sort(wrapper, 'Larger models', 0);
    await sort(wrapper, 'Clinical models', 0);

    const tally = wrapper.find('.lineup-tally').text();
    expect(tally).toBe('Score: 1 of 2.');
    expect(wrapper.findAll('.lineup-tray')).toHaveLength(0);
  });

  // QUIZ-686.
  it('puts every bin button in one row, one column for each bin', () => {
    const wrapper = mountLineup();

    const bins = wrapper.find('.lineup-bins');

    expect(bins.classes()).toContain('grid-cols-(--bin-columns)');
    expect(bins.attributes('style')).toBe('--bin-columns: repeat(2, minmax(0, 1fr));');
    expect(wrapper.findAll('.lineup-bins .lineup-bin-target')).toHaveLength(2);
  });

  // QUIZ-704.
  it('announces each placed card, then the tally, from one live region', async () => {
    const wrapper = mountLineup();
    const region = wrapper.find('[role="status"]');
    expect(region.text()).toBe('');

    await sort(wrapper, 'Clinical models', 0);
    expect(region.text()).toBe('Clinical models: wrong, it belongs in More brittle.');
    await sort(wrapper, 'Larger models', 0);

    expect(region.text()).toBe('Larger models: right. Score: 1 of 2.');
    expect(wrapper.findAll('[role="status"]')).toHaveLength(1);
  });

  // QUIZ-672. GraphicView passes the report on to the page.
  it('reports finished through GraphicView once every card is placed', async () => {
    const wrapper = mount(GraphicView, { props: { graphic: LINEUP, alt: 'alt' } });

    await sort(wrapper, 'Larger models', 0);
    await sort(wrapper, 'Clinical models', 1);

    expect(wrapper.emitted('finished')).toEqual([[false], [false], [true]]);
  });

  it('draws through GraphicView', () => {
    const wrapper = mount(GraphicView, { props: { graphic: LINEUP, alt: 'alt' } });

    const lineup = wrapper.findComponent(LineupGraphic);

    expect(lineup.exists()).toBe(true);
  });
});
