import {describe, expect, it} from 'vitest';
import codeReviewerQuestions from '../src/code-quality-questions/code-reviewer.js';
import cleanCoderQuestions from '../src/code-quality-questions/clean-coder.js';
import softwareCraftspersonQuestions from '../src/code-quality-questions/software-craftsperson.js';
import principalEngineerQuestions from '../src/code-quality-questions/principal-engineer.js';
import {CODE_QUALITY_CATEGORIES} from '../src/code-quality-questions/code-quality-categories.js';
import {categoryOf, countIn} from './support/categories.js';

/**
QUIZ-211. The code quality bank is the fourth one grouped into subcategories
worth choosing between, and the topic picker reads the first tag of every
question. A question tagged outside the vocabulary is a topic nobody can
pick, so it fails here rather than going quietly missing from the picker.
*/
const bank = [
    ...codeReviewerQuestions,
    ...cleanCoderQuestions,
    ...softwareCraftspersonQuestions,
    ...principalEngineerQuestions,
];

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

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = CODE_QUALITY_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = CODE_QUALITY_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...CODE_QUALITY_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

/**
QUIZ-211. The depth each round of E19 buys cannot be quietly spent later, so
the floor ratchets to what the last round achieved. It is asserted here
rather than left to the picker, because QUIZ-158 would hide the breakage by
offering the category as unpickable instead of failing.

**QUIZ-218 added the no-empty-cell rule below**, in the same diff as the
questions that make it pass. It was deliberately left out of QUIZ-211,
because three of the twenty cells were empty then and a guard filed ahead of
the change would have left the suite red for several sittings. A guard ships
before the growth when it is already true, and inside the change when it is
not. QUIZ-166 sprang that trap on E16 and cost four re-sliced tickets.
*/
describe('the floor under each Code Quality category', () => {
    // Ratcheted by each round of E19 to what that round achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-211 filed it at 4, which was
    // the whole of Readability & Comprehension; QUIZ-218 took the thinnest
    // category to 19, QUIZ-219 to 36, QUIZ-220 to 48, QUIZ-221 to 62 and
    // QUIZ-222 to 80, where every category holds exactly a fifth of the bank.
    const QUESTIONS_PER_CATEGORY = 80;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = CODE_QUALITY_CATEGORIES.filter(
            category => {
                const questionCount = countIn(bank, category);

                return questionCount < QUESTIONS_PER_CATEGORY;
            },
        );

        expect(short).toEqual([]);
    });

    it('places every category in all four tiers', () => {
        // A category missing a tier is a difficulty band wearing a subject's
        // name. `poolToDrawFrom` skips an empty tier rather than failing, and a
        // role-track sitting draws uniformly across the stocked ones, so
        // drafting such a category quietly changes which rungs the player is
        // rated on. CONTEXT.md forbids exactly that.
        const missing = CODE_QUALITY_CATEGORIES.flatMap(category => {
            const tierEntries = Object.entries(tiersByName);
            const emptyTiers = tierEntries
                .filter(([, questions]) => {
                    const questionCount = countIn(questions, category);

                    return questionCount === 0;
                });

            const missingTiers = emptyTiers.map(([tier]) => `${category} is missing from ${tier}`);

            return missingTiers;
        });

        expect(missing).toEqual([]);
    });
});

/**
QUIZ-211, following QUIZ-166. `TieredQuestioner.poolToDrawFrom` picks a tier
uniformly and then a question uniformly inside it, so exposure is per tier
and not per question. The tiers hold ten each today and that is what keeps
the draw even. Let one reach 100 while another stays at 30 and every question
in the small tier becomes more than three times likelier to be asked, which
quietly turns the tier a player is rated into a different quiz.

This guards the bank as it stands and fails loudly if a round skews it.
*/
describe('the balance between the four Code Quality tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
    const TOLERANCE = 1.1;

    it('keeps the largest tier within a tenth of the smallest', () => {
        const tierEntries = Object.entries(tiersByName);
        const sizes = tierEntries
            .map(([name, questions]) => [name, questions.length] as const);
        const tierSizes = sizes.map(([, size]) => size);
        const smallest = Math.min(...tierSizes);

        const runaway = sizes.filter(([, size]) => size > smallest * TOLERANCE);

        expect(runaway).toEqual([]);
    });
});
