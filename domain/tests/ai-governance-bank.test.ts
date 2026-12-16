import { describe, it, expect } from 'vitest';
import juniorQuestions from '../src/ai-governance-questions/junior.js';
import midQuestions from '../src/ai-governance-questions/mid.js';
import seniorQuestions from '../src/ai-governance-questions/senior.js';
import staffQuestions from '../src/ai-governance-questions/staff.js';
import { AI_GOVERNANCE_CATEGORIES } from '../src/ai-governance-questions/ai-governance-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-424. The Responsible AI bank is grouped into subcategories worth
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

// The rung order `AIGovernanceQuestioner` passes to `TieredQuestioner`,
// which is easy, medium, hard, extreme. The file names are the rung names.
const tiersByName = {
    junior: juniorQuestions,
    mid: midQuestions,
    senior: seniorQuestions,
    staff: staffQuestions,
};

describe('the Responsible AI bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = AI_GOVERNANCE_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = AI_GOVERNANCE_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...AI_GOVERNANCE_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

describe('the floor under each Responsible AI category', () => {
    // Ratcheted by each step of E33 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-424 filed it at 8, the size
    // of Disclosure & Detection after the retag, over the four lines that
    // held questions then. QUIZ-430 raised it to 16 over all five, after
    // round 1 gave Bias & Fairness its first questions.
    // QUIZ-432 raised it to 32, the size of Bias & Fairness after round 2.
    // QUIZ-433 raised it to 48, the size of Bias & Fairness after round 3.
    // QUIZ-434 raised it to 64, the size of Bias & Fairness after round 4.
    // QUIZ-435 raised it to 80, where every category holds 80 of the 400.
    const QUESTIONS_PER_CATEGORY = 80;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = AI_GOVERNANCE_CATEGORIES.filter(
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
        // QUIZ-424 deliberately left this out and QUIZ-430 adds it here, in the
        // same diff as the questions that make it pass. Four of 20 cells were
        // empty after the retag in QUIZ-423.
        const missing = AI_GOVERNANCE_CATEGORIES.flatMap(category => {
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

describe('the balance between the four Responsible AI tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
    // `poolToDrawFrom` picks a tier uniformly and then a question inside it, so
    // exposure is per tier and not per question.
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
