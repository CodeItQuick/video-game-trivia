import { describe, it, expect } from 'vitest';
import onCallDeveloperQuestions from '../src/observability-questions/on-call-developer.js';
import serviceOwnerQuestions from '../src/observability-questions/service-owner.js';
import sreQuestions from '../src/observability-questions/sre.js';
import principalSreQuestions from '../src/observability-questions/principal-sre.js';
import { OBSERVABILITY_CATEGORIES } from '../src/observability-questions/observability-categories.js';
import { categoryOf, countIn } from './support/categories.js';

/**
QUIZ-193. The observability bank is the third one grouped into subcategories
worth choosing between, and the topic picker reads the first tag of every
question. A question tagged outside the vocabulary is a topic nobody can
pick, so it fails here rather than going quietly missing from the picker.
*/
const bank = [
    ...onCallDeveloperQuestions,
    ...serviceOwnerQuestions,
    ...sreQuestions,
    ...principalSreQuestions,
];

// The rung order `ObservabilityQuestioner` passes to `TieredQuestioner`, which
// is easy, medium, hard, extreme. Here the file names and the rung order agree,
// which is luck rather than convention: architecture's `staff.ts` is its third
// rung and not its second.
const tiersByName = {
    on_call_developer: onCallDeveloperQuestions,
    service_owner: serviceOwnerQuestions,
    sre: sreQuestions,
    principal_sre: principalSreQuestions,
};

describe('the Observability bank', () => {
    it('tags every question with exactly two tags', () => {
        const wrong = bank.filter(question => question.tags.length !== 2);

        const wrongQuestions = wrong.map(question => question.question);

        expect(wrongQuestions).toEqual([]);
    });

    it('opens every question with a known category', () => {
        const unknown = bank.filter(
            question => {
                const category = categoryOf(question);
                const isKnown = OBSERVABILITY_CATEGORIES.includes(category as never);

                return !isKnown;
            },
        );

        const unknownQuestions = unknown.map(question => question.question);

        expect(unknownQuestions).toEqual([]);
    });

    it('uses a category nowhere but the first tag', () => {
        const misplaced = bank.filter(
            question => {
                const isCategory = OBSERVABILITY_CATEGORIES.includes(question.tags[1] as never);

                return isCategory;
            },
        );

        const misplacedQuestions = misplaced.map(question => question.question);

        expect(misplacedQuestions).toEqual([]);
    });

    it('leaves no category with nothing behind it', () => {
        const categories = bank.map(question => categoryOf(question));
        const used = new Set(categories);

        const allCategories = [...OBSERVABILITY_CATEGORIES];
        const unused = allCategories.filter(category => {
            const isUsed = used.has(category);

            return !isUsed;
        });

        expect(unused).toEqual([]);
    });
});

/**
QUIZ-193. The depth each round of E18 buys cannot be quietly spent later, so
the floor ratchets to what the last round achieved. It is asserted here
rather than left to the picker, because QUIZ-158 would hide the breakage by
offering the category as unpickable instead of failing.

**The opening number is a measurement, not a target.** Nothing in E18 deletes
a question, so the floor as filed can only fire if somebody removes one. It
starts biting at round 1, when each round raises it: round 3 then cannot skip
a category that rounds 1 and 2 fed, which is the failure the E16 rounds
actually risked.

**The no-empty-cell rule arrived in QUIZ-201, not here.** Three of the
twenty-four cells were empty after QUIZ-192, so it shipped inside round 1 with
the questions that make it pass. A guard ships before the growth when it is
already true and inside the change when it is not, which is the rule QUIZ-166
taught E16 by breaking it.
*/
describe('the floor under each Observability category', () => {
    // Ratcheted by each round of E18 to what that round achieved. QUIZ-193 filed
    // it at four, which was Incident Response & Debugging as QUIZ-192 measured
    // it; QUIZ-201 took the thinnest to 16, QUIZ-202 to 28, QUIZ-203 to 40, QUIZ-204 to 52 and QUIZ-205 to 64.
    const QUESTIONS_PER_CATEGORY = 64;

    it('holds at least QUESTIONS_PER_CATEGORY questions in every category', () => {
        const short = OBSERVABILITY_CATEGORIES.filter(
            category => {
                const questionCount = countIn(bank, category);

                return questionCount < QUESTIONS_PER_CATEGORY;
            },
        );

        expect(short).toEqual([]);
    });

    it('places every category in all four tiers', () => {
        // QUIZ-201. A category missing a tier is a difficulty band wearing a
        // subject's name. `poolToDrawFrom` skips an empty tier rather than
        // failing, and a role-track sitting draws uniformly across the stocked
        // ones, so drafting such a category quietly changes which rungs the
        // player is rated on. CONTEXT.md forbids exactly that.
        const missing = OBSERVABILITY_CATEGORIES.flatMap(category => {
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

/**
QUIZ-193, following QUIZ-166 and QUIZ-179. `TieredQuestioner.poolToDrawFrom`
picks a tier uniformly and then a question uniformly inside it, so exposure is
per tier and not per question. The tiers hold ten each today and that is what
keeps the draw even. Let one reach 100 while another stays at 30 and every
question in the small tier becomes more than three times likelier to be asked,
which quietly turns the tier a player is rated into a different quiz.

This guards the bank as it stands and fails loudly if a round skews it.
*/
describe('the balance between the four Observability tiers', () => {
    // A tenth is wide enough for the odd extra question a category needs and
    // narrow enough that a tier cannot quietly run ahead of the others.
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
