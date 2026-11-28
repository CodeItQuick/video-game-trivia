import { Question } from '../question.js';

export interface IQuestioner {
    // Question display — questioner owns its own internal difficulty/state
    displayQuestionAndAnswers(): [string, string, string, string, string, string, string];
    displayCategory(): string;

    // Answer evaluation
    answer(guess: number): { isCorrect: boolean; partialCredit: number };

    // Adaptive difficulty — called after each answer.
    // Returns whether Game should reset the player's consecutive counters.
    onAnswerResult(
        consecutiveCorrect: number,
        consecutiveWrong: number
    ): { resetCorrect: boolean; resetWrong: boolean };

    // Current question state
    getCurrentQuestion(): Question | undefined;
    getCurrentQuestionMmr(): number;
    getCurrentQuestionTags(): string[];
    getCurrentAnswerOrdering(): number[];

    // Category string used for statistics recording.
    // Developer: 'easy' | 'medium' | 'hard' | 'extreme'
    // MBTI: 'Extraversion' | 'Introversion' | etc.
    getCurrentCategory(): string;

    // Number of meaningful answer choices for the current question (4 or 6).
    getAnswerCount(): number;

    // Total questions needed to complete one quiz session.
    readonly totalQuestionsNeeded: number;

    // Personality results — undefined for non-personality quizzes.
    getPersonalityType(): string | undefined;
    // Personality/profile scores keyed by dimension or factor.
    // MBTI: { EI, NS, TF, JP }. Work Style: nine factor slugs.
    getPersonalityScores(): Record<string, number> | undefined;
}
