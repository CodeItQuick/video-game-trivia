import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import DeveloperGameOver from './GameOver.vue';
import DeveloperStatistics from './Statistics.vue';

export const developerQuizDefinition: QuizDefinition = {
  id: 'developer',
  label: 'Senior Developer Quiz',
  description: 'Measures general engineering judgement across the whole stack, and finds the level you answer at.',
  emoji: '📊',
  buttonColor: 'bg-blue-600 hover:bg-blue-700 focus:bg-blue-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-02-22',
  questionerType: 'developer',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: DeveloperGameOver,
  statisticsComponent: DeveloperStatistics,
};
