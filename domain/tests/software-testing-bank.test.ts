import { describe, it, expect } from 'vitest';
import juniorTesterQuestions from '../src/software-testing-questions/junior-tester.js';
import midTesterQuestions from '../src/software-testing-questions/mid-tester.js';
import seniorTesterQuestions from '../src/software-testing-questions/senior-tester.js';
import staffTesterQuestions from '../src/software-testing-questions/staff-tester.js';
import { TESTING_CATEGORIES } from '../src/software-testing-questions/testing-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-159. The Testing bank is the first one grouped into subcategories worth
choosing between, and the topic picker reads the first tag of every question.
A question tagged outside the vocabulary is a topic nobody can pick, so it
fails here rather than going quietly missing from the picker.
*/
const bank = [
    ...juniorTesterQuestions,
    ...midTesterQuestions,
    ...seniorTesterQuestions,
    ...staffTesterQuestions,
];

const tiersByName = {
    junior: juniorTesterQuestions,
    mid: midTesterQuestions,
    senior: seniorTesterQuestions,
    staff: staffTesterQuestions,
};

describe('the Software Testing bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = TESTING_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = TESTING_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...TESTING_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

/**
QUIZ-160. A sitting asks ten questions and a drafted topic narrows the bank
before the seen-question filter, so a category holding fewer than twenty is a
category a returning player cannot draft twice. The floor is asserted here
rather than left to the picker, because QUIZ-158 would hide the breakage by
offering the category as unpickable instead of failing.
*/
describe('the floor under each Testing category', () => {
    // Ratcheted by each round of E16 to what that round actually achieved, so
    // the depth bought cannot be quietly spent later. QUIZ-177 dropped it to 17
    // when it moved three questions out of Flakiness; QUIZ-171 took the
    // thinnest category to 29.
    const QUESTIONS_PER_CATEGORY = 63;
    const TIERS_PER_CATEGORY = 3;


    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = TESTING_CATEGORIES.filter(
            category => {
                const questionCount = countIn(bank, category);

                return questionCount < QUESTIONS_PER_CATEGORY;
            },
        );

        expect(short).toEqual([]);
    });

    it('places every category in at least three of the four tiers', () => {
        // A category living in one tier is a category the random draw meets
        // rarely, because the four tiers are drawn from independently.
        const thin = TESTING_CATEGORIES.filter(category => {
            const tierQuestions = Object.values(tiersByName);
            const stockedTiers = tierQuestions
                .filter(questions => {
                    const questionCount = countIn(questions, category);

                    return questionCount > 0;
                });

            return stockedTiers.length < TIERS_PER_CATEGORY;
        });

        expect(thin).toEqual([]);
    });
});

/**
QUIZ-166. `TieredQuestioner.poolToDrawFrom` picks a tier uniformly and then a
question uniformly inside it, so exposure is per tier and not per question.
The tiers hold roughly equal counts today and that is what keeps the draw
even. Let one reach 100 while another stays at 30 and every question in the
small tier becomes more than three times likelier to be asked, which quietly
turns the tier a player is rated into a different quiz.

This guards the bank as it stands and fails loudly if authoring skews it.
*/
describe('the balance between the four Testing tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
    const TOLERANCE = 1.1;

    it('keeps the largest tier within a tenth of the smallest', () => {
        const tierEntries = Object.entries(tiersByName);
        const sizes = tierEntries.map(([name, questions]) => [name, questions.length] as const);
        const sizeValues = sizes.map(([, size]) => size);
        const smallest = Math.min(...sizeValues);

        const runaway = sizes.filter(([, size]) => size > smallest * TOLERANCE);

        expect(runaway).toEqual([]);
    });
});
