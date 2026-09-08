import { describe, it, expect } from 'vitest';
import architectQuestions from '../src/system_design_questions/architect.js';
import principalQuestions from '../src/system_design_questions/principal.js';
import staffQuestions from '../src/system_design_questions/staff.js';
import distinguishedQuestions from '../src/system_design_questions/distinguished.js';
import { SYSTEM_DESIGN_CATEGORIES } from '../src/system_design_questions/system-design-categories.js';

/**
 * QUIZ-178. The architecture bank is the second one grouped into subcategories
 * worth choosing between, and the topic picker reads the first tag of every
 * question. A question tagged outside the vocabulary is a topic nobody can
 * pick, so it fails here rather than going quietly missing from the picker.
 */
const bank = [
    ...architectQuestions,
    ...principalQuestions,
    ...staffQuestions,
    ...distinguishedQuestions,
];

const categoryOf = (question: { tags: string[] }): string => question.tags[0];

// The rung order `SystemDesignQuestioner` passes to `TieredQuestioner`, which
// is easy, medium, hard, extreme. It is not the order the files are named in.
const tiersByName = {
    architect: architectQuestions,
    principal: principalQuestions,
    staff: staffQuestions,
    distinguished: distinguishedQuestions,
};

describe('the System Design bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        expect(wrong.map(question => question.question)).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => !SYSTEM_DESIGN_CATEGORIES.includes(categoryOf(question) as never),
        );

        expect(unknown.map(question => question.question)).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => SYSTEM_DESIGN_CATEGORIES.includes(question.tags[1] as never),
        );

        expect(misplaced.map(question => question.question)).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const used = new Set(bank.map(categoryOf));

        expect([...SYSTEM_DESIGN_CATEGORIES].filter(category => !used.has(category))).toEqual([]);
    });
});

/**
 * QUIZ-179. The depth each round of E17 buys cannot be quietly spent later, so
 * the floor ratchets to what the last round achieved. It is asserted here
 * rather than left to the picker, because QUIZ-158 would hide the breakage by
 * offering the category as unpickable instead of failing.
 *
 * The no-empty-cell rule is deliberately not here. Six of the twenty
 * category-by-tier cells are empty today and only round 1 fills them, so a
 * guard filed now would leave the suite red until QUIZ-183 lands. It ships in
 * that diff instead. A guard ships before the growth when it is already true,
 * and inside the change when it is not.
 */
describe('the floor under each System Design category', () => {
    // Ratcheted by each round of E17. Scaling & Resource Cost is the thinnest
    // today at five, which is the whole of its keyable evidence.
    const QUESTIONS_PER_CATEGORY = 5;

    const countIn = (questions: { tags: string[] }[], category: string): number =>
        questions.filter(question => categoryOf(question) === category).length;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = SYSTEM_DESIGN_CATEGORIES.filter(
            category => countIn(bank, category) < QUESTIONS_PER_CATEGORY,
        );

        expect(short).toEqual([]);
    });
});

/**
 * QUIZ-179, following QUIZ-166. `TieredQuestioner.poolToDrawFrom` picks a tier
 * uniformly and then a question uniformly inside it, so exposure is per tier
 * and not per question. The tiers hold ten each today and that is what keeps
 * the draw even. Let one reach 100 while another stays at 30 and every question
 * in the small tier becomes more than three times likelier to be asked, which
 * quietly turns the tier a player is rated into a different quiz.
 *
 * This guards the bank as it stands and fails loudly if a round skews it.
 */
describe('the balance between the four System Design tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
    const TOLERANCE = 1.1;

    it('keeps the largest tier within a tenth of the smallest', () => {
        const sizes = Object.entries(tiersByName)
            .map(([name, questions]) => [name, questions.length] as const);
        const smallest = Math.min(...sizes.map(([, size]) => size));

        const runaway = sizes.filter(([, size]) => size > smallest * TOLERANCE);

        expect(runaway).toEqual([]);
    });
});
