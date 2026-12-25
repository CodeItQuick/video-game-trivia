import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [rule] = await loadRules(['QQ038']);
const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', c: 'A new value', e: 'An empty list' };
const block = lines => ['```log', ...Array.from({ length: lines }, (_, index) => `02:00:${10 + index} start`), '```'].join('\n');

it('names the number of lines of a block that is past the limit', () => {
    const issues = issuesOf(rule, { ...base, setup: `The job stops.\n${block(13)}` });

    expect(issues).toEqual([{ index: 1, field: 'setup', message: 'a block has 13 lines (limit 12)' }]);
});

it.each([
    ['a block of 12 lines', block(12)],
    ['two blocks of 7 lines', `${block(7)}\nThe next run says:\n${block(7)}`],
    ['prose of 13 lines', 'One line.\n'.repeat(13)],
    ['no setup', undefined],
])('does not flag %s', (_, setup) => {
    const issues = issuesOf(rule, { ...base, setup });

    expect(issues).toEqual([]);
});
