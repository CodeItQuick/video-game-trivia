import { describe, expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const [rule] = await loadRules(['QQ009']);
const base = {
    setup: 'You store sessions in a cache behind a proxy.',
    question: 'What do you check first?',
    a: 'The disk space',
    b: 'The network speed',
    c: 'The memory limit',
    e: 'The login page',
};
const agents = { a: 'Only editor agents', b: 'A terminal agent', e: 'Only browser agents' };

describe('a word that only the question and the key have', () => {
    it('quotes the word of the key', () => {
        const issues = issuesOf(rule, { ...base, c: 'The proxy settings' });

        expect(issues).toEqual([{ index: 1, field: 'c', message: "only the key repeats 'proxy' from the setup or the question" }]);
    });

    it.each(['Expired caches', 'Caching rules', 'Cached files'])('finds another form of the word in "%s"', key => {
        const issues = issuesOf(rule, { ...base, c: key });

        expect(issues).toMatchObject([{ field: 'c' }]);
    });
});

describe('a phrase that only the question and the key have', () => {
    it('quotes a phrase of common words one time', () => {
        const issues = issuesOf(rule, { ...base, setup: 'The team owns a data model.', c: 'The old data model diagram folder' });

        expect(issues).toEqual([{ index: 1, field: 'c', message: "only the key repeats 'data model' from the setup or the question" }]);
    });

    it('does not join the words of two sentences', () => {
        const issues = issuesOf(rule, { ...base, setup: 'The team owns the data. Model training starts.', c: 'The old data model diagram folder' });

        expect(issues).toEqual([]);
    });
});

describe('a key that restates the question', () => {
    const setup = 'You store the audit archive on tape.';

    it('gives both percentages at the limit of 60%, and does not repeat the words', () => {
        const issues = issuesOf(rule, { ...base, setup, c: 'Store audit archive somewhere cheaper' });

        expect(issues).toEqual([{ index: 1, field: 'c', message: 'the key restates the question: 60% of its words are in the setup or the question, and at most 0% of a wrong answer' }]);
    });

    it.each([
        ['one word of two is below the limit', { c: 'Tape robots' }],
        ['the key has only one word', { c: 'Tape' }],
    ])('names the word instead when %s', (_, change) => {
        const issues = issuesOf(rule, { ...base, setup, ...change });

        expect(issues).toEqual([{ index: 1, field: 'c', message: "only the key repeats 'tape' from the setup or the question" }]);
    });

    it('gives no issue when a wrong answer has another word of the question', () => {
        const issues = issuesOf(rule, { ...base, setup, a: 'Tape in a cheaper place', c: 'Store audit archive' });

        expect(issues).toEqual([]);
    });
});

it('names the word when the wrong answer has only a common word of the question', () => {
    const issues = issuesOf(rule, { ...base, setup: 'Your team stores the archive on tape.', a: 'The team calendar', c: 'Tape robots' });

    expect(issues).toEqual([{ index: 1, field: 'c', message: "only the key repeats 'tape' from the setup or the question" }]);
});

describe('a key that does not have the last word of the wrong answers', () => {
    it('quotes the word', () => {
        const issues = issuesOf(rule, { ...base, ...agents, c: 'Editor and terminal' });

        expect(issues).toEqual([{ index: 1, field: 'c', message: "the three wrong answers end with 'agents', and the key does not have this word" }]);
    });
});

describe('text that looks like the defect', () => {
    it.each([
        ['a wrong answer has the word too', { a: 'The proxy version', c: 'The proxy settings' }],
        ['two wrong answers have another word of the question', { a: 'The sessions table', b: 'A session limit', c: 'The proxy settings' }],
        ['only a wrong answer has the word', { a: 'The proxy version' }],
        ['the wrong answers have each word of the key', { setup: 'You ask which variant is better.', a: 'First variant better', b: 'Second variant better', c: 'Neither variant better', e: 'Newer variant better' }],
        ['the word is a stop word', { c: 'What you own' }],
        ['the word is common in software work', { setup: 'Your team stores sessions.', c: 'The team calendar' }],
        ['the word is only a part of another word', { setup: 'You store sessions in a cacheable format.', c: 'The cache limit' }],
        ['the key has the last word of the wrong answers in another position', { ...agents, c: 'Agents in an editor' }],
        ['only two wrong answers have the same last word', { ...agents, e: 'Only browsers', c: 'Editor and terminal' }],
        ['the last word of the wrong answers is a stop word', { a: 'The slow one', b: 'The new one', e: 'The large one' }],
    ])('gives no issue when %s', (_, change) => {
        const issues = issuesOf(rule, { ...base, ...change });

        expect(issues).toEqual([]);
    });
});

// QUIZ-1344. A player sees the lines of a block, and not the language after its fence.
it('reads the lines of a block, and not its language', () => {
    const answers = { ...base, a: 'The first deploy', b: 'The next deploy', e: 'The last deploy' };
    const ofLanguage = issuesOf(rule, { ...answers, setup: '```yaml\nretries: 3\n```', c: 'The yaml' });
    const ofLine = issuesOf(rule, { ...answers, setup: '```yaml\nretries: 3\n```', c: 'The retries' });

    expect([ofLanguage, ofLine].map(issues => issues.filter(one => one.message.includes('only the key repeats')).length)).toEqual([0, 1]);
});

describe('the report', () => {
    const shared = { ...base, a: 'The proxy version', c: 'The session cache' };

    it('gives the shared words of each answer of one question', () => {
        const report = rule.report(placed('area-questions/rookie.ts', [shared]), rule.settings);

        expect(report).toEqual({
            a: '50% of the words are in the setup or the question (proxy)',
            b: '0% of the words are in the setup or the question (none)',
            'c, the key': '100% of the words are in the setup or the question (session, cache)',
            e: '0% of the words are in the setup or the question (none)',
        });
    });

    it('gives the average of each bank', () => {
        const questions = [...placed('area-questions/rookie.ts', [shared, base]), ...placed('other-questions/rookie.ts', [base])];

        const report = rule.report(questions, rule.settings);

        expect(report).toEqual({
            'area-questions': 'the key shares 50% of its words with the setup and the question, a wrong answer 8%',
            'other-questions': 'the key shares 0% of its words with the setup and the question, a wrong answer 0%',
        });
    });

    it('is empty when no question is asked', () => {
        expect(rule.report([], rule.settings)).toEqual({});
    });
});
