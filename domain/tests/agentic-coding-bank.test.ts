import { describe, it, expect } from 'vitest';
import juniorQuestions from '../src/agentic-coding-questions/junior.js';
import midQuestions from '../src/agentic-coding-questions/mid.js';
import seniorQuestions from '../src/agentic-coding-questions/senior.js';
import staffQuestions from '../src/agentic-coding-questions/staff.js';
import { AGENTIC_CODING_CATEGORIES } from '../src/agentic-coding-questions/agentic-coding-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-437. The Agents & Tool Use bank is grouped into subcategories worth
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

// The rung order `AgenticCodingQuestioner` passes to `TieredQuestioner`,
// which is easy, medium, hard, extreme. The file names are the rung names.
const tiersByName = {
    junior: juniorQuestions,
    mid: midQuestions,
    senior: seniorQuestions,
    staff: staffQuestions,
};

describe('the Agents & Tool Use bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = AGENTIC_CODING_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = AGENTIC_CODING_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...AGENTIC_CODING_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

describe('the floor under each Agents & Tool Use category', () => {
    // Ratcheted by each step of E34 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-437 filed it at 4, which was
    // the whole of three categories after the retag. QUIZ-442 raised it to 18,
    // the size of Context Files & Memory and Multi-Agent Coordination after
    // round 1. QUIZ-444 raised it to 30, the size of the same two lines after
    // round 2. QUIZ-445 raised it to 42, the size of Agent Loops & Tools and
    // Context Files & Memory after round 3. QUIZ-446 raised it to 54, the size
    // of Agent Loops & Tools and Multi-Agent Coordination after round 4, and
    // QUIZ-447 to 66, where every category holds 66 or 67 of the 400.
    const QUESTIONS_PER_CATEGORY = 66;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = AGENTIC_CODING_CATEGORIES.filter(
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
        // QUIZ-437 deliberately left this out and QUIZ-442 adds it here, in the
        // same diff as the questions that make it pass. Six of 24 cells were
        // empty after the retag in QUIZ-436.
        const missing = AGENTIC_CODING_CATEGORIES.flatMap(category => {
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

describe('the balance between the four Agents & Tool Use tiers', () => {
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
