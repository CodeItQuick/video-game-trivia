import { describe, expect, it } from 'vitest';
import { added, changesBetween, depthSharesOf, dimensionsOf, measureOf, readingOf, shareWarnings } from '../../scripts/question-report/measure.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const typed = { setup: 'You wait.', question: 'Which one?', a: 'one', b: 'two', c: 'the third one', e: 'four', explanation: 'It is third.', intent: { assessmentType: 'diagnosis' } };
const plain = { question: 'Which other one?', a: 'one', b: 'two', c: 'three', e: 'four' };

describe('measureOf', () => {
    it('counts the parts of one bank', () => {
        const measure = measureOf({
            questions: placed('area-questions/mid.ts', [typed, plain]),
            issues: [{ rule: 'QQ008', severity: 'Warning' }, { rule: 'QQ008', severity: 'Warning' }],
            rows: [{ status: 'approved', isReviewed: true, hasEvidence: true }, { status: 'pending', isReviewed: false, hasEvidence: false }],
            guesses: [{ strategy: 'longest', choices: 2, correct: 1, accuracy: 0.5 }],
        });

        expect(measure).toEqual({
            questions: 2, withoutIntent: 1, withEvidence: 1, withBlindReview: 1,
            statuses: { approved: 1, pending: 1 },
            types: { diagnosis: 1, unclassified: 1 },
            rules: { 'QQ008 Warning': 2 },
            words: { setup: 2, question: 5, answers: 10, explanation: 3, codeAndTables: 0 },
            long: { setup: 0, total: 0, answer: 0, withReason: 0 },
            depth: { stated: 0, withException: 0, needsSoftwareKnowledge: 0, recall: 0 },
            tiers: { mid: { questions: 2, words: 17 } },
            plain: { letters: 28, words: 7, sentences: 3 },
            guesses: { longest: { choices: 2, correct: 1 } },
        });
    });
});

const words = count => Array.from({ length: count }, () => 'word').join(' ');

describe('readingOf', () => {
    it('gives the reading effort of a bank with one long and one short question', () => {
        const long = { ...plain, question: 'Which one now?', setup: `${words(61)}.\n\`\`\`\n${words(9)}\n\`\`\``, a: words(16), b: words(10), c: words(10), e: words(10) };
        const measure = measureOf({ questions: placed('area-questions/rookie.ts', [long, plain]), issues: [], rows: [], guesses: [] });

        const values = readingOf(measure).map(one => [one.name, one.target, one.value]);

        expect(values).toEqual([
            ['mean words of a question', '60 to 85', 58.5],
            ['mean words of a setup', '25 to 40', 30.5],
            ['mean words of an answer', '5 to 10', 6.3],
            ['words of a quiz of 10 questions', '600 to 850', 585],
            ['reading grade, with no technical terms', '8 to 10', 8.6],
            ['questions with a setup over 60 words', 'a reason', 1],
            ['questions over 100 words', 'a reason', 1],
            ['questions with an answer over 15 words', 'a reason', 1],
            ['long questions with a written reason', '', 0],
            ['words of code, logs and tables', '', 9],
        ]);
    });

    // The question has 3 words and each answer has 1, so a question of `count` more words has `count` + 7.
    const tier = (name, count) => placed(`area-questions/${name}.ts`, [{ ...plain, setup: words(count) }, { ...plain, setup: words(count) }]);
    const quizWords = questions => readingOf(measureOf({ questions, issues: [], rows: [], guesses: [] })).find(one => one.name === 'words of a quiz of 10 questions').value;

    it('counts two junior, five mid and three senior questions in a quiz, and no staff question', () => {
        const bank = [...tier('junior', 3), ...tier('mid', 13), ...tier('senior', 33), ...tier('staff', 93)];

        // 2 x 10, 5 x 20 and 3 x 40 words.
        expect(quizWords(bank)).toBe(240);
    });

    it('counts ten questions at the mean when a tier of the quiz is absent', () => {
        const bank = [...tier('junior', 3), ...tier('staff', 93)];

        expect(quizWords(bank)).toBe(550);
    });

    it('gives no words of a quiz for a baseline from before the tiers were counted', () => {
        const { tiers, ...old } = measureOf({ questions: tier('mid', 13), issues: [], rows: [], guesses: [] });

        const value = readingOf(old).find(one => one.name === 'words of a quiz of 10 questions').value;

        expect(tiers).toEqual({ mid: { questions: 2, words: 40 } });
        expect(value).toBeUndefined();
    });

    it('gives nothing for a baseline from before the counts existed', () => {
        expect(readingOf({ questions: 2, words: { setup: 2, question: 5, answers: 10 } })).toEqual([]);
    });
});

const asks = (needsSoftwareKnowledge, reasoning, depthException) => ({ ...plain, intent: { needsSoftwareKnowledge, reasoning, depthException } });
const measured = questions => measureOf({ questions: placed('area-questions/rookie.ts', questions), issues: [], rows: [], guesses: [] });

describe('depthSharesOf', () => {
    it('gives the shares of the questions that state their depth, and counts the others apart', () => {
        const questions = [
            asks(true, 'apply'), asks(true, 'analyze'), asks(true, 'recall'), asks(false, 'evaluate'),
            asks(false, 'recall', 'The objective is introductory.'),
            plain, typed, asks(true), asks(undefined, 'apply'),
        ];

        const values = depthSharesOf(measured(questions)).map(one => [one.name, one.target, one.value]);

        expect(values).toEqual([
            ['% that needs software knowledge', '70 or more', 75],
            ['% that applies, analyzes or evaluates', '60 or more', 75],
            ['% that asks only for recall', '20 or less', 25],
            ['questions in these shares', '', 4],
            ['questions with a written exception', '', 1],
            ['questions that do not state their depth', '', 4],
        ]);
    });

    it('gives no share when no question states its depth', () => {
        const values = depthSharesOf(measured([plain, typed])).map(one => one.value);

        expect(values).toEqual([undefined, undefined, undefined, 0, 0, 2]);
    });

    it('gives nothing for a baseline from before the counts existed', () => {
        expect(depthSharesOf({ questions: 2 })).toEqual([]);
    });
});

const times = (count, question) => Array.from({ length: count }, () => question);

describe('shareWarnings', () => {
    it('names each share that a bank misses, with the number of questions behind it', () => {
        const bank = measured([...times(3, asks(true, 'recall')), ...times(3, asks(false, 'apply')), plain]);

        expect(shareWarnings({ 'area-questions': bank })).toEqual([
            { bank: 'area-questions', name: '% that needs software knowledge', target: '70 or more', value: 50, questions: 6 },
            { bank: 'area-questions', name: '% that applies, analyzes or evaluates', target: '60 or more', value: 50, questions: 6 },
            { bank: 'area-questions', name: '% that asks only for recall', target: '20 or less', value: 50, questions: 6 },
        ]);
    });

    it('gives no warning for a bank at the target, and none for a bank with no stated depth', () => {
        const atTarget = measured([...times(5, asks(true, 'apply')), ...times(2, asks(true, 'recall')), ...times(3, asks(false, 'analyze'))]);

        expect(shareWarnings({ 'one-questions': atTarget, 'two-questions': measured([plain]) })).toEqual([]);
    });

    it('warns for a share that is below the target and prints as the target', () => {
        const bank = measured([...times(1399, asks(true, 'apply')), ...times(600, asks(false, 'apply')), asks(false, 'analyze'), asks(true, 'apply')]);

        expect(shareWarnings({ 'area-questions': bank })).toMatchObject([{ name: '% that needs software knowledge', value: 70, questions: 2001 }]);
    });
});

describe('added', () => {
    it('adds each value, and counts an absent value as 0', () => {
        expect(added([{ questions: 2, rules: { QQ001: 1 } }, { questions: 3, rules: { QQ002: 4 } }])).toEqual({ questions: 5, rules: { QQ001: 1, QQ002: 4 } });
    });
});

describe('changesBetween', () => {
    it('names each value that differs, with a value that went away', () => {
        const before = { questions: 2, rules: { QQ001: 1, QQ002: 4 } };
        const now = { questions: 2, rules: { QQ002: 5 } };

        expect(changesBetween(before, now)).toEqual([
            { name: 'rules, QQ001', before: 1, now: 0 },
            { name: 'rules, QQ002', before: 4, now: 5 },
        ]);
    });
});

describe('dimensionsOf', () => {
    it('gives the mean of the questions that a review measured', () => {
        const rows = [
            { dimensions: [{ name: 'Evidence alignment', points: 15, of: 15 }] },
            { dimensions: [{ name: 'Evidence alignment', points: 6, of: 15 }] },
            { dimensions: [{ name: 'Evidence alignment', points: 0, of: 15, isUnmeasured: true }] },
            {},
        ];

        expect(dimensionsOf(rows)).toEqual([{ name: 'Evidence alignment', questions: 2, points: 10.5, of: 15 }]);
    });
});
