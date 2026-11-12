import { describe, it, expect } from 'vitest';
import juniorQuestions from '../src/agent_specs_questions/junior.js';
import midQuestions from '../src/agent_specs_questions/mid.js';
import seniorQuestions from '../src/agent_specs_questions/senior.js';
import staffQuestions from '../src/agent_specs_questions/staff.js';
import { AGENT_SPECS_CATEGORIES } from '../src/agent_specs_questions/agent-specs-categories.js';
import { categoryOf } from './support/categories.js';

/**
 * QUIZ-475. The Agent Specs & Planning bank is grouped into subcategories worth
 * choosing between, and the topic picker reads the first tag of every
 * question. A question tagged outside the vocabulary is a topic nobody can
 * pick, so it fails here rather than going quietly missing from the picker.
 */
const bank = [
    ...juniorQuestions,
    ...midQuestions,
    ...seniorQuestions,
    ...staffQuestions,
];

// The rung order `AgentSpecsQuestioner` passes to `TieredQuestioner`,
// which is easy, medium, hard, extreme. The file names are the rung names.
const tiersByName = {
    junior: juniorQuestions,
    mid: midQuestions,
    senior: seniorQuestions,
    staff: staffQuestions,
};

describe('the Agent Specs & Planning bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        expect(wrong.map(question => question.question)).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => !AGENT_SPECS_CATEGORIES.includes(categoryOf(question) as never),
        );

        expect(unknown.map(question => question.question)).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => AGENT_SPECS_CATEGORIES.includes(question.tags[1] as never),
        );

        expect(misplaced.map(question => question.question)).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const used = new Set(bank.map(categoryOf));

        expect([...AGENT_SPECS_CATEGORIES].filter(category => !used.has(category))).toEqual([]);
    });
});

describe('the floor under each Agent Specs & Planning category', () => {
    // Ratcheted by each step of E37 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-475 filed it at 3, which was
    // the whole of Drafting & Reviewing Specs after the retag. QUIZ-481 raised
    // it to 18, the size of Spec Content & Structure and Spec-Driven Workflow
    // after round 1. QUIZ-483 raised it to 30, the size of the same two lines
    // after round 2.
    // QUIZ-484 raised it to 42, the size of the same two lines after
    // round 3.
    // QUIZ-485 raised it to 54, the size of the same two lines after
    // round 4.
    // QUIZ-486 raised it to 66, where every category holds 66 or 67
    // of the 400.
    const QUESTIONS_PER_CATEGORY = 66;

    const countIn = (questions: { tags: string[] }[], category: string): number =>
        questions.filter(question => categoryOf(question) === category).length;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = AGENT_SPECS_CATEGORIES.filter(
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
        // QUIZ-475 deliberately left this out and QUIZ-481 adds it here, in the
        // same diff as the questions that make it pass. Five of 24 cells were
        // empty after the retag in QUIZ-474.
        const missing = AGENT_SPECS_CATEGORIES.flatMap(category =>
            Object.entries(tiersByName)
                .filter(([, questions]) => countIn(questions, category) === 0)
                .map(([tier]) => `${category} is missing from ${tier}`),
        );

        expect(missing).toEqual([]);
    });
});

describe('the balance between the four Agent Specs & Planning tiers', () => {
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
