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
  const picked = cards.find(card => {
    const cardText = card.text();
    return cardText === label;
  })!;
  await picked.trigger('click');
  const binTarget = wrapper.findAll('.lineup-bin-target')[bin]!;
  await binTarget.trigger('click');
};

describe('LineupGraphic', () => {
  it('starts with every card in the tray and every bin empty', () => {
    const wrapper = mountLineup();

    const cards = wrapper.findAll('.lineup-card');
    const cardTexts = cards.map(card => {
      const cardText = card.text();
      return cardText;
    });
    const placedCards = wrapper.findAll('.lineup-placed');
    expect(cardTexts).toEqual(['Larger models', 'Clinical models']);
    expect(placedCards).toHaveLength(0);
  });

  it('does nothing when a bin is tapped before a card', async () => {
    const wrapper = mountLineup();

    const firstBinTarget = wrapper.findAll('.lineup-bin-target')[0]!;
    await firstBinTarget.trigger('click');

    const cards = wrapper.findAll('.lineup-card');
    expect(cards).toHaveLength(2);
  });

  it('moves a card into the right bin and shows its result', async () => {
    const wrapper = mountLineup();

    await sort(wrapper, 'Larger models', 0);

    const firstBin = wrapper.findAll('.lineup-bin')[0]!;
    const placed = firstBin.find('.lineup-placed');
    const resultLine = placed.find('.lineup-result');
    const result = resultLine.text();
    const cards = wrapper.findAll('.lineup-card');
    const cardTexts = cards.map(card => {
      const cardText = card.text();
      return cardText;
    });
    const placedClasses = placed.classes();
    const belongsLines = placed.findAll('.lineup-belongs');
    expect(result).toBe('More stable, 2024.');
    expect(placedClasses).toContain('border-correct');
    expect(belongsLines).toHaveLength(0);
    expect(cardTexts).toEqual(['Clinical models']);
  });

  it('marks a card in the wrong bin and names the right one', async () => {
    const wrapper = mountLineup();

    await sort(wrapper, 'Clinical models', 0);

    const firstBin = wrapper.findAll('.lineup-bin')[0]!;
    const placed = firstBin.find('.lineup-placed');
    const placedClasses = placed.classes();
    expect(placedClasses).toContain('border-incorrect');
    const belongsLine = placed.find('.lineup-belongs');
    const belongs = belongsLine.text();
    expect(belongs).toBe('Belongs in: More brittle');
  });

  it('shows the tally once every card is placed', async () => {
    const wrapper = mountLineup();

    await sort(wrapper, 'Larger models', 0);
    await sort(wrapper, 'Clinical models', 0);

    const tallyLine = wrapper.find('.lineup-tally');
    const tally = tallyLine.text();
    const trays = wrapper.findAll('.lineup-tray');
    expect(tally).toBe('Score: 1 of 2.');
    expect(trays).toHaveLength(0);
  });

  // QUIZ-686.
  it('puts every bin button in one row, one column for each bin', () => {
    const wrapper = mountLineup();

    const bins = wrapper.find('.lineup-bins');

    const binsClasses = bins.classes();
    const binsStyle = bins.attributes('style');
    const binTargets = wrapper.findAll('.lineup-bins .lineup-bin-target');

    expect(binsClasses).toContain('grid-cols-(--bin-columns)');
    expect(binsStyle).toBe('--bin-columns: repeat(2, minmax(0, 1fr));');
    expect(binTargets).toHaveLength(2);
  });

  // QUIZ-704.
  it('announces each placed card, then the tally, from one live region', async () => {
    const wrapper = mountLineup();
    const region = wrapper.find('[role="status"]');
    const textBefore = region.text();
    expect(textBefore).toBe('');

    await sort(wrapper, 'Clinical models', 0);
    const textAfterFirst = region.text();
    expect(textAfterFirst).toBe('Clinical models: wrong, it belongs in More brittle.');
    await sort(wrapper, 'Larger models', 0);

    const textAfterLast = region.text();
    const liveRegions = wrapper.findAll('[role="status"]');
    expect(textAfterLast).toBe('Larger models: right. Score: 1 of 2.');
    expect(liveRegions).toHaveLength(1);
  });

  // QUIZ-672. GraphicView passes the report on to the page.
  it('reports finished through GraphicView once every card is placed', async () => {
    const wrapper = mount(GraphicView, { props: { graphic: LINEUP, alt: 'alt' } });

    await sort(wrapper, 'Larger models', 0);
    await sort(wrapper, 'Clinical models', 1);

    const finished = wrapper.emitted('finished');
    expect(finished).toEqual([[false], [false], [true]]);
  });

  it('draws through GraphicView', () => {
    const wrapper = mount(GraphicView, { props: { graphic: LINEUP, alt: 'alt' } });

    const lineup = wrapper.findComponent(LineupGraphic);

    const drawn = lineup.exists();

    expect(drawn).toBe(true);
  });
});
