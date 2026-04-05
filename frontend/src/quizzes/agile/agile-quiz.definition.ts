import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import AgileGameOver from './GameOver.vue';
import AgileStatistics from './Statistics.vue';

export const agileQuizDefinition: QuizDefinition = {
  id: 'agile',
  label: 'Agile & Team Practices Quiz',
  emoji: '🔄',
  buttonColor: 'bg-green-600 hover:bg-green-700 focus:bg-green-700',
  totalQuestions: 10,
  questionerType: 'agile',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 6,
  gameOverComponent: AgileGameOver,
  statisticsComponent: AgileStatistics,
};
