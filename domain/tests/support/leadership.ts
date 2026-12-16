import type { LeadershipQuestioner } from '../../src/questioners/leadership-questioner.js';

/**
Answer index 3 is 'Mostly Agree' (+3); index 0 is 'Mostly Disagree' (-3).
*/
export const MOSTLY_AGREE = 3;
export const MOSTLY_DISAGREE = 0;

/**
The dimension each displayed pole belongs to.
*/
const DIMENSION_OF: Record<string, string> = {
    Directive: 'DF', Facilitative: 'DF',
    Analytical: 'AU', Intuitive: 'AU',
    'Task-Focused': 'TP', 'People-Focused': 'TP',
    Assertive: 'SC', Collaborative: 'SC',
};

/**
The second pole of each dimension — the one a negative score names.
*/
const SECOND_POLES = new Set(['Facilitative', 'Intuitive', 'People-Focused', 'Collaborative']);

/**
Runs a sitting that agrees only with the second pole of every dimension.

Answering every question the same way cancels out, because each dimension
asks both poles equally — which is correct behaviour and is why the existing
tests all end in a tie. To see a dimension actually resolve, the answer has
to depend on which pole is being asked.
*/
export function sittingFavouringSecondPoles(questioner: LeadershipQuestioner): void {
    for (let asked = 0; asked < questioner.totalQuestionsNeeded; asked++) {
        questioner.displayQuestionAndAnswers();
        const pole = questioner.getCurrentCategory();
        const guess = SECOND_POLES.has(pole) ? MOSTLY_AGREE : MOSTLY_DISAGREE;
        questioner.answer(guess);
    }
}

/**
Runs a full sitting, answering every question with the same option.
*/
export function sitting(questioner: LeadershipQuestioner, guess: number): string[] {
    const categories: string[] = [];

    for (let asked = 0; asked < questioner.totalQuestionsNeeded; asked++) {
        questioner.displayQuestionAndAnswers();
        const category = questioner.getCurrentCategory();
        categories.push(category);
        questioner.answer(guess);
    }
    return categories;
}

/**
How many questions each of the four dimensions contributed.
*/
export function questionsPerDimension(categories: string[]): Record<string, number> {
    const counts: Record<string, number> = { DF: 0, AU: 0, TP: 0, SC: 0 };

    for (const category of categories) {
        counts[DIMENSION_OF[category] as string]++;
    }
    return counts;
}

/**
How many questions each pole contributed.
*/
export function questionsPerPole(categories: string[]): Record<string, number> {
    const counts: Record<string, number> = {};

    for (const category of categories) {
        counts[category] = (counts[category] ?? 0) + 1;
    }
    return counts;
}
