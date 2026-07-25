import { describe, it, expect } from 'vitest';
import { drawThreePerFactor, interleaveByFactor, WorkStyleQuestioner } from '../src/work-style-questioner.js';
import { workStyleBank } from '../src/work_style_questions/index.js';
import { WORK_STYLE_FACTORS, WORK_STYLE_FACTOR_LABELS } from '../src/work_style_questions/work-style-question.js';

describe('drawThreePerFactor', () => {
    it('draws exactly 27 questions', () => {
        expect(drawThreePerFactor(workStyleBank)).toHaveLength(27);
    });

    it('draws exactly 3 from each of the nine factors', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        for (const factor of WORK_STYLE_FACTORS) {
            const count = drawn.filter(q => q.factor === factor).length;
            expect(count, `factor ${factor}`).toBe(3);
        }
    });

    it('never repeats a question within a draw', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        const texts = drawn.map(q => q.question);
        expect(new Set(texts).size).toBe(27);
    });

    it('draws only questions that exist in the bank', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        const bankTexts = new Set(workStyleBank.map(q => q.question));
        for (const question of drawn) {
            expect(bankTexts.has(question.question)).toBe(true);
        }
    });

    it('leaves the bank untouched', () => {
        const before = workStyleBank.length;
        drawThreePerFactor(workStyleBank);
        expect(workStyleBank).toHaveLength(before);
    });

    it('varies the draw across calls', () => {
        // Communication has 15 questions; 20 draws landing on an identical
        // trio every time would mean the shuffle is not working.
        const signatures = new Set<string>();
        for (let i = 0; i < 20; i++) {
            const drawn = drawThreePerFactor(workStyleBank);
            signatures.add(
                drawn.filter(q => q.factor === 'communication').map(q => q.question).sort().join('|')
            );
        }
        expect(signatures.size).toBeGreaterThan(1);
    });
});
describe('interleaveByFactor', () => {
    it('preserves all 27 drawn questions', () => {
        const drawn = drawThreePerFactor(workStyleBank);
        const ordered = interleaveByFactor(drawn);
        expect(ordered).toHaveLength(27);
        expect(new Set(ordered.map(q => q.question)).size).toBe(27);
    });

    it('puts all nine factors in each window of nine', () => {
        const ordered = interleaveByFactor(drawThreePerFactor(workStyleBank));
        for (const start of [0, 9, 18]) {
            const window = ordered.slice(start, start + 9);
            expect(new Set(window.map(q => q.factor)).size, `window at ${start}`).toBe(9);
        }
    });

    it('never places two questions of the same factor back to back', () => {
        // Run repeatedly: the round boundary is the only place a collision can
        // occur, and the factor order is reshuffled each round.
        for (let attempt = 0; attempt < 50; attempt++) {
            const ordered = interleaveByFactor(drawThreePerFactor(workStyleBank));
            for (let i = 1; i < ordered.length; i++) {
                expect(ordered[i]?.factor, `attempt ${attempt}, index ${i}`).not.toBe(ordered[i - 1]?.factor);
            }
        }
    });
});

describe('WorkStyleQuestioner', () => {
    it('needs 27 questions to complete a sitting', () => {
        expect(new WorkStyleQuestioner().totalQuestionsNeeded).toBe(27);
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

    it('serves 27 distinct questions then runs dry', () => {
        const questioner = new WorkStyleQuestioner();
        const texts: string[] = [];
        for (let i = 0; i < 27; i++) {
            texts.push(questioner.displayQuestionAndAnswers()[0] as string);
        }
        expect(new Set(texts).size).toBe(27);
        expect(questioner.displayQuestionAndAnswers()[0]).toBe('');
    });

    it('keeps the drawn set fixed across the sitting', () => {
        const questioner = new WorkStyleQuestioner();
        const first = questioner.displayQuestionAndAnswers()[0];
        const second = questioner.displayQuestionAndAnswers()[0];
        expect(first).not.toBe(second);
        expect(questioner.getDrawnQuestionTexts()).toHaveLength(27);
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
        // a weight of 6 would push a factor past its 15-point maximum.
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(questioner.isCurrentQuestionReverseScored() ? 0 : 5);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(100);
        }
    });

    it('clamps a negative guess instead of under-scoring', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(questioner.isCurrentQuestionReverseScored() ? 4 : -1);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(0);
        }
    });

    it('scores every factor at 100 when all answers favour the factor', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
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
        for (let i = 0; i < 27; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(questioner.isCurrentQuestionReverseScored() ? 4 : 0);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(0);
        }
    });

    it('scores a neutral sitting at 50 on every factor', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(2);
        }
        for (const score of Object.values(questioner.getPersonalityScores() as Record<string, number>)) {
            expect(score).toBe(50);
        }
    });

    it('reports all nine factors in the profile', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
            questioner.displayQuestionAndAnswers();
            questioner.answer(2);
        }
        const scores = questioner.getPersonalityScores() as Record<string, number>;
        expect(Object.keys(scores).sort()).toEqual([...WORK_STYLE_FACTORS].sort());
    });

    it('names the strongest factor as the personality type', () => {
        const questioner = new WorkStyleQuestioner();
        for (let i = 0; i < 27; i++) {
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

    it('draws a different question set for each new sitting', () => {
        const first = new WorkStyleQuestioner().getDrawnQuestionTexts().join('|');
        const second = new WorkStyleQuestioner().getDrawnQuestionTexts().join('|');
        expect(first).not.toBe(second);
    });
});
