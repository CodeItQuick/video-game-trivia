import type { IQuestioner } from '../../src/questioners/questioner-interface.js';
import type { WorkStyleQuestioner } from '../../src/questioners/work-style-questioner.js';
import { WORK_STYLE_FACTORS } from '../../src/work-style-questions/work-style-question.js';

/**
Driving a questioner through a sitting.

Nothing here asserts. These play questions and report what was shown or
scored; what those values should be is the spec file's business.
*/

/**
Chooses an answer index for whatever question the questioner is showing.
*/
export type AnswerStrategy<Q> = (questioner: Q) => number;

/**
Plays `count` questions, always answering the same index.
*/
export function playAnswering(questioner: IQuestioner, count: number, answerIndex: number): void {
    for (let asked = 0; asked < count; asked++) {
        questioner.displayQuestionAndAnswers();
        questioner.answer(answerIndex);
    }
}

/**
Shows `count` questions without answering any, as a player who runs a bank dry.
*/
export function drawTimes(questioner: IQuestioner, count: number): void {
    for (let asked = 0; asked < count; asked++) {questioner.displayQuestionAndAnswers();}
}

/**
Plays `count` questions, returning the category shown for each.
*/
export function categoriesOver(questioner: IQuestioner, count: number): string[] {
    const categories: string[] = [];

    for (let asked = 0; asked < count; asked++) {
        questioner.displayQuestionAndAnswers();
        const category = questioner.displayCategory();
        categories.push(category);
    }
    return categories;
}

const MBTI_PAIRS: ReadonlyArray<[string, string, string]> = [
    ['Extraversion', 'Introversion', 'E/I'],
    ['Sensing', 'Intuition', 'S/N'],
    ['Thinking', 'Feeling', 'T/F'],
    ['Judging', 'Perceiving', 'J/P'],
];

/**
The dimension pair a displayed MBTI category belongs to.
*/
export function mbtiDimensionPair(category: string): string {
    const pair = MBTI_PAIRS.find(([one, other]) => {
        const isInPair = category.includes(one) || category.includes(other);
        return isInPair;
    });
    return pair ? pair[2] : 'unknown';
}

/**
Answer index 3 is 'Mostly Agree' (+3); index 0 is 'Mostly Disagree' (-3).
*/
export const MBTI_MOSTLY_AGREE = 3;
export const MBTI_MOSTLY_DISAGREE = 0;

/**
The pole of each MBTI pair that a negative score names.
*/
const MBTI_NEGATIVE_POLES = new Set(['Introversion', 'Sensing', 'Feeling', 'Perceiving']);

/**
A sitting that agrees only with the negative pole of every dimension.

Answering uniformly cancels each dimension out, because both poles are asked
equally — so no uniform sitting can show that the four comparisons in
`calculateMBTIType` read the sign at all.
*/
export function mbtiSittingFavouringNegativePoles(questioner: {
    totalQuestionsNeeded: number;
    displayQuestionAndAnswers(ordering?: number): unknown;
    getCurrentCategory(): string;
    answer(guess: number): unknown;
}): void {
    for (let asked = 0; asked < questioner.totalQuestionsNeeded; asked++) {
        questioner.displayQuestionAndAnswers(0);
        const pole = questioner.getCurrentCategory();
        const choice = MBTI_NEGATIVE_POLES.has(pole) ? MBTI_MOSTLY_AGREE : MBTI_MOSTLY_DISAGREE;
        questioner.answer(choice);
    }
}

/**
Plays a sitting, returning the stem shown each time.
*/
export function mbtiStems(questioner: {
    totalQuestionsNeeded: number;
    displayQuestionAndAnswers(ordering?: number): (string | undefined)[];
    answer(guess: number): unknown;
}, count: number): string[] {
    const stems = Array.from({ length: count }, () => {
        const shown = questioner.displayQuestionAndAnswers(0)[0] as string;
        questioner.answer(MBTI_MOSTLY_AGREE);
        return shown;
    });
    return stems;
}

// ── Work Style ────────────────────────────────────────────────────────────

const SITTING = 99;

/**
Every factor a sitting scores, all at the same value.
*/
export function everyFactorAt(score: number): Record<string, number> {
    const scores = WORK_STYLE_FACTORS.map((factor): [string, number] => [factor, score]);
    const scoreByFactor = Object.fromEntries(scores);
    return scoreByFactor;
}

/**
Plays a whole work-style sitting, returning the question text shown each time.
*/
export function playSitting(
    questioner: WorkStyleQuestioner,
    chooseAnswer: AnswerStrategy<WorkStyleQuestioner>,
): string[] {
    const shown: string[] = [];

    for (let asked = 0; asked < SITTING; asked++) {
        const stem = questioner.displayQuestionAndAnswers()[0] as string;
        shown.push(stem);
        const choice = chooseAnswer(questioner);
        questioner.answer(choice);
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
    q => {
        const isPatience = q.getCurrentFactor() === 'patience';
        const strategy = isPatience ? favourTheFactor : opposeTheFactor;
        const choice = strategy(q);
        return choice;
    };
