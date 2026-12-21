import { describe, it, expect } from 'vitest';
import consumerQuestions from '../src/api-design-questions/api-consumer.js';
import developerQuestions from '../src/api-design-questions/api-developer.js';
import designerQuestions from '../src/api-design-questions/api-designer.js';
import architectQuestions from '../src/api-design-questions/principal-api-architect.js';
import { API_DESIGN_CATEGORIES } from '../src/api-design-questions/api-design-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-1065. The APIs & HTTP bank is grouped into subcategories worth
choosing between, and the topic picker reads the first tag of every
question. A question tagged outside the vocabulary is a topic nobody can
pick, so it fails here rather than going quietly missing from the picker.
*/
const bank = [
    ...consumerQuestions,
    ...developerQuestions,
    ...designerQuestions,
    ...architectQuestions,
];

// The rung order `ApiDesignQuestioner` passes to `TieredQuestioner`,
// which is easy, medium, hard, extreme. The file names are the rung names.
const tiersByName = {
    'api-consumer': consumerQuestions,
    'api-developer': developerQuestions,
    'api-designer': designerQuestions,
    'principal-api-architect': architectQuestions,
};

describe('the APIs & HTTP bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = API_DESIGN_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = API_DESIGN_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...API_DESIGN_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

describe('the floor under each APIs & HTTP category', () => {
    // Ratcheted by each step of E74 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-1065 files it at 2, which is
    // the whole of Query Styles after the retag.
    // QUIZ-1071 raised it to 18 with round 1.
    // QUIZ-1073 raised it to 38 with round 2.
    // QUIZ-1074 raised it to 54 with round 3.
    // QUIZ-1075 raised it to 74 with round 4.
    // QUIZ-1076 raised it to 100 with round 5.
    // Each round raises it to the new minimum.
    const QUESTIONS_PER_CATEGORY = 100;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = API_DESIGN_CATEGORIES.filter(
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
        // QUIZ-1065 deliberately left this out and QUIZ-1071 adds it here, in the
        // same diff as the questions that make it pass. 4 of 16 cells were
        // empty after the retag.
        const missing = API_DESIGN_CATEGORIES.flatMap(category => {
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

describe('the balance between the four APIs & HTTP tiers', () => {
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
