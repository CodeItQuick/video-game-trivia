import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import TagMasteryMap from '../../src/components/TagMasteryMap.vue';
import type { TagMastery } from '../../src/quizzes/statistics-types';

// QUIZ-076. The map is read for what is missing from it, so each test names a
// tag by whether the player has met it.

const metCaching = (covered = 2): TagMastery =>
  ({ tag: 'caching', questions: 4, covered, correct: 1, untouched: false });

const gap = (tag: string): TagMastery =>
  ({ tag, questions: 4, covered: 0, correct: 0, untouched: true });

const mountMap = (mastery: TagMastery[]) => mount(TagMasteryMap, { props: { mastery } });

describe('TagMasteryMap', () => {
  it('renders a chip for every tag of the bank', () => {
    const wrapper = mountMap([metCaching(), gap('sharding')]);

    const cachingChip = wrapper.find('#mastery-chip-caching');
    const shardingChip = wrapper.find('#mastery-chip-sharding');

    expect(cachingChip.exists()).toBe(true);
    expect(shardingChip.exists()).toBe(true);
  });

  it('reads an untouched tag as a gap rather than as a zero score', () => {
    const wrapper = mountMap([gap('sharding')]);

    const shardingText = wrapper.find('#mastery-chip-sharding').text();

    expect(shardingText).toContain('not asked yet');
    expect(shardingText).not.toContain('0/4');
  });

  it('shows how much of a covered tag the player has seen', () => {
    const wrapper = mountMap([metCaching(3)]);

    const cachingText = wrapper.find('#mastery-chip-caching').text();

    expect(cachingText).toContain('3/4 seen');
  });

  it('counts the gaps, so the map says what is left before it is read', () => {
    const wrapper = mountMap([metCaching(), gap('sharding'), gap('queues')]);

    const gapCount = wrapper.find('#mastery-gap-count').text();

    expect(gapCount).toContain('2 of 3');
  });

  it('shows a player with no history the whole map as unattempted', () => {
    const wrapper = mountMap([gap('caching'), gap('sharding')]);

    const gapCount = wrapper.find('#mastery-gap-count').text();

    expect(gapCount).toContain('2 of 2');
  });

  it('renders nothing at all for a quiz with no tagged bank', () => {
    const map = mountMap([]).find('#tag-mastery-map');

    expect(map.exists()).toBe(false);
  });
});
