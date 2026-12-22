import { expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';

const [qualified, moderate, punctuated] = await loadRules(['QQ005', 'QQ006', 'QQ007']);
const base = { question: 'What happens to the errors after the change?', a: 'They get worse', b: 'They stop', c: 'They become fewer', e: 'They stay the same' };
const absolute = { ...base, a: 'All of them stay', b: 'They never change', e: 'Only new errors stay' };

it('QQ005 names each qualifier of the key', () => {
    const issues = issuesOf(qualified, { ...base, c: 'They often stop, but slowly' });

    expect(issues).toEqual([{ index: 1, field: 'c', message: "the key 'They often stop, but slowly' is the only answer with a qualifier: 'often', 'but'" }]);
});

it.each([
    'It improves, imperfectly',
    'Most errors stop',
    'About half',
    'About 60 percent',
    'It can fall',
    'Accuracy can fall',
    'No, long delays can raise it',
    'Gains shrink, and accuracy can fall',
    'Unknown',
])('QQ005 flags the key %s', key => {
    const issues = issuesOf(qualified, { ...base, c: key });

    expect(issues).toHaveLength(1);
});

it.each([
    ['a superlative', 'The most recent error'],
    ['an ability', 'The errors that a client can query'],
    ['an ability in the passive voice', 'Fields can be queried'],
    ['an absolute subject', 'Nobody can stop them'],
    ['a permission', 'What each user may see'],
    ['a comparison', 'They appear less often'],
    ['a subject', 'Doubts about the errors'],
    ['a longer word', 'Someone removes them'],
])('QQ005 does not flag %s', (_, key) => {
    const issues = issuesOf(qualified, { ...base, c: key });

    expect(issues).toEqual([]);
});

it('QQ005 does not flag a qualified key when one wrong answer has a different qualifier', () => {
    const issues = issuesOf(qualified, { ...base, b: 'They partly stop', c: 'They usually stop' });

    expect(issues).toEqual([]);
});

it.each(['It can only fall', 'Latency can never fall', 'Latency can not fall', 'No tool can stop it'])('QQ005 does not read "%s" as a qualified answer', b => {
    const issues = issuesOf(qualified, { ...base, b, c: 'They usually stop' });

    expect(issues).toHaveLength(1);
});

it('QQ006 names the absolute words of each wrong answer', () => {
    const issues = issuesOf(moderate, absolute);

    expect(issues).toEqual([{
        index: 1,
        field: 'c',
        message: "the key 'They become fewer' is the only answer with no absolute word (a 'All'; b 'never'; e 'Only')",
    }]);
});

it('QQ006 does not flag a key with an absolute word', () => {
    const issues = issuesOf(moderate, { ...absolute, c: 'Every error stops' });

    expect(issues).toEqual([]);
});

it.each([
    ['a quantity', 'Only two of ten'],
    ['a softened word', 'Almost all of them stay'],
    ['a denied word', 'Not every error stays'],
    ['the reply "No"', 'No, they stay'],
    ['no absolute word', 'They stay'],
])('QQ006 does not flag a question when one wrong answer has %s', (_, answer) => {
    const issues = issuesOf(moderate, { ...absolute, b: answer });

    expect(issues).toEqual([]);
});

it('QQ006 reads "Not at all" as an absolute answer', () => {
    const issues = issuesOf(moderate, { ...absolute, b: 'Not at all' });

    expect(issues).toHaveLength(1);
});

it('QQ007 gives one issue for each mark that only the key has', () => {
    const issues = issuesOf(punctuated, { ...base, c: 'Fewer, smaller errors; no crash' });

    expect(issues).toEqual([
        { index: 1, field: 'c', message: "the key 'Fewer, smaller errors; no crash' is the only answer with a comma" },
        { index: 1, field: 'c', message: "the key 'Fewer, smaller errors; no crash' is the only answer with a semicolon" },
    ]);
});

it.each(['1,000 errors', 'About 1.5 errors', 'A ratio of 3:1', 'High-risk errors', 'It calls retry()'])('QQ007 does not flag the mark inside %s', key => {
    const issues = issuesOf(punctuated, { ...base, c: key });

    expect(issues).toEqual([]);
});

it('QQ007 does not flag a mark that one wrong answer shares', () => {
    const issues = issuesOf(punctuated, { ...base, b: 'They stop, then return', c: 'Fewer, smaller errors' });

    expect(issues).toEqual([]);
});

it('reports the rate of qualifiers for keys and for wrong answers', () => {
    const options = { a: 'It stops', b: 'It often stops', c: 'It may stop', e: 'It stays' };

    const report = qualified.report([{ options }, { options: { ...options, c: 'It grows' } }], qualified.settings);

    expect(report).toEqual({ 'keys with a qualifier': '50.0% (1 of 2)', 'distractors with a qualifier': '33.3% (2 of 6)' });
});

it('reports a rate of zero when no question is checked', () => {
    const report = moderate.report([], moderate.settings);

    expect(report).toEqual({ 'keys with an absolute word': '0.0% (0 of 0)', 'distractors with an absolute word': '0.0% (0 of 0)' });
});
