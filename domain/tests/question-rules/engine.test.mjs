import { describe, expect, it } from 'vitest';
import { checkBanks, configured, issuesOf } from '../../scripts/question-rules/engine.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const answers = { a: 'one', b: 'two', c: 'three', e: 'four' };
const first = { question: 'First?', ...answers };
const second = { question: 'Second?', ...answers };
const [one, two] = placed('area-questions/rookie.ts', [first, second]);

const onEach = { id: 'QQ901', checkQuestion: ({ question }, { mark }) => [{ field: 'question', message: question + mark }] };
const onBank = { id: 'QQ902', checkBank: questions => [{ question: questions.at(-1), field: 'c', message: `${questions.length} in the bank` }] };
const withReview = { id: 'QQ901', checkQuestion: () => [{ field: 'c', message: 'clear' }, { field: 'c', message: 'unclear', isReview: true }] };
const withReport = { id: 'QQ903', checkQuestion: () => [], report: questions => ({ questions: questions.length }) };

const severity = { QQ901: 'Error', QQ902: 'Review', QQ903: 'Warning' };
const all = { isAsked: () => true, pathInRepository: file => file };

describe('checkBanks', () => {
    it('gives each issue its place, its severity and its reason, in the order of the questions', () => {
        const accepted = [{ rule: 'QQ901', file: 'area-questions/rookie.ts', question: 'Second?', reason: 'A known case' }];
        const rules = configured('area', [onBank, onEach], { severity, settings: { mark: '!' }, accepted });

        const { issues } = checkBanks(rules, [one, two], all);

        const place = { bank: 'area-questions', file: 'area-questions/rookie.ts' };
        expect(issues).toEqual([
            { rule: 'QQ901', severity: 'Error', ...place, index: 1, field: 'question', message: 'First?!', accepted: undefined },
            { rule: 'QQ902', severity: 'Review', ...place, index: 2, field: 'c', message: '2 in the bank', accepted: undefined },
            { rule: 'QQ901', severity: 'Error', ...place, index: 2, field: 'question', message: 'Second?!', accepted: 'A known case' },
        ]);
    });

    it('gives a bank rule each question, and reports only the asked ones', () => {
        const rules = configured('area', [onBank, withReport], { severity });

        const result = checkBanks(rules, [one, two], { ...all, isAsked: question => question.index === 2 });

        expect(result.issues).toMatchObject([{ rule: 'QQ902', index: 2, message: '2 in the bank' }]);
        expect(result.reports).toEqual({ QQ903: { questions: 1 } });
    });

    it('gives the severity Review to one issue that asks for a review, and keeps the severity of the rule for the other', () => {
        const rules = configured('area', [withReview], { severity });

        const { issues } = checkBanks(rules, [one], all);

        expect(issues).toMatchObject([{ severity: 'Error', message: 'clear' }, { severity: 'Review', message: 'unclear' }]);
    });

    it('does not mix the questions of two banks', () => {
        const [other] = placed('other-questions/rookie.ts', [second]);
        const rules = configured('area', [onBank], { severity });

        const { issues } = checkBanks(rules, [one, other], all);

        expect(issues).toMatchObject([
            { bank: 'area-questions', message: '1 in the bank' },
            { bank: 'other-questions', message: '1 in the bank' },
        ]);
    });
});

describe('a rule that cannot work', () => {
    it('stops on a severity that is not known', () => {
        expect(() => configured('area', [onEach], { severity: { QQ901: 'error' } }))
            .toThrow("area.json: the severity of QQ901 is 'error', and not one of Error, Warning, Review");
    });

    it('stops on an accepted question with an empty reason', () => {
        const accepted = [{ rule: 'QQ901', file: 'rookie.ts', question: 'First?', reason: ' ' }];

        expect(() => configured('area', [onEach], { severity, accepted }))
            .toThrow('area.json: an accepted question of QQ901 needs a file, a question and a reason');
    });

    it('stops on a field that no question has', () => {
        const [rule] = configured('area', [{ id: 'QQ901', checkQuestion: () => [{ field: 'answer', message: 'x' }] }], { severity });

        expect(() => issuesOf(rule, first)).toThrow("QQ901 names the field 'answer'");
    });
});
