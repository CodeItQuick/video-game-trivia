import { firstTries, type AnswerEvent } from './answer-history.js';

/**
The numbers that say if a question works, from the answers of all players. QUIZ-1245.
Each one is a pure function of the history, and none of them names a player.

A version of a question is its key, as ADR 0006 defines it: a cosmetic edit keeps the
key, and a material edit gives a new one. So each number belongs to one key.
*/
export type PlayerAnswer = AnswerEvent & { playerId: string };
export type Display = { playerId: string; sessionId: string; questionerType: string; questionKey: string };
export type Report = { questionerType: string; questionKey: string; reason: string };

/**
A number and the count behind it. The value is absent when nothing gives one.
*/
export type Metric = { value: number | undefined; sample: number; isEnough: boolean };

/**
The share of one wrong answer. The sample is the count of the answers that the share divides.
*/
export type AnswerShare = { answer: string; share: number; sample: number; isRare: boolean };

export type QuestionMetrics = {
    questionerType: string;
    questionKey: string;
    questionText: string | undefined;
    exposures: number;
    firstTryAccuracy: Metric;
    repeatAccuracy: Metric;
    medianActiveMs: Metric;
    slowActiveMs: Metric;
    abandonRate: Metric;
    confusionPer100: Metric;
    feedbackPer100: Metric;
    discrimination: Metric;
    distractors: AnswerShare[];
};

/**
A metric from fewer answers than this is labelled as too few. With 30 answers, an
accuracy of 50% still has a margin of about 18 points on each side.
*/
export const ENOUGH = 30;

/**
A wrong answer that fewer than 5% of the players pick does no work.
*/
export const RARE_SHARE = 0.05;

// A report of one of these says that the player did not understand, or saw no single answer.
// `unclear` is from before QUIZ-1243.
const CONFUSION = new Set(['question-wording', 'answer-wording', 'missing-information', 'several-correct', 'none-correct', 'explanation-unclear', 'unclear']);

type Named = { questionerType: string; questionKey: string };
type Sat = { playerId: string; sessionId: string };

const nameOf = ({ questionerType, questionKey }: Named): string => JSON.stringify([questionerType, questionKey]);
const sittingOf = ({ playerId, sessionId }: Sat): string => JSON.stringify([playerId, sessionId]);

function metric(value: number, sample: number): Metric {
    return { value: sample > 0 && Number.isFinite(value) ? value : undefined, sample, isEnough: sample >= ENOUGH };
}

function groupBy<Item>(items: readonly Item[], keyOf: (item: Item) => string): Map<string, Item[]> {
    const groups = new Map<string, Item[]>();
    for (const item of items) {
        const key = keyOf(item);
        const group = groups.get(key);
        if (group) {group.push(item);} else {groups.set(key, [item]);}
    }
    return groups;
}

const mean = (values: readonly number[]): number => values.reduce((total, value) => total + value, 0) / values.length;
const scoreOf = (event: AnswerEvent): number => event.isCorrect ? 1 : 0;

export function accuracyOf(answers: readonly AnswerEvent[]): Metric {
    const scores = answers.map(event => scoreOf(event));
    return metric(mean(scores), answers.length);
}

/**
The active time that this share of the answers does not go over, by the nearest rank.
An answer with no time does not count.
*/
export function activeMsAt(share: number, answers: readonly AnswerEvent[]): Metric {
    const times = answers.map(event => event.activeMs).filter(time => typeof time === 'number');
    times.sort((one, two) => one - two);
    const rank = Math.ceil(share * times.length);
    return metric(times[rank - 1] ?? NaN, times.length);
}

/**
The share of the displays with no answer in the same sitting. A question on a screen
now is one of them until the player answers it.
*/
export function abandonRateOf(displays: readonly Display[], answers: readonly PlayerAnswer[]): Metric {
    const answered = new Set(answers.map(event => sittingOf(event)));
    const abandoned = displays.filter(display => !answered.has(sittingOf(display)));
    return metric(abandoned.length / displays.length, displays.length);
}

export function per100(count: number, exposures: number): Metric {
    return metric(100 * count / exposures, exposures);
}

const hasChoices = (event: AnswerEvent, choices: readonly string[]): boolean => {
    const shown = event.answerOrder ?? [];
    return shown.length === choices.length && choices.every(choice => shown.includes(choice));
};

/**
The share of the players for each wrong answer. The answers are those of the last row
that holds all four, so an old wording of a question gives no wrong answer that nobody
can pick now. Only the rows that showed the same four count: a player who saw other
choices did not leave these. With no such row, a wrong answer that nobody picked is not
in the list.
*/
export function distractorsOf(answers: readonly AnswerEvent[]): AnswerShare[] {
    const withOrder = answers.filter(event => (event.answerOrder?.length ?? 0) > 0);
    const shown = withOrder.at(-1)?.answerOrder;
    const present = shown ? withOrder.filter(event => hasChoices(event, shown)) : answers;
    const correct = new Set(present.map(event => event.correctAnswer));
    const counted = present.map(event => event.chosenAnswer).filter(answer => answer !== null);
    const options = shown ?? [...new Set(counted)];
    const wrong = options.filter(answer => !correct.has(answer));
    return wrong.map(answer => {
        const share = counted.length === 0 ? 0 : counted.filter(one => one === answer).length / counted.length;
        return { answer, share, sample: counted.length, isRare: counted.length >= ENOUGH && share < RARE_SHARE };
    });
}

function correlation(pairs: readonly (readonly [number, number])[]): number {
    const middleX = mean(pairs.map(([x]) => x));
    const middleY = mean(pairs.map(([, y]) => y));
    let together = 0;
    let spreadX = 0;
    let spreadY = 0;
    for (const [x, y] of pairs) {
        together += (x - middleX) * (y - middleY);
        spreadX += (x - middleX) ** 2;
        spreadY += (y - middleY) ** 2;
    }
    // Not finite when each player gave the same result, and then there is nothing to separate.
    return together / Math.sqrt(spreadX * spreadY);
}

/**
How well the question separates the strong players from the weak ones, from -1 to 1. It is
the correlation of the answer with the score of the rest of the sitting. `sittings` holds
the quiz answers by sitting. Practice gives each player other questions, so it does not count.
*/
export function discriminationOf(answers: readonly PlayerAnswer[], sittings: ReadonlyMap<string, readonly PlayerAnswer[]>): Metric {
    const pairs = answers.filter(event => event.source === 'quiz').flatMap(event => {
        const sitting = sittings.get(sittingOf(event)) ?? [];
        const rest = sitting.filter(other => nameOf(other) !== nameOf(event));
        const pair = [scoreOf(event), mean(rest.map(other => scoreOf(other)))] as const;
        return rest.length > 0 ? [pair] : [];
    });
    return metric(correlation(pairs), pairs.length);
}

/**
The metrics of each version of each question. Takes the answers oldest first. An `earlier`
row holds no answer of the player, so it only says that a later answer is a repeat.
*/
export function questionMetrics({ answers, displays, reports }: { answers: readonly PlayerAnswer[]; displays: readonly Display[]; reports: readonly Report[] }): QuestionMetrics[] {
    const first = new Set<AnswerEvent>();
    const byPlayer = groupBy(answers, event => event.playerId);
    for (const own of byPlayer.values()) {
        for (const event of firstTries(own)) {first.add(event);}
    }
    const kept = answers.filter(event => event.source !== 'earlier');
    const sittings = groupBy(kept.filter(event => event.source === 'quiz'), event => sittingOf(event));
    const answersOf = groupBy(kept, event => nameOf(event));
    const displaysOf = groupBy(displays, display => nameOf(display));
    const reportsOf = groupBy(reports, report => nameOf(report));

    const names = [...new Set([...answersOf.keys(), ...displaysOf.keys(), ...reportsOf.keys()])];
    return names.map(name => {
        const own = answersOf.get(name) ?? [];
        const shown = displaysOf.get(name) ?? [];
        const reported = reportsOf.get(name) ?? [];
        // An answer from before the displays were kept is an exposure too.
        const exposures = new Set([...own, ...shown].map(one => sittingOf(one))).size;
        const confused = reported.filter(report => CONFUSION.has(report.reason));
        const [questionerType, questionKey] = JSON.parse(name) as [string, string];
        return {
            questionerType,
            questionKey,
            questionText: own.at(-1)?.questionText,
            exposures,
            firstTryAccuracy: accuracyOf(own.filter(event => first.has(event))),
            repeatAccuracy: accuracyOf(own.filter(event => !first.has(event))),
            medianActiveMs: activeMsAt(0.5, own),
            slowActiveMs: activeMsAt(0.9, own),
            abandonRate: abandonRateOf(shown, own),
            confusionPer100: per100(confused.length, exposures),
            feedbackPer100: per100(reported.length, exposures),
            discrimination: discriminationOf(own, sittings),
            distractors: distractorsOf(own),
        };
    });
}
