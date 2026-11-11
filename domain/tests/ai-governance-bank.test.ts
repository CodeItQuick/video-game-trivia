import { describe, it, expect } from 'vitest';
import juniorQuestions from '../src/ai_governance_questions/junior.js';
import midQuestions from '../src/ai_governance_questions/mid.js';
import seniorQuestions from '../src/ai_governance_questions/senior.js';
import staffQuestions from '../src/ai_governance_questions/staff.js';
import { AI_GOVERNANCE_CATEGORIES } from '../src/ai_governance_questions/ai-governance-categories.js';
import { categoryOf } from './support/categories.js';

/**
 * QUIZ-424. The Responsible AI bank is grouped into subcategories worth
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

// The rung order `AIGovernanceQuestioner` passes to `TieredQuestioner`,
// which is easy, medium, hard, extreme. The file names are the rung names.
const tiersByName = {
    junior: juniorQuestions,
    mid: midQuestions,
    senior: seniorQuestions,
    staff: staffQuestions,
};

// QUIZ-423 drew Bias & Fairness on a probe of the literature, before any
// question carried it. Round 1, QUIZ-430, authors its first questions and
// empties this list in the same diff.
const NOT_YET_AUTHORED: readonly string[] = ['Bias & Fairness'];
const authoredCategories = AI_GOVERNANCE_CATEGORIES.filter(
    category => !NOT_YET_AUTHORED.includes(category),
);

describe('the Responsible AI bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        expect(wrong.map(question => question.question)).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => !AI_GOVERNANCE_CATEGORIES.includes(categoryOf(question) as never),
        );

        expect(unknown.map(question => question.question)).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => AI_GOVERNANCE_CATEGORIES.includes(question.tags[1] as never),
        );

        expect(misplaced.map(question => question.question)).toEqual([]);
    });

    it('leaves no authored category with nothing behind it', () => {
        const used = new Set(bank.map(categoryOf));

        expect(authoredCategories.filter(category => !used.has(category))).toEqual([]);
    });
});

describe('the floor under each Responsible AI category', () => {
    // Ratcheted by each step of E33 to what that step achieved, so the depth
    // bought cannot be quietly spent later. QUIZ-424 filed it at 8, the size
    // of Disclosure & Detection after the retag, over the four lines that
    // held questions then.
    const QUESTIONS_PER_CATEGORY = 8;

    const countIn = (questions: { tags: string[] }[], category: string): number =>
        questions.filter(question => categoryOf(question) === category).length;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every authored category', () => {
        const short = authoredCategories.filter(
            category => countIn(bank, category) < QUESTIONS_PER_CATEGORY,
        );

        expect(short).toEqual([]);
    });
});

describe('the balance between the four Responsible AI tiers', () => {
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
