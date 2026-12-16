import { describe, it, expect } from 'vitest';
import architectQuestions from '../src/system-design-questions/architect.js';
import principalQuestions from '../src/system-design-questions/principal.js';
import staffQuestions from '../src/system-design-questions/staff.js';
import distinguishedQuestions from '../src/system-design-questions/distinguished.js';
import { SYSTEM_DESIGN_CATEGORIES } from '../src/system-design-questions/system-design-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-178. The architecture bank is the second one grouped into subcategories
worth choosing between, and the topic picker reads the first tag of every
question. A question tagged outside the vocabulary is a topic nobody can
pick, so it fails here rather than going quietly missing from the picker.
*/
const bank = [
    ...architectQuestions,
    ...principalQuestions,
    ...staffQuestions,
    ...distinguishedQuestions,
];

// The rung order `SystemDesignQuestioner` passes to `TieredQuestioner`, which
// is easy, medium, hard, extreme. It is not the order the files are named in.
const tiersByName = {
    architect: architectQuestions,
    principal: principalQuestions,
    staff: staffQuestions,
    distinguished: distinguishedQuestions,
};

describe('the System Design bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = SYSTEM_DESIGN_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = SYSTEM_DESIGN_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...SYSTEM_DESIGN_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

/**
QUIZ-179. The depth each round of E17 buys cannot be quietly spent later, so
the floor ratchets to what the last round achieved. It is asserted here
rather than left to the picker, because QUIZ-158 would hide the breakage by
offering the category as unpickable instead of failing.

QUIZ-183 added the no-empty-cell rule below, in the same diff as the
questions that make it pass. It was deliberately left out of QUIZ-179,
because six of the twenty cells were empty then and a guard filed ahead of
the change would have left the suite red for three sittings. A guard ships
before the growth when it is already true, and inside the change when it is
not.
*/
describe('the floor under each System Design category', () => {
    // Ratcheted by each round of E17 to what that round achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-179 filed it at five, which
    // was the whole of Scaling's evidence; QUIZ-183 took the thinnest category
    // to 21, QUIZ-184 to 34, QUIZ-185 to 47, QUIZ-186 to 61 and QUIZ-190 to 74.
    const QUESTIONS_PER_CATEGORY = 74;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = SYSTEM_DESIGN_CATEGORIES.filter(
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
        const missing = SYSTEM_DESIGN_CATEGORIES.flatMap(category => {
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
QUIZ-179, following QUIZ-166. `TieredQuestioner.poolToDrawFrom` picks a tier
uniformly and then a question uniformly inside it, so exposure is per tier
and not per question. The tiers hold ten each today and that is what keeps
the draw even. Let one reach 100 while another stays at 30 and every question
in the small tier becomes more than three times likelier to be asked, which
quietly turns the tier a player is rated into a different quiz.

This guards the bank as it stands and fails loudly if a round skews it.
*/
describe('the balance between the four System Design tiers', () => {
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
