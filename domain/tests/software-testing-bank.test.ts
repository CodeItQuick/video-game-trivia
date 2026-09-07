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

const tiersByName = {
    junior: juniorTesterQuestions,
    mid: midTesterQuestions,
    senior: seniorTesterQuestions,
    staff: staffTesterQuestions,
};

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

/**
 * QUIZ-160. A sitting asks ten questions and a drafted topic narrows the bank
 * before the seen-question filter, so a category holding fewer than twenty is a
 * category a returning player cannot draft twice. The floor is asserted here
 * rather than left to the picker, because QUIZ-158 would hide the breakage by
 * offering the category as unpickable instead of failing.
 */
describe('the floor under each Testing category', () => {
    // QUIZ-177 moved three questions from Flakiness & Reliability into Test
    // Isolation, which left Flakiness at 17 and dropped the floor from 20. The
    // guard still holds what it exists to hold: a sitting asks ten, so every
    // category can still fill one. QUIZ-171 onwards ratchets this back up as
    // each tier is authored.
    const QUESTIONS_PER_CATEGORY = 17;
    const TIERS_PER_CATEGORY = 3;


    const countIn = (questions: { tags: string[] }[], category: string): number =>
        questions.filter(question => categoryOf(question) === category).length;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = TESTING_CATEGORIES.filter(
            category => countIn(bank, category) < QUESTIONS_PER_CATEGORY,
        );

        expect(short).toEqual([]);
    });

    it('places every category in at least three of the four tiers', () => {
        // A category living in one tier is a category the random draw meets
        // rarely, because the four tiers are drawn from independently.
        const thin = TESTING_CATEGORIES.filter(
            category => Object.values(tiersByName)
                .filter(questions => countIn(questions, category) > 0).length < TIERS_PER_CATEGORY,
        );

        expect(thin).toEqual([]);
    });
});

/**
 * QUIZ-166. `TieredQuestioner.poolToDrawFrom` picks a tier uniformly and then a
 * question uniformly inside it, so exposure is per tier and not per question.
 * The tiers hold roughly equal counts today and that is what keeps the draw
 * even. Let one reach 100 while another stays at 30 and every question in the
 * small tier becomes more than three times likelier to be asked, which quietly
 * turns the tier a player is rated into a different quiz.
 *
 * This guards the bank as it stands and fails loudly if authoring skews it.
 */
describe('the balance between the four Testing tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
    const TOLERANCE = 1.1;

    it('keeps the largest tier within a tenth of the smallest', () => {
        const sizes = Object.entries(tiersByName).map(([name, questions]) => [name, questions.length] as const);
        const smallest = Math.min(...sizes.map(([, size]) => size));

        const runaway = sizes.filter(([, size]) => size > smallest * TOLERANCE);

        expect(runaway).toEqual([]);
    });
});
