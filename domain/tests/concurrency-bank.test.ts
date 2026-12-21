import { describe, it, expect } from 'vitest';
import noviceQuestions from '../src/concurrency-questions/concurrent-novice.js';
import developerQuestions from '../src/concurrency-questions/concurrent-developer.js';
import systemsQuestions from '../src/concurrency-questions/systems-engineer.js';
import principalQuestions from '../src/concurrency-questions/principal-systems-engineer.js';
import { CONCURRENCY_CATEGORIES } from '../src/concurrency-questions/concurrency-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-1079. The Concurrency bank is grouped into subcategories worth
choosing between, and the topic picker reads the first tag of every
question. A question tagged outside the vocabulary is a topic nobody can
pick, so it fails here rather than going quietly missing from the picker.
*/
const bank = [
    ...noviceQuestions,
    ...developerQuestions,
    ...systemsQuestions,
    ...principalQuestions,
];

// The rung order `ConcurrencyQuestioner` passes to `TieredQuestioner`,
// which is easy, medium, hard, extreme. The file names are the rung names.
const tiersByName = {
    'concurrent-novice': noviceQuestions,
    'concurrent-developer': developerQuestions,
    'systems-engineer': systemsQuestions,
    'principal-systems-engineer': principalQuestions,
};

describe('the Concurrency bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = CONCURRENCY_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = CONCURRENCY_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...CONCURRENCY_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

describe('the floor under each Concurrency category', () => {
    // Ratcheted by each step of E75 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-1079 files it at 1, which is
    // the whole of Testing Concurrent Code after the retag.
    // Each round raises it to the new minimum. QUIZ-1085 round 1 raises it to 17.
    const QUESTIONS_PER_CATEGORY = 17;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = CONCURRENCY_CATEGORIES.filter(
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
        // QUIZ-1079 deliberately left this out and QUIZ-1085 adds it here, in the
        // same diff as the questions that make it pass. 5 of 24 cells were
        // empty after the retag.
        const missing = CONCURRENCY_CATEGORIES.flatMap(category => {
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

describe('the balance between the four Concurrency tiers', () => {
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
