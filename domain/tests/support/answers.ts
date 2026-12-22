import type { AnswerEvent } from '../../src/answer-history';

/**
One answer in a history. A test names only the fields that it is about.
*/
export const answer = (fields: Partial<AnswerEvent> = {}): AnswerEvent => ({
    sessionId: 'sitting-1',
    questionerType: 'security',
    questionKey: 'question-a',
    claimId: 'SEC-01',
    topic: 'Injection',
    questionText: 'What stops an injection?',
    setup: '',
    chosenAnswer: 'A longer password',
    correctAnswer: 'A parameterized query',
    isCorrect: false,
    source: 'quiz',
    answeredAt: '2026-01-01T00:00:00.000Z',
    ...fields,
});
