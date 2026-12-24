/**
One answer a player gave, as the server keeps it. QUIZ-1170. Every measure of
the learning loop is calculated from a list of these, oldest first, so no
second record can disagree with the history.
*/
export type AnswerSource = 'quiz' | 'practice' | 'review' | 'earlier';

export type AnswerEvent = {
    sessionId: string;
    questionerType: string;
    questionKey: string;
    // Null when the question cites no key claim.
    claimId: string | null;
    topic: string | null;
    questionText: string;
    setup: string;
    // Null on an `earlier` row, which was copied from a store that kept no answer.
    chosenAnswer: string | null;
    correctAnswer: string;
    isCorrect: boolean;
    source: AnswerSource;
    // An ISO time.
    answeredAt: string;
    // QUIZ-1244. The answers in the order the player saw them, and the time the
    // question was on the screen. Null or absent on a row from before that ticket.
    answerOrder?: string[] | null;
    activeMs?: number | null;
};

export const timeOf = (event: Pick<AnswerEvent, 'answeredAt'>): number => Date.parse(event.answeredAt);

/**
What a review is about: the claim, or the question itself when it cites none.
*/
export const itemIdOf = (event: Pick<AnswerEvent, 'claimId' | 'questionKey'>): string => event.claimId ?? event.questionKey;

/**
The first answer of a player to each question. Every other answer is a repeat.
A question with an `earlier` row was answered before the history began, so none
of its answers is a first try. Takes the events oldest first. QUIZ-1244.
*/
export function firstTries(events: readonly AnswerEvent[]): AnswerEvent[] {
    const seen = new Set(events.filter(event => event.source === 'earlier').map(event => event.questionKey));
    return events.filter(event => {
        const isFirst = !seen.has(event.questionKey);
        seen.add(event.questionKey);
        return isFirst;
    });
}
