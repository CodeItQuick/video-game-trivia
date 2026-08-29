import { describe, it, expect } from 'vitest';
import { interleaveByFactor, WorkStyleQuestioner } from '../src/work-style-questioner.js';
import { workStyleBank } from '../src/work_style_questions/index.js';
import { WORK_STYLE_FACTORS, WORK_STYLE_FACTOR_LABELS } from '../src/work_style_questions/work-style-question.js';

const SITTING = 99;
const FACTORS = 9;
const WINDOWS = SITTING / FACTORS;

/** Every factor a sitting scores, all at the same value. */
function everyFactorAt(score: number): Record<string, number> {
    return Object.fromEntries(WORK_STYLE_FACTORS.map(factor => [factor, score]));
}

/** Distinct factors in each consecutive window of nine, in order. */
function factorsPerWindow(ordered: ReadonlyArray<{ factor: string }>): number[] {
    const counts: number[] = [];

    for (let start = 0; start < ordered.length; start += FACTORS) {
        counts.push(new Set(ordered.slice(start, start + FACTORS).map(q => q.factor)).size);
    }
    return counts;
}

/** Where a factor repeats back to back, as `index:factor`, across N orderings. */
function adjacentRepeatsAcross(attempts: number): string[] {
    const repeats: string[] = [];

    for (let attempt = 0; attempt < attempts; attempt++) {
        const ordered = interleaveByFactor(workStyleBank);
        for (let i = 1; i < ordered.length; i++) {
            const previous = ordered[i - 1]?.factor;
            const current = ordered[i]?.factor;
            repeats.push(...(current === previous ? [`attempt ${attempt}, index ${i}: ${current}`] : []));
        }
    }
    return repeats;
}

/** Distinct question orderings produced by N calls. */
function distinctOrderings(calls: number): number {
    const signatures = new Set<string>();

    for (let call = 0; call < calls; call++) {
        signatures.add(interleaveByFactor(workStyleBank).map(q => q.question).join('|'));
    }
    return signatures.size;
}

/** Chooses an answer index for whatever question the questioner is showing. */
type AnswerStrategy = (questioner: WorkStyleQuestioner) => number;

/** Plays a whole sitting, returning the question text shown each time. */
function playSitting(questioner: WorkStyleQuestioner, chooseAnswer: AnswerStrategy): string[] {
    const shown: string[] = [];

    for (let asked = 0; asked < SITTING; asked++) {
        shown.push(questioner.displayQuestionAndAnswers()[0] as string);
        questioner.answer(chooseAnswer(questioner));
    }
    return shown;
}

// Answer strategies. A reverse-scored item inverts, so "favour" and "oppose"
// mean opposite ends of the scale depending on the item.
const favourTheFactor: AnswerStrategy = q => (q.isCurrentQuestionReverseScored() ? 0 : 4);
const opposeTheFactor: AnswerStrategy = q => (q.isCurrentQuestionReverseScored() ? 4 : 0);
const neutral: AnswerStrategy = () => 2;
const aboveTheScale: AnswerStrategy = q => (q.isCurrentQuestionReverseScored() ? 0 : 5);
const belowTheScale: AnswerStrategy = q => (q.isCurrentQuestionReverseScored() ? 4 : -1);
const favourPatienceOnly: AnswerStrategy = q =>
    (q.getCurrentFactor() === 'patience' ? favourTheFactor(q) : opposeTheFactor(q));

describe('interleaveByFactor', () => {
    it('preserves all 99 bank questions', () => {
        const ordered = interleaveByFactor(workStyleBank);
        expect(ordered).toHaveLength(SITTING);
        expect(new Set(ordered.map(q => q.question)).size).toBe(SITTING);
    });

    it('orders only questions that exist in the bank', () => {
        const ordered = interleaveByFactor(workStyleBank);

        expect([...new Set(ordered.map(q => q.question))].sort())
            .toEqual([...new Set(workStyleBank.map(q => q.question))].sort());
    });

    it('leaves the bank untouched', () => {
        const before = workStyleBank.map(q => q.question).join('|');
        interleaveByFactor(workStyleBank);
        expect(workStyleBank.map(q => q.question).join('|')).toBe(before);
    });

    it('puts all nine factors in each window of nine', () => {
        expect(factorsPerWindow(interleaveByFactor(workStyleBank)))
            .toEqual(Array<number>(WINDOWS).fill(FACTORS));
    });

    it('never places two questions of the same factor back to back', () => {
        // Fifty orderings: the round boundary is the only place a collision can
        // occur, and the factor order is reshuffled each round.
        expect(adjacentRepeatsAcross(50)).toEqual([]);
    });

    it('varies the order across calls', () => {
        expect(distinctOrderings(20)).toBeGreaterThan(1);
    });
});

describe('WorkStyleQuestioner', () => {
    it('needs 99 questions to complete a sitting', () => {
        expect(new WorkStyleQuestioner().totalQuestionsNeeded).toBe(SITTING);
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
        const shown = playSitting(questioner, neutral);

        expect(new Set(shown).size).toBe(SITTING);
        expect(questioner.displayQuestionAndAnswers()[0]).toBe('');
    });

    it('shows a question every time until the sitting is complete', () => {
        expect(playSitting(new WorkStyleQuestioner(), favourTheFactor)).not.toContain('');
    });

    it('keeps the question order fixed across the sitting', () => {
        const questioner = new WorkStyleQuestioner();
        const first = questioner.displayQuestionAndAnswers()[0];
        const second = questioner.displayQuestionAndAnswers()[0];

        expect(first).not.toBe(second);
        expect(questioner.getDrawnQuestionTexts()).toHaveLength(SITTING);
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
        playSitting(questioner, aboveTheScale);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(100));
    });

    it('clamps a negative guess instead of under-scoring', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, belowTheScale);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(0));
    });

    it('scores every factor at 100 when all answers favour the factor', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, favourTheFactor);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(100));
    });

    it('scores every factor at 0 when all answers oppose the factor', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, opposeTheFactor);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(0));
    });

    it('scores a neutral sitting at 50 on every factor', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, neutral);

        expect(questioner.getPersonalityScores()).toEqual(everyFactorAt(50));
    });

    it('reports all nine factors in the profile', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, neutral);

        const scores = questioner.getPersonalityScores() as Record<string, number>;
        expect(Object.keys(scores).sort()).toEqual([...WORK_STYLE_FACTORS].sort());
    });

    it('names the strongest factor as the personality type', () => {
        const questioner = new WorkStyleQuestioner();
        playSitting(questioner, favourPatienceOnly);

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
