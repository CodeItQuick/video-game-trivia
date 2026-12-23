import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { bankOfBranch, intervalOf, isPattern, judged, strongest } from '../../scripts/guessing/report.mjs';
import { roleTracks } from '../../src/role-track.js';

const settings = {
    confidence: 0.95,
    minimumChoices: 30,
    actions: [{ name: 'Monitor', upTo: 0.3 }, { name: 'Investigate', upTo: 0.35 }, { name: 'Revise first', upTo: 0.45 }, { name: 'Critical', upTo: 1 }],
};
const count = (correct, choices) => ({ strategy: 'longest', questions: 10_000, choices, correct });
const result = (strategy, correct, choices) => judged({ ...count(correct, choices), strategy }, 12, settings);
const actionOf = (correct, choices, comparisons = 12) => judged(count(correct, choices), comparisons, settings).action;

describe('the interval of an accuracy', () => {
    it('is the Wilson interval for one strategy', () => {
        const { low, high } = intervalOf(count(40, 100), 1, settings);

        // The published values for 40 of 100 at 95% are 0.3094 and 0.4980.
        expect(low).toBeCloseTo(0.3094, 3);
        expect(high).toBeCloseTo(0.498, 3);
    });

    it('is wider for twelve strategies', () => {
        const { low, high } = intervalOf(count(40, 100), 12, settings);

        // The deviation is 2.865 in place of 1.960.
        expect(low).toBeCloseTo(0.272, 2);
        expect(high).toBeCloseTo(0.543, 2);
    });

    it('is each share from 0 to 1 when there is no choice', () => {
        expect(intervalOf(count(0, 0), 12, settings)).toEqual({ low: 0, high: 1 });
    });
});

describe('the action for an accuracy', () => {
    it.each([
        [3000, 'Monitor'],
        [3001, 'Investigate'],
        [3500, 'Investigate'],
        [3501, 'Revise first'],
        [4500, 'Revise first'],
        [4501, 'Critical'],
    ])('of %i in 10,000 is %s', (correct, action) => {
        expect(actionOf(correct, 10_000)).toBe(action);
    });

    it('is no action for a lucky strategy with few choices', () => {
        expect(actionOf(29, 29)).toBe('Too few choices');
        expect(actionOf(30, 30)).toBe('Critical');
    });

    it('is not proven when chance is inside the interval', () => {
        expect(actionOf(20, 50)).toBe('Not proven');
    });

    it('depends on the number of strategies that were tried', () => {
        expect(actionOf(35, 100, 1)).toBe('Investigate');
        expect(actionOf(35, 100, 12)).toBe('Not proven');
    });

    it('has the coverage and the difference from chance', () => {
        expect(judged(count(4000, 8000), 12, settings)).toMatchObject({ coverage: 0.8, accuracy: 0.5, difference: 0.25 });
    });
});

describe('the strongest result of a group', () => {
    it('is the most serious action, and not the highest accuracy', () => {
        const best = strongest([result('lucky', 5, 5), result('proven', 400, 1000), result('quiet', 250, 1000)], settings);

        expect(best.strategy).toBe('proven');
        expect(isPattern(best, settings)).toBe(true);
    });

    it('is the one with the most correct choices above chance when two have the same action', () => {
        const best = strongest([result('rare', 60, 100), result('frequent', 500, 1000)], settings);

        expect(best.strategy).toBe('frequent');
    });

    it('is no pattern when the best result is not proven', () => {
        expect(isPattern(result('one', 20, 50), settings)).toBe(false);
    });
});

it('finds the folder of each branch of each role', () => {
    const folders = roleTracks.flatMap(track => track.branches).map(branch => bankOfBranch(branch));
    const missing = folders.filter(folder => !existsSync(path.join(import.meta.dirname, '../../src', folder)));

    expect(folders).toHaveLength(34);
    expect(missing).toEqual([]);
});
