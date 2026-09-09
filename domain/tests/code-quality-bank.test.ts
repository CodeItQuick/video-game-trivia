import { describe, it, expect } from 'vitest';
import codeReviewerQuestions from '../src/code_quality_questions/code_reviewer.js';
import cleanCoderQuestions from '../src/code_quality_questions/clean_coder.js';
import softwareCraftspersonQuestions from '../src/code_quality_questions/software_craftsperson.js';
import principalEngineerQuestions from '../src/code_quality_questions/principal_engineer.js';
import { CODE_QUALITY_CATEGORIES } from '../src/code_quality_questions/code-quality-categories.js';

/**
 * QUIZ-211. The code quality bank is the fourth one grouped into subcategories
 * worth choosing between, and the topic picker reads the first tag of every
 * question. A question tagged outside the vocabulary is a topic nobody can
 * pick, so it fails here rather than going quietly missing from the picker.
 */
const bank = [
    ...codeReviewerQuestions,
    ...cleanCoderQuestions,
    ...softwareCraftspersonQuestions,
    ...principalEngineerQuestions,
];

const categoryOf = (question: { tags: string[] }): string => question.tags[0];

// The rung order `CodeQualityQuestioner` passes to `TieredQuestioner`, which is
// easy, medium, hard, extreme. Here the file names happen to match the rung
// names, which is not true of every bank.
const tiersByName = {
    code_reviewer: codeReviewerQuestions,
    clean_coder: cleanCoderQuestions,
    software_craftsperson: softwareCraftspersonQuestions,
    principal_engineer: principalEngineerQuestions,
};

describe('the Code Quality bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        expect(wrong.map(question => question.question)).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => !CODE_QUALITY_CATEGORIES.includes(categoryOf(question) as never),
        );

        expect(unknown.map(question => question.question)).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => CODE_QUALITY_CATEGORIES.includes(question.tags[1] as never),
        );

        expect(misplaced.map(question => question.question)).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const used = new Set(bank.map(categoryOf));

        expect([...CODE_QUALITY_CATEGORIES].filter(category => !used.has(category))).toEqual([]);
    });
});

/**
 * QUIZ-211. The depth each round of E19 buys cannot be quietly spent later, so
 * the floor ratchets to what the last round achieved. It is asserted here
 * rather than left to the picker, because QUIZ-158 would hide the breakage by
 * offering the category as unpickable instead of failing.
 *
 * **The no-empty-cell rule is deliberately absent from this file.** Three of the
 * twenty cells are empty after QUIZ-210: Readability & Comprehension and
 * Structural Flaws & Design Rules have no principal-tier question, and
 * Refactoring & Legacy Change has no entry-tier one. QUIZ-218 fills them and
 * ships the rule in the same diff. A guard ships before the growth when it is
 * already true, and inside the change when it is not. QUIZ-166 sprang that trap
 * on E16 and cost four re-sliced tickets.
 */
describe('the floor under each Code Quality category', () => {
    // Ratcheted by each round of E19 to what that round achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-210 left the thinnest category,
    // Readability & Comprehension, holding four.
    const QUESTIONS_PER_CATEGORY = 4;

    const countIn = (questions: { tags: string[] }[], category: string): number =>
        questions.filter(question => categoryOf(question) === category).length;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = CODE_QUALITY_CATEGORIES.filter(
            category => countIn(bank, category) < QUESTIONS_PER_CATEGORY,
        );

        expect(short).toEqual([]);
    });
});

/**
 * QUIZ-211, following QUIZ-166. `TieredQuestioner.poolToDrawFrom` picks a tier
 * uniformly and then a question uniformly inside it, so exposure is per tier
 * and not per question. The tiers hold ten each today and that is what keeps
 * the draw even. Let one reach 100 while another stays at 30 and every question
 * in the small tier becomes more than three times likelier to be asked, which
 * quietly turns the tier a player is rated into a different quiz.
 *
 * This guards the bank as it stands and fails loudly if a round skews it.
 */
describe('the balance between the four Code Quality tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
    const TOLERANCE = 1.1;

    it('keeps the largest tier within a tenth of the smallest', () => {
        const sizes = Object.entries(tiersByName)
            .map(([name, questions]) => [name, questions.length] as const);
        const smallest = Math.min(...sizes.map(([, size]) => size));

        const runaway = sizes.filter(([, size]) => size > smallest * TOLERANCE);

        expect(runaway).toEqual([]);
    });
});
