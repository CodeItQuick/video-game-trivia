import { describe, expect, it } from 'vitest';
import { issuesOf, loadRules } from '../../scripts/question-rules/engine.mjs';
import { keyClaims, numberIssues } from '../../scripts/question-rules/rules/ledger-numbers.mjs';

const [rule] = await loadRules(['QQ033']);
const { settings } = rule;

const claimOf = (claim, boundary = 'One study of students') => ({ id: 'demo-1', claim, boundary, grade: 'moderate', sources: [1], questions: [] });
const questionOf = (key, { wrong = {}, words = {} } = {}) => ({
    setup: '',
    question: 'What share of the prompts were debugging?',
    options: { a: 'About 5 percent', b: 'About 25 percent', c: key, e: 'About 90 percent', ...wrong },
    raw: {},
    ...words,
});
const issuesFor = (claim, key, options) => numberIssues(questionOf(key, options), [claimOf(claim)], settings);
const SHARE = '61 percent of the prompts were debugging';

describe('QQ033 against the ledger', () => {
    it('passes the Replit fixture, whose key is near the 61 percent of its claim', () => {
        const fixture = {
            source: 'domain/src/vibe-coding-questions/staff.ts#57',
            setup: 'A 2025 study counted the prompts of 19 students on Replit.',
            question: 'What share of the student prompts were debugging?',
            a: 'About 5 percent', b: 'About 25 percent', c: 'About 60 percent', e: 'About 90 percent',
        };

        expect(issuesOf(rule, fixture)).toEqual([]);
    });
});

describe('QQ033', () => {
    it('names the number of the claim that the key misses', () => {
        const issues = issuesFor(SHARE, 'About 40 percent');

        expect(issues).toEqual([{ field: 'c', message: "the key 'About 40 percent' does not hold '61 percent' of the claim demo-1", isReview: false }]);
    });

    it('names a wrong answer that holds the number as well as the key', () => {
        const issues = issuesFor(SHARE, 'Over 50 percent', { wrong: { e: 'Over 55 percent' } });

        expect(issues).toEqual([{ field: 'e', message: "the answer 'Over 55 percent' holds '61 percent' of the claim demo-1, as the key does" }]);
    });

    it('lets the nearer of two approximate answers hold the number', () => {
        const issues = issuesFor(SHARE, 'About 60 percent', { wrong: { e: 'About 65 percent' } });

        expect(issues).toEqual([]);
    });

    it('names a percentage that the key gives as percentage points', () => {
        const issues = issuesFor('Success rose by 20 percent', 'About 20 points', { words: { question: 'What did success do?' } });

        expect(issues).toEqual([{ field: 'c', message: "the key 'About 20 points' is in percentage points, and the claim reports 'by 20 percent' in percent", isReview: false }]);
    });

    it.each([
        ['a negated number', 'Success did not rise by 20 percent', 'One study of students', 'About 20 points'],
        ['a number of the boundary', 'Success rose', 'In one study success rose by 20 percent', 'About 20 points'],
        ['one of two numbers', 'Success rose 20 percent in one team and 12 percent in another', 'One study of students', 'About 20 points'],
        ['a negated share', 'Developers felt faster with the tool', 'It does not show that 30 percent of the users improved', 'About 30 percent faster'],
    ])('sends to review a confusion of units or kinds with %s', (_, claim, boundary, key) => {
        const issues = numberIssues(questionOf(key, { words: { question: 'How did they do?' } }), [claimOf(claim, boundary)], settings);

        expect(issues.map(issue => issue.isReview)).toEqual([true]);
    });

    it('sends to review a key that a filter by kind would leave with one number', () => {
        const claim = 'Task time fell 30 percent, and 10 percent of tasks failed';

        const [issue] = issuesFor(claim, 'About 30 percent', { words: { question: 'What percentage of task time did the tool save?' } });

        expect(issue).toMatchObject({ field: 'c', isReview: true, message: expect.stringContaining('cannot find the number') });
    });

    it('names a share that the key gives as a relative change', () => {
        const issues = issuesFor('20 percent of the tasks failed', 'About 20 percent faster', { words: { question: 'How did the agents do?' } });

        expect(issues).toEqual([{ field: 'c', message: "the key 'About 20 percent faster' reads as a relative change, and the claim reports '20 percent' as a share", isReview: false }]);
    });

    it.each([
        ['a rounded word near its number', '57 percent of the prompts', 'About half'],
        ['a number in words', '57 percent of the prompts', 'Sixty percent'],
        ['an exact key at the precision of its own number', '61.3 percent of the prompts', 'Exactly 61 percent'],
        ['a change from one number to another', 'Perfect runs rose from 28 to 89 percent', 'Rose threefold'],
        ['a number whose unit follows the next number', 'Accuracy was 49 against 74 percent on the prompts', 'About 49 percent'],
        ['a limit of the claim that the key repeats', 'The overhead was no more than 5 percent of the prompts', 'Under 5 percent'],
        ['a measure after a pass@k', 'Plan search reached a pass@200 of 77.0 percent on the tasks', 'About 77 percent'],
        ['a share of a count at the end of a sentence', 'The calls failed silently in 44 of 61.', 'Nearly three quarters'],
        ['a multiple a fifth of the measured number away', 'The new parser was 10 times faster', 'About 8 times faster'],
        ['a multiple at the limit that a double puts just outside', 'The new parser was 7 times faster', 'About 5.6 times faster'],
        ['a small percentage half a point away', '1 percent of the prompts', 'About 1.5 percent'],
        ['a number that a percent sign after the next number gives a unit', 'Accuracy was 49 against 74% on the prompts', 'About 49 percent'],
        ['a claim that exceeds a multiple', 'The loss can exceed three times the average', 'Over triple'],
    ])('passes %s', (_, claim, key) => {
        const issues = issuesFor(claim, key, { wrong: { a: 'About 5 percent', b: 'Under 1 percent', e: 'Exactly 100 percent' } });

        expect(issues).toEqual([]);
    });

    it.each([
        ['an approximate key beyond the tolerance of 7.5 points', '61 percent of the prompts', 'About half'],
        ['a small approximate key beyond a fifth of its number', '4 percent of the prompts', 'About 3 percent'],
        ['a multiple more than a fifth of the measured number away', 'The new parser was 10 times faster', 'About 7 times faster'],
        ['a small percentage more than half a point away', '1 percent of the prompts', 'About 1.6 percent'],
        ['an exact key that the number does not round to', '62 percent of the prompts', 'Exactly 61 percent'],
    ])('fails %s', (_, claim, key) => {
        const issues = issuesFor(claim, key, { wrong: { a: 'About 90 percent', b: 'Under 1 percent', e: 'Exactly 100 percent' } });

        expect(issues.map(issue => issue.isReview)).toEqual([false]);
    });

    it('gives a Warning and no Error, because the number of the claim can measure something else', () => {
        expect(rule.severity).toBe('Warning');
    });

    it.each([
        ['no', 'No team saved 61 percent'],
        ['not', 'The prompts were not 61 percent debugging'],
        ["didn't", "Debugging didn't reach 61 percent"],
        ['isn’t', 'The share isn’t 61 percent'],
        ['cannot', 'Debugging cannot reach 61 percent'],
    ])('sends to review a key that misses a number after "%s"', (_, claim) => {
        const issues = issuesFor(claim, 'About 40 percent');

        expect(issues).toMatchObject([{ field: 'c', isReview: true }]);
    });

    it('sends to review a key that misses the only number, when the boundary holds it', () => {
        const claims = [claimOf('Most prompts were debugging', 'One study, where 61 percent of the prompts were debugging')];

        const issues = numberIssues(questionOf('About 40 percent'), claims, settings);

        expect(issues).toMatchObject([{ field: 'c', isReview: true, message: expect.stringContaining('61 percent') }]);
    });

    it('passes a key that holds a number of the boundary', () => {
        const claims = [claimOf('Most prompts were debugging', 'One study, where 61 percent of the prompts were debugging')];

        const issues = numberIssues(questionOf('About 60 percent'), claims, settings);

        expect(issues).toEqual([]);
    });

    it.each([
        ['differed by', 'Pass rates differed by 20 percent'],
        ['rose by', 'Success rose by 20 percent'],
        ['rose', 'Success rose 20 percent'],
    ])('reads "%s 20 percent" as a relative change, and not as the share of the key', (_, claim) => {
        const [issue] = issuesFor(claim, 'About 20 percent');

        expect(issue.message).toContain('reads as a share, and the claim reports');
        expect(issue.message).toContain('as a relative change');
    });

    it('reads "used by 61 percent of the teams" as a share', () => {
        const issues = issuesFor('The tool was used by 61 percent of the teams', 'About 60 percent', { words: { question: 'What share of the teams used the tool?' } });

        expect(issues).toEqual([]);
    });

    it('reads "60 of the 100 prompts" as a share, and not as the relative change of the key', () => {
        const [issue] = issuesFor('60 of the 100 prompts were debugging', 'About 60 percent faster', { words: { question: 'How did the agents do?' } });

        expect(issue.message).toBe("the key 'About 60 percent faster' reads as a relative change, and the claim reports '60 out of 100' as a share");
    });

    it.each([
        ['60 of the 100 prompts were debugging', '60 out of 100', 'prompts'],
        ['61 percent of end-to-end runs were debugging', '61 percent', 'end-to-end runs'],
        ['61 percent of in-house runs were debugging', '61 percent', 'in-house runs'],
        ['61 percent of runs and a few builds were debugging', '61 percent', 'runs'],
    ])('names the whole that "%s" counts', (claim, number, whole) => {
        const issues = issuesFor(claim, 'About 60 percent', { words: { question: 'What share was debugging?' } });

        expect(issues).toEqual([{ field: 'question', message: `the claim counts '${number}' of '${whole}', and the question does not name it`, isReview: true }]);
    });

    it('names a wrong answer that holds the number and also names what it counts', () => {
        const issues = issuesFor(SHARE, 'About 60 percent', { wrong: { b: 'About 61 percent of prompts' } });

        expect(issues.map(issue => issue.field)).toEqual(['b']);
    });

    it('does not compare two answers that count different things', () => {
        const issues = issuesFor(SHARE, 'About 60 percent of prompts', { wrong: { b: 'About 61 percent of commits' } });

        expect(issues).toEqual([]);
    });

    it('does not compare a wrong answer that goes the other way', () => {
        const issues = issuesFor('The users were 30 percent faster', 'About 30 percent faster', { wrong: { a: 'About 30 percent slower' }, words: { question: 'How fast were they?' } });

        expect(issues).toEqual([]);
    });

    it.each([
        ['a claim with no number', 'Most prompts were debugging', 'has no number with a unit'],
        ['a claim that negates its number', 'No lock was best for more than 50 percent of workloads', 'cannot find the number'],
        ['a claim that holds two numbers and not the key', 'Of the prompts, 61 percent were debugging and 30 percent were features', 'cannot find the number'],
        ['a count with no unit that the key could mean', 'Of 87 studies, 12 were negative and 9 percent were unclear', 'cannot find the number'],
    ])('sends %s to review', (_, claim, message) => {
        const [issue] = issuesFor(claim, 'About 12 percent');

        expect(issue).toMatchObject({ field: 'c', isReview: true, message: expect.stringContaining(message) });
    });

    it('sends to review a key that misses only a multiple the rule derived itself', () => {
        const [issue] = issuesFor('Perfect runs rose from 28 to 89 percent', 'About 8 times', { words: { question: 'What did the runs do?' } });

        expect(issue).toMatchObject({ field: 'c', isReview: true, message: expect.stringContaining('cannot find the number') });
    });

    it('sends to review a share whose whole the question does not name', () => {
        const issues = issuesFor('61 percent of the students prompts were debugging', 'About 60 percent', { words: { question: 'What share was debugging?' } });

        expect(issues).toEqual([{ field: 'question', message: "the claim counts '61 percent' of 'students prompts', and the question does not name it", isReview: true }]);
    });

    it('sends to review a result of models with a year that the question does not give', () => {
        const claims = [claimOf(SHARE, 'Three models in 2025')];

        const issues = numberIssues(questionOf('About 60 percent'), claims, settings);

        expect(issues).toEqual([{ field: 'question', message: 'the claim was measured in 2025, and the question names no date or version', isReview: true }]);
    });

    it('accepts a year in the setup of a result of models', () => {
        const claims = [claimOf(SHARE, 'Three models in 2025')];

        const issues = numberIssues(questionOf('About 60 percent', { words: { setup: 'A 2025 study ran three models.' } }), claims, settings);

        expect(issues).toEqual([]);
    });

    it.each([
        ['a model with its version', 'The team ran GPT-4 on its prompts.', []],
        ['a model family with its version', 'The team ran Claude Sonnet 4.5 on its prompts.', []],
        ['a numbered version', 'The team ran version 3 of its agent.', []],
        ['a product with no version', 'The team uses Copilot.', ['question']],
        ['version control', 'The team keeps its prompts in version control.', ['question']],
        ['a release of its own product', 'The team plans a release.', ['question']],
    ])('reads %s in the setup of a result of models', (_, setup, fields) => {
        const claims = [claimOf(SHARE, 'Three models in 2025')];

        const issues = numberIssues(questionOf('About 60 percent', { words: { setup } }), claims, settings);

        expect(issues.map(issue => issue.field)).toEqual(fields);
    });

    it.each([
        ['no model generation', 'One study in 2025. No model generation applies'],
        ['no LLM', 'Tabular classifiers in 2025, no LLM'],
        ['a clinical prediction model', 'Deployed clinical prediction models, 2025'],
    ])('asks for no date when the claim is about %s', (_, boundary) => {
        const issues = numberIssues(questionOf('About 60 percent'), [claimOf(SHARE, boundary)], settings);

        expect(issues).toEqual([]);
    });

    it('does not compare a count with no unit', () => {
        const issues = issuesFor('Nine studies found harm', 'Nine', { words: { question: 'How many studies found harm?' } });

        expect(issues).toEqual([]);
    });
});

describe('keyClaims', () => {
    const row = { id: 'demo_area-3', claim: 'A finding', questions: [{ file: 'junior.ts', index: 4, role: 'key' }] };
    const other = { id: 'demo_area-4', claim: 'Folklore', questions: [{ file: 'junior.ts', index: 4, role: 'distractor' }] };
    const claimsOf = area => (area === 'demo_area' ? [row, other] : []);
    const placed = { bank: 'demo-area-questions', file: 'domain/src/demo-area-questions/junior.ts', index: 4 };

    it('takes the claims of the intent first', () => {
        const claims = keyClaims({ ...placed, raw: { intent: { evidenceClaimIds: ['demo_area-4'] } } }, claimsOf);

        expect(claims).toEqual([other]);
    });

    it('takes the ledger row that keys the question, and no other role', () => {
        expect(keyClaims({ ...placed, raw: {} }, claimsOf)).toEqual([row]);
    });

    it('takes the place of the original of a fixture', () => {
        const fixture = { bank: 'fixtures', file: 'docs/question-quality/fixtures/reviewed-questions.ts', index: 1, raw: { source: 'domain/src/demo-area-questions/junior.ts#4' } };

        expect(keyClaims(fixture, claimsOf)).toEqual([row]);
    });
});
