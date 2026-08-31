import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import concurrencyGameOver from './GameOver.vue';
import concurrencyStatistics from './Statistics.vue';

export const concurrencyQuizDefinition: QuizDefinition = {
  id: 'concurrency',
  label: 'Concurrency Quiz',
  description: 'Measures whether you can see the interleaving that makes correct-looking code wrong.',
  emoji: '🧵',
  buttonColor: 'bg-violet-700 hover:bg-violet-800 focus:bg-violet-800',
  totalQuestions: 10,
  releasedOn: '2026-08-30',
  questionerType: 'concurrency',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: concurrencyGameOver,
  statisticsComponent: concurrencyStatistics,
};
