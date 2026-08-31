import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import GradeTheClaimGameOver from './GameOver.vue';
import GradeTheClaimStatistics from './Statistics.vue';

export const gradeTheClaimQuizDefinition: QuizDefinition = {
  id: 'grade-the-claim',
  label: 'Grade The Claim',
  description: 'Measures how well you grade the strength of the evidence behind a practice you are told to follow.',
  emoji: '⚖️',
  buttonColor: 'bg-emerald-600 hover:bg-emerald-700 focus:bg-emerald-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-08-30',
  questionerType: 'grade-the-claim',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: GradeTheClaimGameOver,
  statisticsComponent: GradeTheClaimStatistics,
};
