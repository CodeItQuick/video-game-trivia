import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [rule] = await loadRules(['QQ008']);
const four = 'one two three four';
const base = { question: 'Which one?', a: four, b: four, e: four };

it('gives the two lengths, the difference and the limit', () => {
    const issues = issuesOf(rule, { ...base, c: 'one two three four five six' });

    expect(issues).toEqual([{ index: 1, field: 'c', message: 'the key has 6 words and the wrong answers have 4.0 on average, 50% more (limit 35%)' }]);
});

it('flags a key that is too short', () => {
    const issues = issuesOf(rule, { ...base, c: 'one two' });

    expect(issues).toEqual([{ index: 1, field: 'c', message: 'the key has 2 words and the wrong answers have 4.0 on average, 50% less (limit 35%)' }]);
});

it('does not flag a key that is one word of four longer', () => {
    const issues = issuesOf(rule, { ...base, c: 'one two three four five' });

    expect(issues).toEqual([]);
});

it('does not measure a short-form question', () => {
    const issues = issuesOf(rule, { question: 'Which one?', a: 'One', b: 'Two', c: 'One two three', e: 'Four' });

    expect(issues).toEqual([]);
});
