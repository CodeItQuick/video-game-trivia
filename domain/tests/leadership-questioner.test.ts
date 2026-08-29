import { describe, it, expect } from 'vitest';
import { LeadershipQuestioner } from '../src/leadership-questioner.js';

/** Answer index 3 is 'Mostly Agree' (+3); index 0 is 'Mostly Disagree' (-3). */
const MOSTLY_AGREE = 3;
const MOSTLY_DISAGREE = 0;

/** Runs a full sitting, answering every question with the same option. */
function sitting(questioner: LeadershipQuestioner, guess: number): string[] {
    const categories: string[] = [];
    for (let i = 0; i < questioner.totalQuestionsNeeded; i++) {
        questioner.displayQuestionAndAnswers();
        categories.push(questioner.getCurrentCategory());
        questioner.answer(guess);
    }
    return categories;
}

describe('LeadershipQuestioner', () => {
    it('asks 24 questions in a sitting', () => {
        expect(new LeadershipQuestioner().totalQuestionsNeeded).toBe(24);
    });

    it('never runs out of questions during a sitting', () => {
        const questioner = new LeadershipQuestioner();
        const categories = sitting(questioner, MOSTLY_AGREE);
        expect(categories).toHaveLength(24);
        expect(categories.every(category => category !== '')).toBe(true);
    });

    it('splits a sitting evenly across the four dimensions', () => {
        const questioner = new LeadershipQuestioner();
        const dimensionOf: Record<string, string> = {
            Directive: 'DF', Facilitative: 'DF',
            Analytical: 'AU', Intuitive: 'AU',
            'Task-Focused': 'TP', 'People-Focused': 'TP',
            Assertive: 'SC', Collaborative: 'SC',
        };

        const counts: Record<string, number> = { DF: 0, AU: 0, TP: 0, SC: 0 };
        for (const category of sitting(questioner, MOSTLY_AGREE)) {
            counts[dimensionOf[category] as string]++;
        }

        expect(counts).toEqual({ DF: 6, AU: 6, TP: 6, SC: 6 });
    });

    it('asks each pole of a dimension the same number of times', () => {
        const questioner = new LeadershipQuestioner();
        const counts: Record<string, number> = {};
        for (const category of sitting(questioner, MOSTLY_AGREE)) {
            counts[category] = (counts[category] ?? 0) + 1;
        }

        expect(counts).toEqual({
            Directive: 3, Facilitative: 3,
            Analytical: 3, Intuitive: 3,
            'Task-Focused': 3, 'People-Focused': 3,
            Assertive: 3, Collaborative: 3,
        });
    });

    it('cancels to zero on every dimension when the candidate agrees with everything', () => {
        // Each dimension asks both poles equally, and the poles carry opposite
        // signs, so uniform agreement is a genuinely undecided profile.
        const questioner = new LeadershipQuestioner();
        sitting(questioner, MOSTLY_AGREE);

        expect(questioner.getStyleScores()).toEqual({ DF: 0, AU: 0, TP: 0, SC: 0 });
    });

    it('scores the first pole positive and the second negative', () => {
        const questioner = new LeadershipQuestioner();
        questioner.displayQuestionAndAnswers();
        const pole = questioner.getCurrentCategory();
        questioner.answer(MOSTLY_AGREE);

        const scores = questioner.getStyleScores();
        expect(pole).toBe('Directive');
        expect(scores.DF).toBe(3);
    });

    it('reverses the sign when the candidate disagrees', () => {
        const questioner = new LeadershipQuestioner();
        questioner.displayQuestionAndAnswers();
        questioner.answer(MOSTLY_DISAGREE);

        expect(questioner.getStyleScores().DF).toBe(-3);
    });

    it('produces a four-letter style code, one letter per dimension', () => {
        const questioner = new LeadershipQuestioner();
        sitting(questioner, MOSTLY_AGREE);

        const style = questioner.calculateLeadershipStyle();
        expect(style).toHaveLength(4);
        expect(style[0]).toMatch(/[DF]/);
        expect(style[1]).toMatch(/[AU]/);
        expect(style[2]).toMatch(/[TP]/);
        expect(style[3]).toMatch(/[SC]/);
    });

    it('resolves a tied dimension to the first pole', () => {
        const questioner = new LeadershipQuestioner();
        sitting(questioner, MOSTLY_AGREE);

        expect(questioner.calculateLeadershipStyle()).toBe('DATS');
    });

    it('exposes the style and scores through the IQuestioner personality hooks', () => {
        const questioner = new LeadershipQuestioner();
        sitting(questioner, MOSTLY_AGREE);

        expect(questioner.getPersonalityType()).toBe(questioner.calculateLeadershipStyle());
        expect(questioner.getPersonalityScores()).toEqual(questioner.getStyleScores());
    });

    it('reports four answer options and leaves them in Likert order', () => {
        const questioner = new LeadershipQuestioner();
        const [, first, , , fourth] = questioner.displayQuestionAndAnswers();

        expect(questioner.getAnswerCount()).toBe(4);
        expect(first).toBe('Mostly Disagree');
        expect(fourth).toBe('Mostly Agree');
        expect(questioner.getCurrentAnswerOrdering()).toEqual([0, 1, 2, 3, 4, 5]);
    });

    it('never moves mmr, since a survey has no right answer', () => {
        const questioner = new LeadershipQuestioner();
        questioner.displayQuestionAndAnswers();

        expect(questioner.getCurrentQuestionMmr()).toBe(100);
        expect(questioner.onAnswerResult(5, 5)).toEqual({ resetCorrect: false, resetWrong: false });
    });
});
