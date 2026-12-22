import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [rule] = await loadRules(['QQ001']);
const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', c: 'A new value', e: 'An empty list' };

it('names both answers when they differ only in capitals and punctuation', () => {
    const issues = issuesOf(rule, { ...base, e: 'a “new”  value.' });

    expect(issues).toEqual([{ index: 1, field: 'e', message: "the answer 'a “new”  value.' is the same as the answer c, 'A new value'" }]);
});

it.each([
    ['5%', '-5%'],
    ['1.5 seconds', '15 seconds'],
    ['x == y', 'x === y'],
    ['More than 5 (>5)', 'More than 5 (<5)'],
    ['More abnormal, less completion', 'Less abnormal, more completion'],
])('does not flag %s against %s', (first, second) => {
    const issues = issuesOf(rule, { ...base, a: first, c: second });

    expect(issues).toEqual([]);
});

it('flags three equal answers two times', () => {
    const issues = issuesOf(rule, { ...base, a: 'Slow', b: 'slow', e: 'Slow!' });

    expect(issues).toMatchObject([{ field: 'b' }, { field: 'e' }]);
});
