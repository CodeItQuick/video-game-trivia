import type { IQuestioner } from '../../src/questioner-interface.js';
import type { WorkStyleQuestioner } from '../../src/work-style-questioner.js';
import { WORK_STYLE_FACTORS } from '../../src/work_style_questions/work-style-question.js';

/**
 * Driving a questioner through a sitting.
 *
 * Nothing here asserts. These play questions and report what was shown or
 * scored; what those values should be is the spec file's business.
 */

/** Chooses an answer index for whatever question the questioner is showing. */
export type AnswerStrategy<Q> = (questioner: Q) => number;

/** Plays `count` questions, always answering the same index. */
export function playAnswering(questioner: IQuestioner, count: number, answerIndex: number): void {
    for (let asked = 0; asked < count; asked++) {
        questioner.displayQuestionAndAnswers();
        questioner.answer(answerIndex);
    }
}

/** Plays `count` questions, returning the category shown for each. */
export function categoriesOver(questioner: IQuestioner, count: number): string[] {
    const categories: string[] = [];

    for (let asked = 0; asked < count; asked++) {
        questioner.displayQuestionAndAnswers();
        categories.push(questioner.displayCategory());
    }
    return categories;
}

const MBTI_PAIRS: ReadonlyArray<[string, string, string]> = [
    ['Extraversion', 'Introversion', 'E/I'],
    ['Sensing', 'Intuition', 'S/N'],
    ['Thinking', 'Feeling', 'T/F'],
    ['Judging', 'Perceiving', 'J/P'],
];

/** The dimension pair a displayed MBTI category belongs to. */
export function mbtiDimensionPair(category: string): string {
    const pair = MBTI_PAIRS.find(([one, other]) => category.includes(one) || category.includes(other));
    return pair ? pair[2] : 'unknown';
}

// ── Work Style ────────────────────────────────────────────────────────────

const SITTING = 99;

/** Every factor a sitting scores, all at the same value. */
export function everyFactorAt(score: number): Record<string, number> {
    return Object.fromEntries(WORK_STYLE_FACTORS.map(factor => [factor, score]));
}

/** Plays a whole work-style sitting, returning the question text shown each time. */
export function playSitting(
    questioner: WorkStyleQuestioner,
    chooseAnswer: AnswerStrategy<WorkStyleQuestioner>,
): string[] {
    const shown: string[] = [];

    for (let asked = 0; asked < SITTING; asked++) {
        shown.push(questioner.displayQuestionAndAnswers()[0] as string);
        questioner.answer(chooseAnswer(questioner));
    }
    return shown;
}

// A reverse-scored item inverts, so "favour" and "oppose" mean opposite ends of
// the scale depending on the item.
export const favourTheFactor: AnswerStrategy<WorkStyleQuestioner> =
    q => (q.isCurrentQuestionReverseScored() ? 0 : 4);
export const opposeTheFactor: AnswerStrategy<WorkStyleQuestioner> =
    q => (q.isCurrentQuestionReverseScored() ? 4 : 0);
export const neutral: AnswerStrategy<WorkStyleQuestioner> = () => 2;
export const aboveTheScale: AnswerStrategy<WorkStyleQuestioner> =
    q => (q.isCurrentQuestionReverseScored() ? 0 : 5);
export const belowTheScale: AnswerStrategy<WorkStyleQuestioner> =
    q => (q.isCurrentQuestionReverseScored() ? 4 : -1);
export const favourPatienceOnly: AnswerStrategy<WorkStyleQuestioner> =
    q => (q.getCurrentFactor() === 'patience' ? favourTheFactor(q) : opposeTheFactor(q));
