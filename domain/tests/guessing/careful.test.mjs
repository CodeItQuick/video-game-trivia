import { describe, expect, it } from 'vitest';
import { answersKey, carefulStrategy, choicesOf, itemBatches, promptOf, replyProblems } from '../../scripts/guessing/careful.mjs';
import { play } from '../../scripts/guessing/harness.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const secret = { setup: 'SETUP TEXT', question: 'QUESTION TEXT?', explanation: 'EXPLANATION TEXT', tags: ['TAG TEXT'] };
const bankOf = count => placed('area-questions/rookie.ts', Array.from({ length: count }, (_, index) => ({
    ...secret, a: `red ${index}`, b: `blue ${index}`, c: `green ${index}`, e: `white ${index}`,
})));
const settings = { seed: 'seed', count: 5, size: 5 };
const items = [
    { item: 1, answers: [{ label: 'A', text: 'red' }, { label: 'B', text: 'blue' }, { label: 'C', text: 'green' }, { label: 'D', text: 'white' }] },
    { item: 2, answers: [{ label: 'A', text: 'one' }, { label: 'B', text: 'two' }, { label: 'C', text: 'three' }, { label: 'D', text: 'four' }] },
];

describe('the items for the agents', () => {
    it('hold a number and the four answers with neutral labels, and nothing else', () => {
        const [[{ answers, ...rest }]] = itemBatches(bankOf(1), settings);

        expect(rest).toEqual({ item: 1 });
        expect(answers.map(one => Object.keys(one))).toEqual([['label', 'text'], ['label', 'text'], ['label', 'text'], ['label', 'text']]);
        expect(answers.map(one => one.label)).toEqual(['A', 'B', 'C', 'D']);
        expect(answers.map(one => one.text).toSorted((one, two) => one.localeCompare(two))).toEqual(['blue 0', 'green 0', 'red 0', 'white 0']);
    });

    it('show no setup, question, explanation or tag in the prompt', () => {
        const [batch] = itemBatches(bankOf(5), settings);

        expect(promptOf(batch, 'reply.json')).toContain('green 4');
        expect(promptOf(batch, 'reply.json')).not.toMatch(/(?:SETUP|QUESTION|EXPLANATION|TAG) TEXT/);
    });

    it('put the key under each label', () => {
        const all = itemBatches(bankOf(80), { ...settings, count: 80 }).flat();
        const labels = all.map(({ answers }) => answers.find(one => one.text.startsWith('green')).label);

        expect(new Set(labels)).toEqual(new Set(['A', 'B', 'C', 'D']));
    });

    it('are the same sample for the same seed, and another one for another seed', () => {
        const once = itemBatches(bankOf(80), settings);

        expect(itemBatches(bankOf(80), settings)).toEqual(once);
        expect(itemBatches(bankOf(80), { ...settings, seed: 'other' })).not.toEqual(once);
    });

    it('come in batches of the given size', () => {
        expect(itemBatches(bankOf(80), { ...settings, count: 50, size: 25 }).map(batch => batch.length)).toEqual([25, 25]);
    });
});

describe('the check of a reply', () => {
    it('accepts one choice for each item', () => {
        expect(replyProblems({ choices: [{ item: 2, choice: 'none' }, { item: 1, choice: 'C' }] }, items)).toEqual([]);
    });

    it.each([
        ['an unknown label', [{ item: 1, choice: 'E' }, { item: 2, choice: 'A' }], `reply.choices[0].choice is 'E', not one of 'A', 'B', 'C', 'D', 'none'`],
        ['a missing item', [{ item: 1, choice: 'A' }], 'item 2 does not have exactly one choice'],
        ['an item with two choices', [{ item: 1, choice: 'A' }, { item: 1, choice: 'B' }, { item: 2, choice: 'A' }], 'item 1 does not have exactly one choice'],
        ['an item of another batch', [{ item: 1, choice: 'A' }, { item: 2, choice: 'A' }, { item: 3, choice: 'A' }], 'item 3 is not in the batch'],
    ])('refuses %s', (_, choices, problem) => {
        expect(replyProblems({ choices }, items)).toEqual([problem]);
    });
});

describe('the strategy that reads the stored choices', () => {
    const stored = choicesOf({ choices: [{ item: 1, choice: 'C' }, { item: 2, choice: 'none' }] }, items);

    it('scores the chosen answer in each order of the answers', () => {
        expect(carefulStrategy(stored).scoresOf(['green', 'white', 'red', 'blue'])).toEqual([1, 0, 0, 0]);
    });

    it('counts "none" as measured with no choice, and leaves out a question that no agent read', () => {
        const questions = placed('area-questions/rookie.ts', [
            { question: 'Read?', a: 'red', b: 'blue', c: 'green', e: 'white' },
            { question: 'None?', a: 'one', b: 'two', c: 'three', e: 'four' },
            { question: 'Edited?', a: 'red', b: 'blue', c: 'dark green', e: 'white' },
        ]);

        expect(play([carefulStrategy(stored)], questions, 'seed')).toEqual([{ strategy: 'most careful', questions: 2, choices: 1, correct: 1 }]);
    });

    it('stores a choice under the texts of the answers', () => {
        expect(stored[answersKey(['white', 'green', 'blue', 'red'])]).toBe('green');
    });
});
