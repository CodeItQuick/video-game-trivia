import { describe, it, expect } from 'vitest';
import { masteryMap } from '../src/mastery-map.js';
import type { BankQuestion } from '../src/mastery-map.js';
import type { TagPerformance } from '../src/statistics.js';

// A bank question reduced to the two fields the map reads.
const question = (tags: string[], isCovered = false): BankQuestion => ({ tags, covered: isCovered });

const scored = (tag: string, correct: number, total: number): TagPerformance =>
    ({ tag, correct, total, percentage: (correct / total) * 100 });

describe('masteryMap', () => {
    it('counts every question of the bank under each of its tags', () => {
        const bank = [question(['seams', 'legacy']), question(['seams'])];
        const map = masteryMap(bank, []);

        expect(map).toEqual([
            { tag: 'legacy', questions: 1, covered: 0, correct: 0, untouched: true },
            { tag: 'seams', questions: 2, covered: 0, correct: 0, untouched: true }
        ]);
    });

    it('reads a tag the player has never met as untouched rather than as a zero score', () => {
        const bank = [question(['caching'])];
        const map = masteryMap(bank, []);

        expect(map[0]!.untouched).toBe(true);
        expect(map[0]!.covered).toBe(0);
    });

    it('counts a tag as covered once the player has been asked one of its questions', () => {
        const bank = [question(['caching'], true), question(['caching'])];
        const map = masteryMap(bank, []);

        expect(map[0]).toEqual({
            tag: 'caching', questions: 2, covered: 1, correct: 0, untouched: false
        });
    });

    it('takes the correct count from the tag statistics of this sitting', () => {
        const bank = [question(['caching'], true)];
        const tagStatistics = [scored('caching', 1, 1)];
        const map = masteryMap(bank, tagStatistics);

        expect(map[0]!.correct).toBe(1);
    });

    it('sorts the gaps first, so the least covered tag is the one a player reads', () => {
        const bank = [
            question(['covered'], true),
            question(['half'], true), question(['half']),
            question(['gap'])
        ];

        const map = masteryMap(bank, []);
        const tagsInReadingOrder = map.map(tag => tag.tag);

        expect(tagsInReadingOrder).toEqual(['gap', 'half', 'covered']);
    });

    it('answers an empty map for a bank with no tags at all', () => {
        const bank = [question([])];
        const map = masteryMap(bank, []);

        expect(map).toEqual([]);
    });
});
