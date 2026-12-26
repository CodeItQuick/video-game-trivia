import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { findingsOf, findingsText, REPAIRS } from '../../scripts/question-findings.mjs';
import { gateFindings } from '../../scripts/question-reviews/gate.mjs';
import { Repository } from './repository.mjs';

const question = { bank: 'area-questions', file: 'rookie.ts', index: 1, raw: { question: 'Which one?' } };
const present = { promptVersion: 'brief-2', rubricVersion: 'rubric-2' };
const approved = { question, status: 'approved', isReviewed: true, ...present };
const rulesOf = (status, reworded = new Set([question])) => gateFindings([status], {
    reworded, present, objectivesOf: () => ({}), keysOf: () => ({ questionKey: 'key', version: 'key' }),
}).map(one => one.rule);

describe('gateFindings', () => {
    it.each([
        ['a present approval', approved, []],
        ['an approval of an older rubric', { ...approved, rubricVersion: 'rubric-1' }, ['QQ035']],
        ['a review that waits', { ...approved, status: 'pending', why: 'a reason' }, ['QQ035']],
        ['a recall question that needs a revision', { ...approved, status: 'revision', why: 'a reason' }, ['QQ036']],
        ['a rejection by an older brief', { ...approved, status: 'revision', why: 'a reason', promptVersion: 'brief-1' }, ['QQ035']],
        ['a question for a person', { ...approved, status: 'person', why: 'a reason' }, ['QQ036']],
    ])('gives the rules of %s', (_, status, rules) => {
        expect(rulesOf(status)).toEqual(rules);
    });

    it('asks for no review of old words that nobody reviewed, when only the objective changed', () => {
        expect(rulesOf({ question, status: 'pending', why: 'a reason', isReviewed: false }, new Set())).toEqual([]);
    });

    it('asks for a review when the objective of a reviewed question changed', () => {
        expect(rulesOf({ question, status: 'pending', why: 'a reason', isReviewed: true }, new Set())).toEqual(['QQ035']);
    });
});

describe('findingsOf', () => {
    let repository;
    let file;

    beforeEach(() => {
        repository = new Repository();
        repository.writeBank([{ id: 'pinnedKey123', question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four' }]);
        file = path.join(repository.root, 'domain/src/area-questions/rookie.ts');
    });

    afterEach(() => {
        repository.remove();
    });

    it('gives the key and the repair of an Error, and leaves out a warning and an accepted Error', () => {
        const output = [`QQ001 Error  ${file} #1 b: the same`, `QQ005 Warning  ${file} #1 c: a word`, `QQ002 Error  ${file} #1 b: overlap (accepted: a reason)`].join('\n');

        expect(findingsOf([{ check: 'rules', exitCode: 1, output }])).toEqual([
            { severity: 'blocking', rule: 'QQ001', questionKey: 'pinnedKey123', question: 'area-questions/rookie.ts #1', check: 'rules', message: 'the same', repair: 'Write a different wrong answer' },
        ]);
    });

    it('gives a Warning as advice when a caller asks for advice, also from a check that passed', () => {
        const output = [`QQ008 Warning  ${file} #1 c: the key has 9 words`, `QQ023 Review  ${file} #1 c: a broad claim`, `QQ005 Warning  ${file} #1 c: a word (accepted: a reason)`].join('\n');

        const findings = findingsOf([{ check: 'rules', exitCode: 0, output }], { withAdvice: true });

        expect(findings.map(one => [one.severity, one.rule, one.repair])).toEqual([
            ['advisory', 'QQ008', 'Revise the question, or keep it when the advice does not fit'],
            ['advisory', 'QQ023', 'Revise the question, or keep it when the advice does not fit'],
        ]);
    });

    it('repairs a missing review with the command that takes the changed questions only', () => {
        expect(REPAIRS.QQ035).toContain('`npm run questions:review:blind -- <bank file> --changed --again`');
    });

    it('names a problem of the schema that has no number', () => {
        const [finding] = findingsOf([{ check: 'questions', exitCode: 1, output: '', errors: `${file} #1: the intent has no intendedAudience\n` }]);

        expect(finding).toMatchObject({ rule: 'question-schema', message: 'the intent has no intendedAudience' });
    });

    // E105, finding H2.
    it.each([
        ['a broken mapping', { output: 'docs/learning-objectives/vibe_coding.json\n  Tests: 4 objective(s)\ndocs/learning-objectives/mappings/vibe_coding.json: question 1: a has no situation b\n' }, 'docs/learning-objectives/mappings/vibe_coding.json', 'question 1: a has no situation b'],
        ['a mapping that is no JSON', { output: '', errors: 'cannot read docs/learning-objectives/mappings/vibe_coding.json: Unexpected token\n' }, 'docs/learning-objectives/mappings/vibe_coding.json', 'Unexpected token'],
        ['an area with no ledger', { output: '', errors: 'the area x has no ledger docs/research/practice/x.md\n' }, 'docs/learning-objectives', 'the area x has no ledger docs/research/practice/x.md'],
    ])('gives a rule and a repair to %s', (_, result, place, message) => {
        expect(findingsOf([{ check: 'objectives', exitCode: 1, ...result }])).toEqual([
            { severity: 'blocking', rule: 'objective-schema', question: place, check: 'objectives', message, repair: 'Correct the entry that the message names, as docs/learning-objectives/README.md says' },
        ]);
    });

    it('prints the file of a problem that has no question key', () => {
        const text = findingsText(findingsOf([{ check: 'objectives', exitCode: 1, output: 'docs/learning-objectives/x.json: has no objective\n' }]));

        expect(text).toMatch(/^docs\/learning-objectives\/x\.json\n {2}objective-schema: has no objective\n/);
    });

    it('reads no finding from a check that passed', () => {
        expect(findingsOf([{ check: 'rules', exitCode: 0, output: `QQ001 Error  ${file} #1 b: the same` }], { withAdvice: true })).toEqual([]);
    });

    it('prints each question one time, with a repair for each rule', () => {
        const output = `QQ034 ${file} #1: no objective\nQQ035 ${file} #1: no review`;

        const lines = findingsText(findingsOf([{ check: 'changed questions', exitCode: 1, output }])).split('\n');

        expect(lines).toEqual([
            'area-questions/rookie.ts #1  key pinnedKey123',
            '  QQ034: no objective', `    Repair: ${REPAIRS.QQ034}`,
            '  QQ035: no review', `    Repair: ${REPAIRS.QQ035}`,
        ]);
    });
});
