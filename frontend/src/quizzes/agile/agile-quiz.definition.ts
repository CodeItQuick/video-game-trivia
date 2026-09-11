import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import AgileGameOver from './GameOver.vue';
import AgileStatistics from './Statistics.vue';

export const agileQuizDefinition: QuizDefinition = {
  id: 'agile',
  label: 'Agile & Team Practices Quiz',
  description: 'Measures whether you can tell an agile practice from the ceremony that replaced it.',
  emoji: '🔄',
  buttonColor: 'bg-green-600 hover:bg-green-700 focus:bg-green-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-05',
  questionerType: 'agile',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  // Six categories, each past ten questions since round 1 of E21. QUIZ-260.
  topicsPickable: true,
  gameOverComponent: AgileGameOver,
  statisticsComponent: AgileStatistics,
};
