import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import databasesGameOver from './GameOver.vue';
import databasesStatistics from './Statistics.vue';

export const databasesQuizDefinition: QuizDefinition = {
  id: 'databases',
  label: 'Databases & SQL Quiz',
  description: 'Measures whether you can name what a query costs before you run it.',
  emoji: '🗄️',
  buttonColor: 'bg-sky-700 hover:bg-sky-800 focus:bg-sky-800',
  totalQuestions: 10,
  releasedOn: '2026-08-30',
  questionerType: 'databases',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: databasesGameOver,
  statisticsComponent: databasesStatistics,
  topicsPickable: true,
};
