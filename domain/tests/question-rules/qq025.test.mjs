import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [rule] = await loadRules(['QQ025']);
const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', c: 'A new value', e: 'An empty list' };

it('names the field and the text of the answer', () => {
    const issues = issuesOf(rule, { ...base, e: 'None of the above' });

    expect(issues).toEqual([{ index: 1, field: 'e', message: "the answer 'None of the above' names the position of another answer" }]);
});

it.each(['All of the above.', 'Both above', 'A and C', 'Both a and b', 'Option B', 'Same as answer 2', 'The previous answer', 'Both of the other options',
    'All the above', 'See above', 'A, B and C', 'Only A and B', 'Both 1 and 2'])('flags %s', answer => {
    const issues = issuesOf(rule, { ...base, b: answer });

    expect(issues).toMatchObject([{ index: 1, field: 'b' }]);
});

// Each one is an answer of a bank, or is close to one.
it.each([
    'Time to first answer', 'All above 90%', 'A bias toward the first option listed', 'The model forgets its first answer',
    'All of them', 'It can answer a question twice', 'Answer 3 questions first', 'Only 1 or 2',
])('does not flag %s', answer => {
    const issues = issuesOf(rule, { ...base, b: answer });

    expect(issues).toEqual([]);
});
