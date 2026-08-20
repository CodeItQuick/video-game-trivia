import { describe, it, expect } from 'vitest';
import { interleaveByFactor, WorkStyleQuestioner } from '../src/work-style-questioner.js';
import { workStyleBank } from '../src/work_style_questions/index.js';
import { WORK_STYLE_FACTORS, WORK_STYLE_FACTOR_LABELS } from '../src/work_style_questions/work-style-question.js';

describe('interleaveByFactor', () => {
    it('preserves all 99 bank questions', () => {
        const ordered = interleaveByFactor(workStyleBank);
        expect(ordered).toHaveLength(99);
        expect(new Set(ordered.map(q => q.question)).size).toBe(99);
    });

    it('orders only questions that exist in the bank', () => {
        const bankTexts = new Set(workStyleBank.map(q => q.question));
        for (const question of interleaveByFactor(workStyleBank)) {
            expect(bankTexts.has(question.question)).toBe(true);
        }
    });

    it('leaves the bank untouched', () => {
        const before = workStyleBank.map(q => q.question).join('|');
        interleaveByFactor(workStyleBank);
        expect(workStyleBank.map(q => q.question).join('|')).toBe(before);
    });

    it('puts all nine factors in each window of nine', () => {
        const ordered = interleaveByFactor(workStyleBank);
        for (let start = 0; start < ordered.length; start += 9) {
            const window = ordered.slice(start, start + 9);
            expect(new Set(window.map(q => q.factor)).size, `window at ${start}`).toBe(9);
        }
    });

    it('never places two questions of the same factor back to back', () => {
        // Run repeatedly: the round boundary is the only place a collision can
        // occur, and the factor order is reshuffled each round.
        for (let attempt = 0; attempt < 50; attempt++) {
            const ordered = interleaveByFactor(workStyleBank);
            for (let i = 1; i < ordered.length; i++) {
                expect(ordered[i]?.factor, `attempt ${attempt}, index ${i}`).not.toBe(ordered[i - 1]?.factor);
            }
        }
    });

    it('varies the order across calls', () => {
        const signatures = new Set<string>();
        for (let i = 0; i < 20; i++) {
            signatures.add(interleaveByFactor(workStyleBank).map(q => q.question).join('|'));
        }
        expect(signatures.size).toBeGreaterThan(1);
    });
});

describe('WorkStyleQuestioner', () => {
    it('needs 99 questions to complete a sitting', () => {
        expect(new WorkStyleQuestioner().totalQuestionsNeeded).toBe(99);
    });

    it('offers five Likert choices', () => {
        const questioner = new WorkStyleQuestioner();
        expect(questioner.getAnswerCount()).toBe(5);
        const displayed = questioner.displayQuestionAndAnswers();
        expect(displayed).toHaveLength(7);
        expect(displayed[1]).toBe('Strongly Disagree');
        expect(displayed[5]).toBe('Strongly Agree');
        expect(displayed[6]).toBe('');
    });

    it('serves 99 distinct questions then runs dry', () => {
        const questioner = new WorkStyleQuestioner();
        const texts: string[] = [];
        for (let i = 0; i < 99; i++) {
            texts.push(questioner.displayQuestionAndAnswers()[0] as string);
        }
        expect(new Set(texts).size).toBe(99);
        expect(questioner.displayQuestionAndAnswers()[0]).toBe('');
    });

    it('keeps the question order fixed across the sitting', () => {
        const questioner = new WorkStyleQuestioner();
        const first = questioner.displayQuestionAndAnswers()[0];
        const second = questioner.displayQuestionAndAnswers()[0];
        expect(first).not.toBe(second);
        expect(questioner.getDrawnQuestionTexts()).toHaveLength(99);
        expect(questioner.getDrawnQuestionTexts()[0]).toBe(first);
        expect(questioner.getDrawnQuestionTexts()[1]).toBe(second);
    });

    it('awards no MMR and never marks an answer correct', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();
        const result = questioner.answer(4);
        expect(result.isCorrect).toBe(false);
        expect(result.partialCredit).toBe(1);
        expect(questioner.getCurrentQuestionMmr()).toBe(0);
    });

    it('never returns zero partial credit, so every answer advances the game', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();
        expect(questioner.answer(0).partialCredit).toBeGreaterThan(0);
    });

    it('orders exactly five answer indices, 0 through 4', () => {
        expect(new WorkStyleQuestioner().getCurrentAnswerOrdering()).toEqual([0, 1, 2, 3, 4]);
    });

    it('clamps a guess beyond the five-point scale instead of over-scoring', () => {
        // Upstream validation allows indices up to 5 for six-answer quizzes;
        // a weight of 6 would push a factor past its 55-point maximum.
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 99; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(questioner.isCurrentQuestionReverseScored() ? 0 : 5);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(100);
        }
    });

    it('clamps a negative guess instead of under-scoring', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 99; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(questioner.isCurrentQuestionReverseScored() ? 4 : -1);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(0);
        }
    });

    it('scores every factor at 100 when all answers favour the factor', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 99; i++) {
            const displayed = questioner.displayQuestionAndAnswers();
            // Strongly Agree on a normal item, Strongly Disagree on a reversed one.
            questioner.answer(questioner.isCurrentQuestionReverseScored() ? 0 : 4);
            expect(displayed[0]).not.toBe('');
        }
        const scores = questioner.getPersonalityScores();
        expect(scores).not.toBeNull();
        for (const [factor, score] of Object.entries(scores as Record<string, number>)) {
            expect(score, `factor ${factor}`).toBe(100);
        }
    });

    it('scores every factor at 0 when all answers oppose the factor', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 99; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(questioner.isCurrentQuestionReverseScored() ? 4 : 0);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(0);
        }
    });

    it('scores a neutral sitting at 50 on every factor', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 99; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(2);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(50);
        }
    });

    it('reports all nine factors in the profile', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 99; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(2);
        }
        const scores = questioner.getPersonalityScores() as Record<string, number>;
        expect(Object.keys(scores).sort()).toEqual([...WORK_STYLE_FACTORS].sort());
    });

    it('names the strongest factor as the personality type', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 99; i++) {
            questioner.displayQuestionAndAnswers();
            const favoursPatience = questioner.getCurrentFactor() === 'patience';
            const reversed = questioner.isCurrentQuestionReverseScored();
            if (favoursPatience) {
                questioner.answer(reversed ? 0 : 4);
            } else {
                questioner.answer(reversed ? 4 : 0);
            }
        }
        expect(questioner.getPersonalityType()).toBe(WORK_STYLE_FACTOR_LABELS['patience']);
    });

    it('reports the current factor label as the statistics category', () => {
        const questioner = new WorkStyleQuestioner();
        questioner.displayQuestionAndAnswers();
        const factor = questioner.getCurrentFactor();
        expect(factor).toBeDefined();
        expect(questioner.getCurrentCategory()).toBe(WORK_STYLE_FACTOR_LABELS[factor!]);
        expect(questioner.displayCategory()).toContain('Work Style');
        expect(questioner.getCurrentQuestionTags()).toEqual([factor]);
    });

    it('asks the same questions every sitting, in a different order', () => {
        const first = new WorkStyleQuestioner().getDrawnQuestionTexts();
        const second = new WorkStyleQuestioner().getDrawnQuestionTexts();
        expect(first.join('|')).not.toBe(second.join('|'));
        expect([...first].sort()).toEqual([...second].sort());
    });
});