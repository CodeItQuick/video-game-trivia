import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import SecurityGameOver from './GameOver.vue';
import SecurityStatistics from './Statistics.vue';

export const securityQuizDefinition: QuizDefinition = {
  id: 'security',
  label: 'Security Awareness Quiz',
  description: 'Measures whether you can spot the vulnerability before it is a headline.',
  emoji: '🔒',
  buttonColor: 'bg-red-600 hover:bg-red-700 focus:bg-red-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-05',
  questionerType: 'security',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: SecurityGameOver,
  statisticsComponent: SecurityStatistics,
  topicsPickable: true,
};
