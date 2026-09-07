import { describe, it, expect } from 'vitest';
import juniorTesterQuestions from '../src/software_testing_questions/junior_tester.js';
import midTesterQuestions from '../src/software_testing_questions/mid_tester.js';
import seniorTesterQuestions from '../src/software_testing_questions/senior_tester.js';
import staffTesterQuestions from '../src/software_testing_questions/staff_tester.js';
import { TESTING_CATEGORIES } from '../src/software_testing_questions/testing-categories.js';

/**
 * QUIZ-159. The Testing bank is the first one grouped into subcategories worth
 * choosing between, and the topic picker reads the first tag of every question.
 * A question tagged outside the vocabulary is a topic nobody can pick, so it
 * fails here rather than going quietly missing from the picker.
 */
const bank = [
    ...juniorTesterQuestions,
    ...midTesterQuestions,
    ...seniorTesterQuestions,
    ...staffTesterQuestions,
];

const categoryOf = (question: { tags: string[] }): string => question.tags[0];

describe('the Software Testing bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        expect(wrong.map(question => question.question)).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => !TESTING_CATEGORIES.includes(categoryOf(question) as never),
        );

        expect(unknown.map(question => question.question)).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => TESTING_CATEGORIES.includes(question.tags[1] as never),
        );

        expect(misplaced.map(question => question.question)).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const used = new Set(bank.map(categoryOf));

        expect([...TESTING_CATEGORIES].filter(category => !used.has(category))).toEqual([]);
    });
});
