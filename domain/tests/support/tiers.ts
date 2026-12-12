import { TieredQuestioner, RawQuestion } from '../../src/questioners/tiered-questioner.js';

/**
Reaching the parts of `TieredQuestioner` a test needs to see.

The answer-ordering table is `protected`, and it carries a property worth
asserting: every row is a permutation of the four displayed slots, and the
correct answer lands in each slot equally often. A subclass is the honest way
to read it — the alternative is drawing hundreds of questions and hoping
every row comes up.
*/
export class OpenTieredQuestioner extends TieredQuestioner {
    public orderings(): number[][] {
        return this.randIdx;
    }
}

/**
Questions whose text names the tier they came from.
*/
export function tierQuestions(tier: string, count: number, mmr = 100): RawQuestion[] {
    return Array.from({ length: count }, (_, index) => ({
        question: `${tier} question ${index}?`,
        a: 'wrong1', b: 'wrong2', c: 'correct', d: 'partial',
        e: 'wrong3', f: 'wrong4',
        mmr,
        tags: [tier],
    }));
}

export const TIER_LABELS = {
    easy: 'Easy Label',
    medium: 'Medium Label',
    hard: 'Hard Label',
    extreme: 'Extreme Label',
};

/**
A questioner whose four pools are told apart by their question text.
*/
export function questionerWithNamedTiers(perTier = 20) {
    const easy = tierQuestions('easy', perTier);
    const medium = tierQuestions('medium', perTier);
    const hard = tierQuestions('hard', perTier);
    const extreme = tierQuestions('extreme', perTier);
    return new OpenTieredQuestioner(
        easy,
        medium,
        hard,
        extreme,
        TIER_LABELS,
    );
}

/**
The answer-ordering table, as data.
*/
export function orderingTable(): number[][] {
    const questioner = questionerWithNamedTiers(1);
    return questioner.orderings();
}

/**
How often the correct answer (original index 2) lands in each display slot.
*/
export function correctAnswerSlotCounts(): number[] {
    const counts = [0, 0, 0, 0];
    const table = orderingTable();
    for (const ordering of table) {
        const slots = counts.keys();
        for (const slot of slots) {
            if (ordering[slot] === 2) counts[slot]++;
        }
    }
    return counts;
}

/**
Draws `count` questions, returning the stem shown each time.
*/
export function drawStems(questioner: TieredQuestioner, count: number): string[] {
    return Array.from({ length: count }, () => questioner.displayQuestionAndAnswers()[0]);
}

/**
Draws `count` questions, returning the tier each one came from.
*/
export function drawCategories(questioner: TieredQuestioner, count: number): string[] {
    return Array.from({ length: count }, () => {
        questioner.displayQuestionAndAnswers();
        return questioner.getCurrentCategory();
    });
}

/**
Draws `count` questions, returning the stem and the tier of each.
*/
export function drawStemsAndCategories(questioner: TieredQuestioner, count: number) {
    return Array.from({ length: count }, () => {
        const stem = questioner.displayQuestionAndAnswers()[0];
        return { stem, category: questioner.getCurrentCategory() };
    });
}

/**
Climbs by reporting `2` consecutive correct, `steps` times.
*/
export function climb(questioner: TieredQuestioner, steps: number): string[] {
    return Array.from({ length: steps }, () => {
        questioner.onAnswerResult(2, 0);
        return questioner.getCurrentCategory();
    });
}

/**
Falls by reporting `3` consecutive wrong, `steps` times.
*/
export function fall(questioner: TieredQuestioner, steps: number): string[] {
    return Array.from({ length: steps }, () => {
        questioner.onAnswerResult(0, 3);
        return questioner.getCurrentCategory();
    });
}
