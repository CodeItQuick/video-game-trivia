import { describe, it, expect } from 'vitest';
import juniorQuestions from '../src/vibe-coding-questions/junior.js';
import midQuestions from '../src/vibe-coding-questions/mid.js';
import seniorQuestions from '../src/vibe-coding-questions/senior.js';
import staffQuestions from '../src/vibe-coding-questions/staff.js';
import { VIBE_CODING_CATEGORIES } from '../src/vibe-coding-questions/vibe-coding-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-462. The Vibe Coding bank is grouped into subcategories worth
choosing between, and the topic picker reads the first tag of every
question. A question tagged outside the vocabulary is a topic nobody can
pick, so it fails here rather than going quietly missing from the picker.
*/
const bank = [
    ...juniorQuestions,
    ...midQuestions,
    ...seniorQuestions,
    ...staffQuestions,
];

// The rung order `VibeCodingQuestioner` passes to `TieredQuestioner`,
// which is easy, medium, hard, extreme. The file names are the rung names.
const tiersByName = {
    junior: juniorQuestions,
    mid: midQuestions,
    senior: seniorQuestions,
    staff: staffQuestions,
};

describe('the Vibe Coding bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = VIBE_CODING_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = VIBE_CODING_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...VIBE_CODING_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

describe('the floor under each Vibe Coding category', () => {
    // Ratcheted by each step of E36 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-462 filed it at 7, the size
    // of the three smallest lines after the retag in QUIZ-461. QUIZ-468
    // raised it to 21, the size of Checking Unread Code after round 1.
    // QUIZ-470 raised it to 36, the size of Builders & Skills and Checking
    // Unread Code after round 2. QUIZ-471 raised it to 51, the size of every
    // line except Whole-App Generation after round 3. QUIZ-472 raised it to
    // 64, the size of the three 16-claim lines after round 4. QUIZ-473
    // raised it to 80, the size of every line after round 5.
    const QUESTIONS_PER_CATEGORY = 80;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = VIBE_CODING_CATEGORIES.filter(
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
        //
        // QUIZ-462 deliberately left this out and QUIZ-468 adds it here, in the
        // same diff as the questions that make it pass. Whole-App Generation
        // held no junior question and Iteration & Repair no staff question
        // after the retag in QUIZ-461.
        const missing = VIBE_CODING_CATEGORIES.flatMap(category => {
            const tiers = Object.entries(tiersByName);
            const emptyTiers = tiers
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

describe('the balance between the four Vibe Coding tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
    // `poolToDrawFrom` picks a tier uniformly and then a question inside it, so
    // exposure is per tier and not per question.
    const TOLERANCE = 1.1;

    it('keeps the largest tier within a tenth of the smallest', () => {
        const tiers = Object.entries(tiersByName);
        const sizes = tiers
            .map(([name, questions]) => [name, questions.length] as const);
        const sizeValues = sizes.map(([, size]) => size);
        const smallest = Math.min(...sizeValues);

        const runaway = sizes.filter(([, size]) => size > smallest * TOLERANCE);

        expect(runaway).toEqual([]);
    });
});
