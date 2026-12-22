import type { AnswerEvent } from './answer-history.js';
import { reviewSchedule } from './review-schedule.js';

/**
Unresolved: wrong, with no correct answer since. Corrected: right after that.
Retained: right again in a delayed review. Reopened: wrong after it was
corrected or retained. QUIZ-1173, QUIZ-1176.
*/
export type MistakeStatus = 'unresolved' | 'corrected' | 'retained' | 'reopened';

export type StatusChange = { status: MistakeStatus; at: string; sessionId: string };

export type Mistake = {
    questionerType: string;
    questionKey: string;
    claimId: string | null;
    topic: string | null;
    status: MistakeStatus;
    // Every change of status, oldest first.
    changes: StatusChange[];
    wrongCount: number;
    // The last wrong answer to this question.
    lastWrong: AnswerEvent;
    // The question that corrected it, when that was a different one. QUIZ-1177.
    correctedBy?: string;
};

export const isOpen = (mistake: Pick<Mistake, 'status'>): boolean =>
    mistake.status === 'unresolved' || mistake.status === 'reopened';

const mistakeKey = (event: Pick<AnswerEvent, 'questionerType' | 'questionKey'>): string =>
    `${event.questionerType} ${event.questionKey}`;

const changeStatus = (mistake: Mistake, status: MistakeStatus, event: AnswerEvent): void => {
    if (mistake.status === status) {return;}
    mistake.status = status;
    mistake.changes.push({ status, at: event.answeredAt, sessionId: event.sessionId });
};

function applyCorrect(mistake: Mistake, event: AnswerEvent, isDelayedReview: boolean): void {
    if (isOpen(mistake)) {
        changeStatus(mistake, 'corrected', event);
        mistake.correctedBy = event.questionKey === mistake.questionKey ? undefined : event.questionText;
        return;
    }
    if (isDelayedReview) {changeStatus(mistake, 'retained', event);}
}

function applyWrong(mistake: Mistake, event: AnswerEvent): void {
    if (!isOpen(mistake)) {changeStatus(mistake, 'reopened', event);}
}

function newMistake(event: AnswerEvent): Mistake {
    return {
        questionerType: event.questionerType,
        questionKey: event.questionKey,
        claimId: event.claimId,
        topic: event.topic,
        status: 'unresolved',
        changes: [{ status: 'unresolved', at: event.answeredAt, sessionId: event.sessionId }],
        wrongCount: 0,
        lastWrong: event,
    };
}

/**
The mistakes that an answer can change: the one of its own question, and in
practice and review the ones that its question stands in for. QUIZ-1177.
*/
function affectedBy(event: AnswerEvent, own: Mistake | undefined, byClaim: ReadonlyMap<string, Mistake[]>): Mistake[] {
    const isForClaim = event.source === 'practice' || event.source === 'review';
    const sameClaim = isForClaim && event.claimId !== null ? byClaim.get(event.claimId) ?? [] : [];
    const siblings = sameClaim.filter(mistake => mistake !== own);
    return own ? [own, ...siblings] : siblings;
}

/**
Every question a player ever got wrong, with its status now. The history must
be oldest first.

An answer to the question itself always counts. An answer to another question
on the same claim counts only in practice and review, where that question was
asked in its place. QUIZ-1177. In a quiz the two are separate questions.
*/
export function mistakesOf(events: readonly AnswerEvent[]): Mistake[] {
    const { delayedReviews } = reviewSchedule(events);
    const delayed = new Set(delayedReviews);
    const mistakes = new Map<string, Mistake>();
    const byClaim = new Map<string, Mistake[]>();

    for (const event of events) {
        const key = mistakeKey(event);
        const own = mistakes.get(key);

        for (const mistake of affectedBy(event, own, byClaim)) {
            if (event.isCorrect) {applyCorrect(mistake, event, delayed.has(event));}
            else {applyWrong(mistake, event);}
        }
        if (event.isCorrect) {continue;}

        const mistake = own ?? newMistake(event);
        mistake.wrongCount += 1;
        mistake.lastWrong = event;
        if (own) {continue;}
        mistakes.set(key, mistake);
        if (event.claimId !== null) {byClaim.set(event.claimId, [...(byClaim.get(event.claimId) ?? []), mistake]);}
    }
    return Array.from(mistakes, ([, mistake]) => mistake);
}

/**
The question to ask about a claim: one the player never saw, then the one seen
longest ago, and the last one asked only when there is no other. QUIZ-1177.
`lastSeen` holds the time each question was last answered.
*/
export function questionToAsk<T extends { key: string }>(
    candidates: readonly T[],
    lastAskedKey: string,
    lastSeen: ReadonlyMap<string, number>,
): T | undefined {
    const others = candidates.filter(candidate => candidate.key !== lastAskedKey);
    if (others.length === 0) {return candidates[0];}
    const seenAt = (candidate: T): number => lastSeen.get(candidate.key) ?? 0;
    const oldest = Math.min(...others.map(candidate => seenAt(candidate)));
    return others.find(candidate => seenAt(candidate) === oldest);
}
