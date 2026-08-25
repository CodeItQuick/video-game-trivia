import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import SecurityGameOver from './GameOver.vue';
import SecurityStatistics from './Statistics.vue';

export const securityQuizDefinition: QuizDefinition = {
  id: 'security',
  label: 'Security Awareness Quiz',
  emoji: '🔒',
  buttonColor: 'bg-red-600 hover:bg-red-700 focus:bg-red-700',
  totalQuestions: 10,
  questionerType: 'security',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 4,
  gameOverComponent: SecurityGameOver,
  statisticsComponent: SecurityStatistics,
};
