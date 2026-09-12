import { describe, it, expect } from 'vitest';
import rookieQuestions from '../src/devops_questions/rookie.js';
import sreQuestions from '../src/devops_questions/sre.js';
import platformQuestions from '../src/devops_questions/platform.js';
import staffQuestions from '../src/devops_questions/staff.js';
import { DEVOPS_CATEGORIES } from '../src/devops_questions/devops-categories.js';

/**
 * QUIZ-230. The DevOps bank is the fifth one grouped into subcategories worth
 * choosing between, and the topic picker reads the first tag of every question.
 * A question tagged outside the vocabulary is a topic nobody can pick, so it
 * fails here rather than going quietly missing from the picker.
 */
const bank = [
    ...rookieQuestions,
    ...sreQuestions,
    ...platformQuestions,
    ...staffQuestions,
];

const categoryOf = (question: { tags: string[] }): string => question.tags[0];

// The rung order `DevOpsQuestioner` passes to `TieredQuestioner`, which is easy,
// medium, hard, extreme. Here the file names happen to match the rung names,
// which is not true of every bank — `staff.ts` is architecture's third rung.
const tiersByName = {
    rookie: rookieQuestions,
    sre: sreQuestions,
    platform: platformQuestions,
    staff: staffQuestions,
};

describe('the DevOps bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        expect(wrong.map(question => question.question)).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => !DEVOPS_CATEGORIES.includes(categoryOf(question) as never),
        );

        expect(unknown.map(question => question.question)).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => DEVOPS_CATEGORIES.includes(question.tags[1] as never),
        );

        expect(misplaced.map(question => question.question)).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const used = new Set(bank.map(categoryOf));

        expect([...DEVOPS_CATEGORIES].filter(category => !used.has(category))).toEqual([]);
    });
});

describe('the floor under each DevOps category', () => {
    // Ratcheted by each step of E20 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-230 filed it at 2, which was the
    // whole of Branching, Merging & Feature Flags after the retag. QUIZ-239
    // raised it to 4 by rewriting the fourteen strays, QUIZ-240 to 21, QUIZ-242 to 35,
    // QUIZ-243 to 48, QUIZ-244 to 63, and QUIZ-245 to 80,
    // where every category holds exactly a fifth of the bank.
    const QUESTIONS_PER_CATEGORY = 80;

    const countIn = (questions: { tags: string[] }[], category: string): number =>
        questions.filter(question => categoryOf(question) === category).length;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = DEVOPS_CATEGORIES.filter(
            category => countIn(bank, category) < QUESTIONS_PER_CATEGORY,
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
        // QUIZ-230 deliberately left this out and QUIZ-240 adds it here, in the
        // same diff as the questions that make it pass. Seven of twenty cells
        // were empty after the retag and two after QUIZ-239.
        const missing = DEVOPS_CATEGORIES.flatMap(category =>
            Object.entries(tiersByName)
                .filter(([, questions]) => countIn(questions, category) === 0)
                .map(([tier]) => `${category} is missing from ${tier}`),
        );

        expect(missing).toEqual([]);
    });
});

describe('the balance between the four DevOps tiers', () => {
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
