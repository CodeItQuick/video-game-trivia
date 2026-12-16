import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import TagMasteryMap from '../../src/components/TagMasteryMap.vue';
import type { TagMastery } from '../../src/quizzes/statistics-types';
import { textAt } from '../support/lesson-wrapper';

// QUIZ-076. The map is read for what is missing from it, so each test names a
// tag by whether the player has met it.

const metCaching = (covered = 2): TagMastery =>
  ({ tag: 'caching', questions: 4, covered, correct: 1, untouched: false });

const gap = (tag: string): TagMastery =>
  ({ tag, questions: 4, covered: 0, correct: 0, untouched: true });

const mountMap = (mastery: TagMastery[]) => mount(TagMasteryMap, { props: { mastery } });

describe('TagMasteryMap', () => {
  it('renders a chip for every tag of the bank', () => {
    const mastery = [metCaching(), gap('sharding')];
    const wrapper = mountMap(mastery);

    const cachingChip = wrapper.find('#mastery-chip-caching');
    const shardingChip = wrapper.find('#mastery-chip-sharding');
    const cachingShown = cachingChip.exists();
    const shardingShown = shardingChip.exists();

    expect(cachingShown).toBe(true);
    expect(shardingShown).toBe(true);
  });

  it('reads an untouched tag as a gap rather than as a zero score', () => {
    const mastery = [gap('sharding')];
    const wrapper = mountMap(mastery);

    const shardingText = textAt(wrapper, '#mastery-chip-sharding');

    expect(shardingText).toContain('not asked yet');
    expect(shardingText).not.toContain('0/4');
  });

  it('shows how much of a covered tag the player has seen', () => {
    const mastery = [metCaching(3)];
    const wrapper = mountMap(mastery);

    const cachingText = textAt(wrapper, '#mastery-chip-caching');

    expect(cachingText).toContain('3/4 seen');
  });

  it('counts the gaps, so the map says what is left before it is read', () => {
    const mastery = [metCaching(), gap('sharding'), gap('queues')];
    const wrapper = mountMap(mastery);

    const gapCount = textAt(wrapper, '#mastery-gap-count');

    expect(gapCount).toContain('2 of 3');
  });

  it('shows a player with no history the whole map as unattempted', () => {
    const mastery = [gap('caching'), gap('sharding')];
    const wrapper = mountMap(mastery);

    const gapCount = textAt(wrapper, '#mastery-gap-count');

    expect(gapCount).toContain('2 of 2');
  });

  it('renders nothing at all for a quiz with no tagged bank', () => {
    const wrapper = mountMap([]);
    const map = wrapper.find('#tag-mastery-map');
    const mapShown = map.exists();

    expect(mapShown).toBe(false);
  });
});
