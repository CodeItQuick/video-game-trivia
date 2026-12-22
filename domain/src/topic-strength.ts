import { timeOf, type AnswerEvent } from './answer-history.js';

/**
QUIZ-1188. A topic needs this many answers before it is called weak or known,
and the last this many decide it, so a topic can recover.
*/
export const ENOUGH_ANSWERS = 10;

/**
The share below which a topic is weak. The same 7 of 10 that passes a topic quiz.
*/
export const WEAK_BELOW = 0.7;

export type Tally = { answered: number; correct: number };

export type TopicStrength = {
    questionerType: string;
    topic: string;
    // Every answer to the topic.
    all: Tally;
    // The last ENOUGH_ANSWERS of them.
    recent: Tally;
    state: 'weak' | 'known' | 'unsure';
};

const tallyOf = (events: readonly AnswerEvent[]): Tally => ({
    answered: events.length,
    correct: events.filter(event => event.isCorrect).length,
});

export const shareOf = (tally: Tally): number => tally.correct / tally.answered;

const groupBy = (events: readonly AnswerEvent[], keyOf: (event: AnswerEvent) => string): Map<string, AnswerEvent[]> => {
    const groups = new Map<string, AnswerEvent[]>();
    for (const event of events) {
        const key = keyOf(event);
        const group = groups.get(key);
        if (group) {group.push(event);}
        else {groups.set(key, [event]);}
    }
    return groups;
};

function stateOf(recent: Tally): TopicStrength['state'] {
    if (recent.answered < ENOUGH_ANSWERS) {return 'unsure';}
    return shareOf(recent) < WEAK_BELOW ? 'weak' : 'known';
}

/**
How well a player answers each topic they answered, the weakest first. An
`earlier` row is left out: only wrong answers were copied, so it would make
every topic weak. QUIZ-1188.
*/
export function topicStrengths(events: readonly AnswerEvent[]): TopicStrength[] {
    const graded = events.filter(event => event.source !== 'earlier' && event.topic !== null);
    const groups = groupBy(graded, event => JSON.stringify([event.questionerType, event.topic]));
    const strengths = Array.from(groups.values(), group => {
        const { questionerType, topic } = group[0];
        const recent = tallyOf(group.slice(-ENOUGH_ANSWERS));
        return { questionerType, topic: topic!, all: tallyOf(group), recent, state: stateOf(recent) };
    });
    strengths.sort((first, second) => shareOf(first.recent) - shareOf(second.recent) || second.all.answered - first.all.answered);
    return strengths;
}

export type Accuracy = Tally & { topics: Record<string, Tally> };

/**
The share of quiz answers that are right, for each quiz and each of its
topics. Practice and review are left out. QUIZ-1192.
*/
export function quizAccuracy(events: readonly AnswerEvent[]): Record<string, Accuracy> {
    const quizAnswers = events.filter(event => event.source === 'quiz');
    const byType = groupBy(quizAnswers, event => event.questionerType);
    const entries = [...byType].map(([questionerType, answers]) => {
        const byTopic = groupBy(answers.filter(event => event.topic !== null), event => event.topic!);
        const topics = Object.fromEntries([...byTopic].map(([topic, group]) => [topic, tallyOf(group)]));
        return [questionerType, { ...tallyOf(answers), topics }] as const;
    });
    return Object.fromEntries(entries);
}

const DAY = 86_400_000;
export const RETENTION_WINDOWS: readonly number[] = [7, 30, 90];

/**
The delayed reviews of the last 7, 30 and 90 days. QUIZ-1184.
*/
export function retentionWindows(delayedReviews: readonly AnswerEvent[], now: number): ({ days: number } & Tally)[] {
    return RETENTION_WINDOWS.map(days => {
        const inWindow = delayedReviews.filter(event => now - timeOf(event) <= days * DAY);
        return { days, ...tallyOf(inWindow) };
    });
}
