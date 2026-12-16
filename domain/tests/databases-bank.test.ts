import { describe, it, expect } from 'vitest';
import applicationDeveloperQuestions from '../src/databases-questions/application-developer.js';
import backendEngineerQuestions from '../src/databases-questions/backend-engineer.js';
import databaseEngineerQuestions from '../src/databases-questions/database-engineer.js';
import principalDataEngineerQuestions from '../src/databases-questions/principal-data-engineer.js';
import { DATABASES_CATEGORIES } from '../src/databases-questions/databases-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-268. The databases bank is the seventh one grouped into subcategories
worth choosing between, and the topic picker reads the first tag of every
question. A question tagged outside the vocabulary is a topic nobody can
pick, so it fails here rather than going quietly missing from the picker.
*/
const bank = [
    ...applicationDeveloperQuestions,
    ...backendEngineerQuestions,
    ...databaseEngineerQuestions,
    ...principalDataEngineerQuestions,
];

// The rung order `DatabasesQuestioner` passes to `TieredQuestioner`, which is
// easy, medium, hard, extreme. The file names are the rung names here.
const tiersByName = {
    application_developer: applicationDeveloperQuestions,
    backend_engineer: backendEngineerQuestions,
    database_engineer: databaseEngineerQuestions,
    principal_data_engineer: principalDataEngineerQuestions,
};

describe('the databases bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = DATABASES_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = DATABASES_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...DATABASES_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

describe('the floor under each databases category', () => {
    // Ratcheted by each step of E22 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-268 filed it at 3, which was
    // the whole of Schema Change & Migrations after the retag. QUIZ-272 raised
    // it to 5 by rewriting all forty questions in place, and QUIZ-276 to 17
    // with round 1, QUIZ-278 to 29 with round 2,
    // QUIZ-279 to 41 with round 3, QUIZ-280 to 52 with round 4,
    // and QUIZ-281 to 65, where every category holds 65 to 69 of the 400.
    const QUESTIONS_PER_CATEGORY = 65;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = DATABASES_CATEGORIES.filter(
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
        // QUIZ-268 deliberately left this out and QUIZ-276 adds it here, in the
        // same diff as the questions that make it pass. Four of 24 cells were
        // empty after the retag and three after QUIZ-272.
        const missing = DATABASES_CATEGORIES.flatMap(category => {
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

describe('the balance between the four databases tiers', () => {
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
