import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import CleanCodeBookGameOver from './GameOver.vue';
import CleanCodeBookStatistics from './Statistics.vue';

export const cleanCodeBookQuizDefinition: QuizDefinition = {
  id: 'clean-code-book',
  label: 'Clean Code, the Book Quiz',
  description: 'Measures how well you recall what the book Clean Code actually argues, rather than what it is quoted as saying.',
  emoji: '📘',
  buttonColor: 'bg-amber-700 hover:bg-amber-800 focus:bg-amber-800',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-08-30',
  questionerType: 'clean-code-book',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: CleanCodeBookGameOver,
  statisticsComponent: CleanCodeBookStatistics,
};
