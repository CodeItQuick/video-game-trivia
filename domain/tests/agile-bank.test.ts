import { describe, it, expect } from 'vitest';
import teamMemberQuestions from '../src/agile-questions/team-member.js';
import scrumMasterQuestions from '../src/agile-questions/scrum-master.js';
import agileCoachQuestions from '../src/agile-questions/agile-coach.js';
import enterpriseCoachQuestions from '../src/agile-questions/enterprise-coach.js';
import { AGILE_CATEGORIES } from '../src/agile-questions/agile-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-251. The agile bank is the sixth one grouped into subcategories worth
choosing between, and the topic picker reads the first tag of every question.
A question tagged outside the vocabulary is a topic nobody can pick, so it
fails here rather than going quietly missing from the picker.
*/
const bank = [
    ...teamMemberQuestions,
    ...scrumMasterQuestions,
    ...agileCoachQuestions,
    ...enterpriseCoachQuestions,
];

// The rung order `AgileQuestioner` passes to `TieredQuestioner`, which is easy,
// medium, hard, extreme. The file names are the rung names here.
const tiersByName = {
    team_member: teamMemberQuestions,
    scrum_master: scrumMasterQuestions,
    agile_coach: agileCoachQuestions,
    enterprise_coach: enterpriseCoachQuestions,
};

describe('the agile bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = AGILE_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = AGILE_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...AGILE_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

describe('the floor under each agile category', () => {
    // Ratcheted by each step of E21 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-251 filed it at 3, which was
    // the whole of Retrospectives & Improvement after the retag. QUIZ-258 raised
    // it to 4 by rewriting the thirteen uncited questions in place, and QUIZ-259
    // to 18 with round 1, QUIZ-261 to 30 with round 2,
    // QUIZ-262 to 42 with round 3, QUIZ-263 to 54 with round 4,
    // and QUIZ-264 to 66, where every category holds 66 or 67 of the 400.
    const QUESTIONS_PER_CATEGORY = 66;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = AGILE_CATEGORIES.filter(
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
        // QUIZ-251 deliberately left this out and QUIZ-259 adds it here, in the
        // same diff as the questions that make it pass. Seven of 24 cells were
        // empty after the retag and one after QUIZ-258.
        const missing = AGILE_CATEGORIES.flatMap(category => {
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

describe('the balance between the four agile tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
    // `poolToDrawFrom` picks a tier uniformly and then a question inside it, so
    // exposure is per tier and not per question.
    const TOLERANCE = 1.1;

    it('keeps the largest tier within a tenth of the smallest', () => {
        const tierEntries = Object.entries(tiersByName);
        const sizes = tierEntries
            .map(([name, questions]) => [name, questions.length] as const);
        const sizeValues = sizes.map(([, size]) => size);
        const smallest = Math.min(...sizeValues);

        const runaway = sizes.filter(([, size]) => size > smallest * TOLERANCE);

        expect(runaway).toEqual([]);
    });
});
