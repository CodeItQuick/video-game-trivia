import { describe, it, expect } from 'vitest';
import { LeadershipQuestioner } from '../src/questioners/leadership-questioner.js';
import { MOSTLY_AGREE, MOSTLY_DISAGREE, questionsPerDimension, questionsPerPole, sitting, sittingFavouringSecondPoles } from "./support/leadership.js";

/**
The Directive score of a first answer. The first question of every sitting is
Directive, whose sign is positive, so the score is the raw weight.
*/
const leadershipScoreFor = (guess: number) => {
    const questioner = new LeadershipQuestioner();
    questioner.displayQuestionAndAnswers();
    questioner.answer(guess);
    const scores = questioner.getStyleScores();
    return scores.DF;
};

/**
The result of a first answer.
*/
const leadershipResultFor = (guess: number) => {
    const questioner = new LeadershipQuestioner();
    questioner.displayQuestionAndAnswers();
    const result = questioner.answer(guess);
    return result;
};

describe('LeadershipQuestioner', () => {
    it('asks 24 questions in a sitting', () => {
        const questioner = new LeadershipQuestioner();
        expect(questioner.totalQuestionsNeeded).toBe(24);
    });

    it('never runs out of questions during a sitting', () => {
        const questioner = new LeadershipQuestioner();
        const categories = sitting(questioner, MOSTLY_AGREE);
        expect(categories).toHaveLength(24);
        const blanks = categories.filter(category => category === '');
        expect(blanks).toEqual([]);
    });

    it('splits a sitting evenly across the four dimensions', () => {
        const questioner = new LeadershipQuestioner();
        const categories = sitting(questioner, MOSTLY_AGREE);

        const perDimension = questionsPerDimension(categories);
        expect(perDimension).toEqual({ DF: 6, AU: 6, TP: 6, SC: 6 });
    });

    it('asks each pole of a dimension the same number of times', () => {
        const questioner = new LeadershipQuestioner();
        const categories = sitting(questioner, MOSTLY_AGREE);

        const perPole = questionsPerPole(categories);
        expect(perPole).toEqual({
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

        const styleScores = questioner.getStyleScores();
        expect(styleScores).toEqual({ DF: 0, AU: 0, TP: 0, SC: 0 });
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

        const scores = questioner.getStyleScores();
        expect(scores.DF).toBe(-3);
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

        const leadershipStyle = questioner.calculateLeadershipStyle();
        expect(leadershipStyle).toBe('DATS');
    });

    it('exposes the style and scores through the IQuestioner personality hooks', () => {
        const questioner = new LeadershipQuestioner();
        sitting(questioner, MOSTLY_AGREE);

        const personalityType = questioner.getPersonalityType();
        const style = questioner.calculateLeadershipStyle();
        expect(personalityType).toBe(style);
        const personalityScores = questioner.getPersonalityScores();
        const styleScores = questioner.getStyleScores();
        expect(personalityScores).toEqual(styleScores);
    });

    it('reports four answer options and leaves them in Likert order', () => {
        const questioner = new LeadershipQuestioner();
        const displayed = questioner.displayQuestionAndAnswers();

        const answerCount = questioner.getAnswerCount();
        expect(answerCount).toBe(4);
        const currentAnswerOrdering = questioner.getCurrentAnswerOrdering();
        expect(currentAnswerOrdering).toEqual([0, 1, 2, 3, 4, 5]);

        // All four labels and both empty slots. Asserting only the endpoints
        // left the middle of the scale unchecked.
        const labels = displayed.slice(1);
        expect(labels).toEqual([
            'Mostly Disagree', 'Slightly Disagree', 'Slightly Agree', 'Mostly Agree', '', '',
        ]);
    });

    it('scores the four options on a symmetric scale', () => {
        const guesses = [0, 1, 2, 3];
        const scores = guesses.map(guess => leadershipScoreFor(guess));

        expect(scores).toEqual([-3, -1, 1, 3]);
    });

    it('raises partial credit with agreement, and calls the agreeing half correct', () => {
        const guesses = [0, 1, 2, 3];
        const results = guesses.map(guess => leadershipResultFor(guess));

        const credits = results.map(r => r.partialCredit);
        const verdicts = results.map(r => r.isCorrect);

        expect(credits).toEqual([0, 0.3333333333333333, 0.6666666666666666, 1]);
        expect(verdicts).toEqual([false, false, true, true]);
    });

    it('gives the second letter of every dimension when the candidate favours those poles', () => {
        // Every existing style-code test ends in a tie, because answering the
        // same way cancels each dimension out. This is the only test where the
        // four comparisons actually decide something.
        const questioner = new LeadershipQuestioner();
        sittingFavouringSecondPoles(questioner);

        const leadershipStyle = questioner.calculateLeadershipStyle();
        expect(leadershipStyle).toBe('FUPC');
        const styleScores = questioner.getStyleScores();
        expect(styleScores).toEqual({ DF: -18, AU: -18, TP: -18, SC: -18 });
    });

    it('never serves the same question twice', () => {
        const questioner = new LeadershipQuestioner();
        const stems = Array.from({ length: 24 }, () => {
            const shown = questioner.displayQuestionAndAnswers()[0];
            questioner.answer(MOSTLY_AGREE);
            return shown;
        });

        const distinctStems = new Set(stems);
        expect(distinctStems.size).toBe(24);
    });

    it('has questions left over after a sitting, and goes blank only when the bank is dry', () => {
        // The bank is 8 poles x 4 questions = 32, against a 24-question
        // sitting, so a sitting never exhausts it. That headroom is the reason
        // two candidates do not see the same 24 questions.
        const questioner = new LeadershipQuestioner();
        sitting(questioner, MOSTLY_AGREE);

        const nextStem = questioner.displayQuestionAndAnswers()[0];
        expect(nextStem).not.toBe('');

        // Drain the remaining seven, then the pools really are empty.
        Array.from({ length: 7 }, () => questioner.displayQuestionAndAnswers());
        const questionAndAnswers = questioner.displayQuestionAndAnswers();
        expect(questionAndAnswers).toEqual(['', '', '', '', '', '', '']);
    });

    it('reports no category, no tags and a default mmr before the first question', () => {
        const questioner = new LeadershipQuestioner();

        const currentCategory = questioner.getCurrentCategory();
        expect(currentCategory).toBe('');
        const currentQuestionTags = questioner.getCurrentQuestionTags();
        expect(currentQuestionTags).toEqual([]);
        const currentQuestionMmr = questioner.getCurrentQuestionMmr();
        expect(currentQuestionMmr).toBe(100);
        const category = questioner.displayCategory();
        expect(category).toBe('Leadership Question');
    });

    it('names the pole in the category once a question has been asked', () => {
        // Before the first question it is the generic label; the branch that
        // names the pole was reached by no test.
        const questioner = new LeadershipQuestioner();
        questioner.displayQuestionAndAnswers();

        const category = questioner.displayCategory();
        expect(category).toBe('Leadership: Directive');
    });

    it('hands back the question it displayed, which is what the game reads', () => {
        const questioner = new LeadershipQuestioner();
        const stem = questioner.displayQuestionAndAnswers()[0];

        const current = questioner.getCurrentQuestion();

        const currentStem = current?.message();
        expect(currentStem).toBe(stem);
    });

    it('draws randomly within a pole, so two candidates do not see the same questions', () => {
        // The first question of a sitting is always Directive, drawn from a
        // pool of four. Picking a fixed index would make every candidate's
        // first question identical.
        const firstStems = Array.from({ length: 20 }, () => {
            const fresh = new LeadershipQuestioner();
            const [stem] = fresh.displayQuestionAndAnswers();
            return stem;
        });

        const distinctFirstStems = new Set(firstStems);
        expect(distinctFirstStems.size).toBeGreaterThan(1);
    });

    it('scores nothing when an answer arrives before a question was asked', () => {
        // The guard on currentPole is reachable: without it the score lands
        // under an undefined key and every dimension reads NaN.
        const questioner = new LeadershipQuestioner();
        questioner.answer(MOSTLY_AGREE);

        const styleScores = questioner.getStyleScores();
        expect(styleScores).toEqual({ DF: 0, AU: 0, TP: 0, SC: 0 });
    });

    it('never moves mmr, since a survey has no right answer', () => {
        const questioner = new LeadershipQuestioner();
        questioner.displayQuestionAndAnswers();

        const currentQuestionMmr = questioner.getCurrentQuestionMmr();
        expect(currentQuestionMmr).toBe(100);
        const answerResult = questioner.onAnswerResult();
        expect(answerResult).toEqual({ resetCorrect: false, resetWrong: false });
    });
});
