import { describe, it, expect } from 'vitest';
import securityAnalystQuestions from '../src/security_questions/security_analyst.js';
import penetrationTesterQuestions from '../src/security_questions/penetration_tester.js';
import securityEngineerQuestions from '../src/security_questions/security_engineer.js';
import cisoQuestions from '../src/security_questions/ciso.js';
import { SECURITY_CATEGORIES } from '../src/security_questions/security-categories.js';

/**
 * QUIZ-283. The security bank is the eighth one grouped into subcategories
 * worth choosing between, and the topic picker reads the first tag of every
 * question. A question tagged outside the vocabulary is a topic nobody can
 * pick, so it fails here rather than going quietly missing from the picker.
 */
const bank = [
    ...securityAnalystQuestions,
    ...penetrationTesterQuestions,
    ...securityEngineerQuestions,
    ...cisoQuestions,
];

const categoryOf = (question: { tags: string[] }): string => question.tags[0];

// The rung order `SecurityQuestioner` passes to `TieredQuestioner`, which is
// easy, medium, hard, extreme. The file names are the rung names here.
const tiersByName = {
    security_analyst: securityAnalystQuestions,
    penetration_tester: penetrationTesterQuestions,
    security_engineer: securityEngineerQuestions,
    ciso: cisoQuestions,
};

describe('the security bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        expect(wrong.map(question => question.question)).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => !SECURITY_CATEGORIES.includes(categoryOf(question) as never),
        );

        expect(unknown.map(question => question.question)).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => SECURITY_CATEGORIES.includes(question.tags[1] as never),
        );

        expect(misplaced.map(question => question.question)).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const used = new Set(bank.map(categoryOf));

        expect([...SECURITY_CATEGORIES].filter(category => !used.has(category))).toEqual([]);
    });
});

describe('the floor under each security category', () => {
    // Ratcheted by each step of E23 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-283 filed it at 6, which was
    // the whole of Passwords & Authentication after the retag, and QUIZ-290
    // raised it to 18 with round 1, and QUIZ-292 to 30 with round 2, QUIZ-293 to 42 with round 3, QUIZ-294 to 54 with round 4, and QUIZ-295 to 66, where every category holds 66 to 67 of the 400.
    const QUESTIONS_PER_CATEGORY = 66;

    const countIn = (questions: { tags: string[] }[], category: string): number =>
        questions.filter(question => categoryOf(question) === category).length;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = SECURITY_CATEGORIES.filter(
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
        // QUIZ-283 deliberately left this out and QUIZ-290 adds it here, in the
        // same diff as the questions that make it pass. Eight of 24 cells were
        // empty after the retag.
        const missing = SECURITY_CATEGORIES.flatMap(category =>
            Object.entries(tiersByName)
                .filter(([, questions]) => countIn(questions, category) === 0)
                .map(([tier]) => `${category} is missing from ${tier}`),
        );

        expect(missing).toEqual([]);
    });
});

describe('the balance between the four security tiers', () => {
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
