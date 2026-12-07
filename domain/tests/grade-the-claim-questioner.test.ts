import { describe, it, expect } from 'vitest';
import {
    GradeTheClaimQuestioner,
    gradeQuestions,
    creditFor,
    GRADE_LADDER,
} from '../src/questioners/grade-the-claim-questioner.js';
import { drawTimes } from './support/sittings.js';
import { byCodeUnit, sortedCopy } from './support/sorting.js';

/**
QUIZ-081. One claim, and the player says how well the evidence supports it.
The claims are the real ones from the ledgers, so these tests read the
generated data rather than a fixture.
*/
/**
GRADE_LABELS, src/questioners/grade-the-claim-questioner.ts:27-32.
*/
const GRADE_LABELS = [
    'Strong: replicated, and the finding holds',
    'Moderate: measured once or narrowly',
    'Contested: the studies disagree',
    'Folklore: widely repeated, never shown',
];

describe('grading a claim', () => {
    it('gives full credit for the grade the ledger gave', () => {
        expect(creditFor('strong', 'strong')).toBe(1);
    });

    it('gives half credit for a neighbour on the ladder', () => {
        expect(creditFor('moderate', 'strong')).toBe(0.5);
        expect(creditFor('contested', 'folklore')).toBe(0.5);
    });

    it('gives nothing for a grade two or more steps away', () => {
        expect(creditFor('strong', 'contested')).toBe(0);
        expect(creditFor('strong', 'folklore')).toBe(0);
    });

    it('runs the ladder from replicated evidence down to none at all', () => {
        expect(GRADE_LADDER).toEqual(['strong', 'moderate', 'contested', 'folklore']);
    });
});

describe('the claims offered for grading', () => {
    it('offers only grades the rubric allows a player to pick', () => {
        const offered = new Set(['strong', 'moderate', 'contested', 'folklore']);

        const grades = gradeQuestions().map(question => question.citations()[0]!.grade);
        const outside = grades.filter(grade => !offered.has(grade));

        expect(outside).toEqual([]);
    });

    it('shows the claim itself as the setup, so the stem stays one sentence', () => {
        const question = gradeQuestions()[0]!;

        expect(question.setup()).toBe(question.citations()[0]!.claim);
        expect(question.message()).toContain('How well does the evidence support');
    });

    it('names the grade and its boundary in the reveal', () => {
        const bounded = gradeQuestions().find(question => question.citations()[0]!.boundary);

        expect(bounded!.explanation()).toContain('Graded');
        expect(bounded!.explanation()).toContain(bounded!.citations()[0]!.boundary);
    });

    it('offers four different grades, one of them the right one', () => {
        const firstTwenty = gradeQuestions().slice(0, 20);
        const gradesPerQuestion = firstTwenty.map(question => {
            const grades = [0, 1, 2, 4].map(slot => question.answer(slot));
            return new Set(grades).size;
        });

        expect(gradesPerQuestion).toEqual(Array.from({ length: 20 }, () => 4));
    });
});

describe('GradeTheClaimQuestioner', () => {
    it('asks about a claim with four grades to choose between', () => {
        const questioner = new GradeTheClaimQuestioner();

        const [stem, ...answers] = questioner.displayQuestionAndAnswers();

        expect(stem).toContain('How well does the evidence support');
        const shown = answers.slice(0, 4);
        expect(sortedCopy(shown, byCodeUnit)).toEqual(sortedCopy(GRADE_LABELS, byCodeUnit));
        expect(answers.slice(4)).toEqual(['', '']);
    });

    it('scores the ledger grade as right wherever it landed', () => {
        const questioner = new GradeTheClaimQuestioner();
        questioner.displayQuestionAndAnswers();

        const rightSlot = questioner.getCurrentAnswerOrdering().indexOf(2);

        expect(questioner.answer(rightSlot)).toEqual({ isCorrect: true, partialCredit: 1 });
    });

    it('gives a near miss partial credit rather than nothing', () => {
        const questioner = new GradeTheClaimQuestioner();

        // Some claim in the first ten has a neighbour among its options.
        const credits = Array.from({ length: 10 }, () => {
            questioner.displayQuestionAndAnswers();
            return [0, 1, 2, 3].map(slot => questioner.answer(slot).partialCredit);
        }).flat();

        expect(credits).toContain(0.5);
    });

    it('does not ask about the same area twice running while another area is left', () => {
        const questioner = new GradeTheClaimQuestioner();

        const areas = Array.from({ length: 10 }, () => {
            questioner.displayQuestionAndAnswers();
            return questioner.getCurrentCategory();
        });

        const repeats = areas.filter((area, index) => area === areas[index - 1]);
        expect(repeats).toEqual([]);
    });

    it('reports the area as its category, so the statistics break down by area', () => {
        const questioner = new GradeTheClaimQuestioner();
        const [stem] = questioner.displayQuestionAndAnswers();

        // The stem names the area too: gradeQuestion in grade-the-claim-questioner.ts.
        expect(stem).toBe(`How well does the evidence support this ${questioner.getCurrentCategory()} claim?`);
    });

    it('climbs nothing, and reports no personality', () => {
        const questioner = new GradeTheClaimQuestioner();

        expect(questioner.onAnswerResult()).toEqual({ resetCorrect: false, resetWrong: false });
        expect(questioner.getPersonalityType()).toBeUndefined();
        expect(questioner.getPersonalityScores()).toBeUndefined();
    });

    it('answers a blank question once the claims run out, rather than throwing', () => {
        const questioner = new GradeTheClaimQuestioner();
        drawTimes(questioner, gradeQuestions().length);

        expect(questioner.displayQuestionAndAnswers()).toEqual(['', '', '', '', '', '', '']);
    });
});
