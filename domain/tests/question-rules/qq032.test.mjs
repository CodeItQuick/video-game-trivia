import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [rule] = await loadRules(['QQ032']);
const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', c: 'A new value', e: 'An empty list' };

it('quotes each letter and its sentence', () => {
    const issues = issuesOf(rule, { ...base, explanation: 'The cache is new. Option b is old. An error, option e, is rare.' });

    expect(issues).toEqual([
        { index: 1, field: 'explanation', message: "'Option b' names an answer by its letter in 'Option b is old.'" },
        { index: 1, field: 'explanation', message: "'option e' names an answer by its letter in 'An error, option e, is rare.'" },
    ]);
});

it.each([
    ['Options a, b and f are old.', "'Options a, b and f' names an answer by its letter, and the question has no answer f in 'Options a, b and f are old.'"],
    ['Options d and f are old.', "'Options d and f' names an answer by its letter, and the question has no answer d or f in 'Options d and f are old.'"],
    ['Option d is old.', "'Option d' names an answer by its letter, and the question has no answer d in 'Option d is old.'"],
    ['The near miss names the saving.', "'The near miss' speaks of an answer that the question does not have in 'The near miss names the saving.'"],
])('tells that the question does not have an answer of "%s"', (explanation, message) => {
    const issues = issuesOf(rule, { ...base, explanation });

    expect(issues).toEqual([{ index: 1, field: 'explanation', message }]);
});

it.each([
    ['Answers a and e are old.', "'Answers a and e'"],
    ['Answer a is old.', "'Answer a'"],
    ['The old value is choice (b).', "'choice (b)'"],
    ['The old value (b) is rare.', "'(b)'"],
])('finds the letter in "%s"', (explanation, phrase) => {
    const issues = issuesOf(rule, { ...base, explanation });

    expect(issues.map(issue => issue.message)).toEqual([`${phrase} names an answer by its letter in '${explanation}'`]);
});

it('finds a letter that occurs only inside longer words of the question', () => {
    const issues = issuesOf(rule, { ...base, question: 'How is platform adoption best measured?', explanation: 'Option b is old.' });

    expect(issues).toHaveLength(1);
});

it('finds two answers that a sentence names by their letters', () => {
    const issues = issuesOf(rule, { ...base, explanation: 'Both (a) and (b) are old.' });

    expect(issues).toHaveLength(2);
});

it.each([
    ['an article', 'It answers a question that nobody asked.'],
    ['an article after a choice', 'It is the choice a team makes.'],
    ['near misses of a search', 'The extra passages are near misses, and the near-miss clones are old.'],
    ['one near miss', 'The alert was a near miss.'],
    ['a call', 'The cache calls f(b) first.'],
    ['a longer word', 'Use option b-tree or option B2.'],
    ['a list with letters', 'The tool does two things: (a) it reads and (b) it writes.'],
    ['no explanation', ''],
])('does not flag %s', (_, explanation) => {
    const issues = issuesOf(rule, { ...base, explanation });

    expect(issues).toEqual([]);
});

it('does not flag a term that the question or an answer holds', () => {
    const issues = issuesOf(rule, { ...base, setup: 'The command has an option b.', a: 'It counts the near miss', explanation: 'Option b clears the cache. The near miss is not an error.' });

    expect(issues).toEqual([]);
});
