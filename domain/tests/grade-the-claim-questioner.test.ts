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
describe('grading a claim', () => {
    it('gives full credit for the grade the ledger gave', () => {
        const credit = creditFor('strong', 'strong');
        expect(credit).toBe(1);
    });

    it('gives half credit for a neighbour on the ladder', () => {
        const belowCredit = creditFor('moderate', 'strong');
        expect(belowCredit).toBe(0.5);
        const aboveCredit = creditFor('contested', 'folklore');
        expect(aboveCredit).toBe(0.5);
    });

    it('gives nothing for a grade two or more steps away', () => {
        const twoStepsCredit = creditFor('strong', 'contested');
        expect(twoStepsCredit).toBe(0);
        const threeStepsCredit = creditFor('strong', 'folklore');
        expect(threeStepsCredit).toBe(0);
    });

    it('runs the ladder from replicated evidence down to none at all', () => {
        expect(GRADE_LADDER).toEqual(['strong', 'moderate', 'contested', 'folklore']);
    });
});

describe('the claims offered for grading', () => {
    it('offers only grades the rubric allows a player to pick', () => {
        const offered = new Set(['strong', 'moderate', 'contested', 'folklore']);

        const questions = gradeQuestions();
        const grades = questions.map(question => {
            const [citation] = question.citations();
            return citation!.grade;
        });
        const outside = grades.filter(grade => {
            const isOffered = offered.has(grade);
            return !isOffered;
        });

        expect(outside).toEqual([]);
    });

    it('shows the claim itself as the setup, so the stem stays one sentence', () => {
        const question = gradeQuestions()[0]!;

        const setup = question.setup();
        const claim = question.citations()[0]!.claim;
        expect(setup).toBe(claim);
        const message = question.message();
        expect(message).toContain('How well does the evidence support');
    });

    it('names the grade and its boundary in the reveal', () => {
        const questions = gradeQuestions();
        const bounded = questions.find(question => {
            const [citation] = question.citations();
            return citation!.boundary;
        });

        const explanation = bounded!.explanation();
        expect(explanation).toContain('Graded');
        const boundary = bounded!.citations()[0]!.boundary;
        expect(explanation).toContain(boundary);
    });

    it('offers four different grades, one of them the right one', () => {
        const questions = gradeQuestions();
        const firstTwenty = questions.slice(0, 20);
        const slots = [0, 1, 2, 4];
        const gradesPerQuestion = firstTwenty.map(question => {
            const grades = slots.map(slot => question.answer(slot));
            const distinctGrades = new Set(grades);
            return distinctGrades.size;
        });

        expect(gradesPerQuestion).toEqual([4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]);
    });
});

describe('GradeTheClaimQuestioner', () => {
    it('asks about a claim with four grades to choose between', () => {
        const questioner = new GradeTheClaimQuestioner();

        const [stem, ...answers] = questioner.displayQuestionAndAnswers();

        expect(stem).toContain('How well does the evidence support');
        const shown = answers.slice(0, 4);
        const sortedShown = sortedCopy(shown, byCodeUnit);
        expect(sortedShown).toEqual([
            'Contested: the studies disagree',
            'Folklore: widely repeated, never shown',
            'Moderate: measured once or narrowly',
            'Strong: replicated, and the finding holds',
        ]);
        const blanks = answers.slice(4);
        expect(blanks).toEqual(['', '']);
    });

    it('scores the ledger grade as right wherever it landed', () => {
        const questioner = new GradeTheClaimQuestioner();
        questioner.displayQuestionAndAnswers();

        const ordering = questioner.getCurrentAnswerOrdering();
        const rightSlot = ordering.indexOf(2);

        const result = questioner.answer(rightSlot);
        expect(result).toEqual({ isCorrect: true, partialCredit: 1 });
    });

    it('gives a near miss partial credit rather than nothing', () => {
        const questioner = new GradeTheClaimQuestioner();

        // Some claim in the first ten has a neighbour among its options.
        const slots = [0, 1, 2, 3];
        const creditsPerQuestion = Array.from({ length: 10 }, () => {
            questioner.displayQuestionAndAnswers();
            const credits = slots.map(slot => {
                const outcome = questioner.answer(slot);
                return outcome.partialCredit;
            });
            return credits;
        });
        const credits = creditsPerQuestion.flat();

        expect(credits).toContain(0.5);
    });

    it('does not ask about the same area twice running while another area is left', () => {
        const questioner = new GradeTheClaimQuestioner();

        const areas = Array.from({ length: 10 }, () => {
            questioner.displayQuestionAndAnswers();
            const area = questioner.getCurrentCategory();
            return area;
        });

        const repeats = areas.filter((area, index) => area === areas[index - 1]);
        expect(repeats).toEqual([]);
    });

    it('reports the area as its category, so the statistics break down by area', () => {
        const questioner = new GradeTheClaimQuestioner();
        const [stem] = questioner.displayQuestionAndAnswers();

        // The stem names the area too: gradeQuestion in grade-the-claim-questioner.ts.
        const area = questioner.getCurrentCategory();
        const stemForArea = `How well does the evidence support this ${area} claim?`;
        expect(stem).toBe(stemForArea);
    });

    it('climbs nothing, and reports no personality', () => {
        const questioner = new GradeTheClaimQuestioner();

        const answerResult = questioner.onAnswerResult();
        expect(answerResult).toEqual({ resetCorrect: false, resetWrong: false });
        const personalityType = questioner.getPersonalityType();
        expect(personalityType).toBeUndefined();
        const personalityScores = questioner.getPersonalityScores();
        expect(personalityScores).toBeUndefined();
    });

    it('answers a blank question once the claims run out, rather than throwing', () => {
        const questioner = new GradeTheClaimQuestioner();
        const claimCount = gradeQuestions().length;
        drawTimes(questioner, claimCount);

        const blankQuestion = questioner.displayQuestionAndAnswers();
        expect(blankQuestion).toEqual(['', '', '', '', '', '', '']);
    });
});
