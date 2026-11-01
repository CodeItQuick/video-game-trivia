import { describe, it, expect } from 'vitest';
import juniorQuestions from '../src/context_retrieval_questions/junior.js';
import midQuestions from '../src/context_retrieval_questions/mid.js';
import seniorQuestions from '../src/context_retrieval_questions/senior.js';
import staffQuestions from '../src/context_retrieval_questions/staff.js';
import { CONTEXT_RETRIEVAL_CATEGORIES } from '../src/context_retrieval_questions/context-retrieval-categories.js';

/**
 * QUIZ-359. The topic picker reads the first tag of every question. A question
 * tagged outside the vocabulary is a topic nobody can pick, so it fails here
 * rather than going quietly missing from the picker.
 */
const bank = [
    ...juniorQuestions,
    ...midQuestions,
    ...seniorQuestions,
    ...staffQuestions,
];

const categoryOf = (question: { tags: string[] }): string => question.tags[0];

// The rung order `ContextRetrievalQuestioner` passes to `TieredQuestioner`,
// which is easy, medium, hard, extreme. The file names are the rung names.
const tiersByName = {
    junior: juniorQuestions,
    mid: midQuestions,
    senior: seniorQuestions,
    staff: staffQuestions,
};

describe('the context & retrieval bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        expect(wrong.map(question => question.question)).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => !CONTEXT_RETRIEVAL_CATEGORIES.includes(categoryOf(question) as never),
        );

        expect(unknown.map(question => question.question)).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => CONTEXT_RETRIEVAL_CATEGORIES.includes(question.tags[1] as never),
        );

        expect(misplaced.map(question => question.question)).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const used = new Set(bank.map(categoryOf));

        expect([...CONTEXT_RETRIEVAL_CATEGORIES].filter(category => !used.has(category))).toEqual([]);
    });
});

describe('the floor under each context & retrieval category', () => {
    // Ratcheted by each step of E28 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-359 filed it at 2, which was
    // the whole of Chunking & Document Preparation after the retag, and
    // QUIZ-365 raised it to 14 with round 1, QUIZ-367 to 27 with round 2,
    // QUIZ-368 to 41 with round 3, QUIZ-369 to 54 with round 4, and QUIZ-370
    // to 66, where every category holds 66 or 67 of the 400.
    const QUESTIONS_PER_CATEGORY = 66;

    const countIn = (questions: { tags: string[] }[], category: string): number =>
        questions.filter(question => categoryOf(question) === category).length;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = CONTEXT_RETRIEVAL_CATEGORIES.filter(
            category => countIn(bank, category) < QUESTIONS_PER_CATEGORY,
        );

        expect(short).toEqual([]);
    });

    it('places every category in all four tiers', () => {
        // A category missing a tier is a difficulty band wearing a subject's
        // name. `poolToDrawFrom` skips an empty tier rather than failing, so
        // drafting such a category quietly changes which rungs the player is
        // rated on. CONTEXT.md forbids exactly that.
        //
        // QUIZ-359 deliberately left this out and QUIZ-365 adds it here, in the
        // same diff as the questions that make it pass. Four of 24 cells were
        // empty after the retag.
        const missing = CONTEXT_RETRIEVAL_CATEGORIES.flatMap(category =>
            Object.entries(tiersByName)
                .filter(([, questions]) => countIn(questions, category) === 0)
                .map(([tier]) => `${category} is missing from ${tier}`),
        );

        expect(missing).toEqual([]);
    });
});

describe('the balance between the four context & retrieval tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
    // `poolToDrawFrom` picks a tier uniformly and then a question inside it, so
    // exposure is per tier and not per question.
    const TOLERANCE = 1.1;

    it('keeps the largest tier within a tenth of the smallest', () => {
        const sizes = Object.entries(tiersByName)
            .map(([name, questions]) => [name, questions.length] as const);
        const smallest = Math.min(...sizes.map(([, size]) => size));

        const runaway = sizes.filter(([, size]) => size > smallest * TOLERANCE);

        expect(runaway).toEqual([]);
    });
});
