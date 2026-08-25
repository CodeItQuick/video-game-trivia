import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import DSAGameOver from './GameOver.vue';
import DSAStatistics from './Statistics.vue';

export const dsaQuizDefinition: QuizDefinition = {
  id: 'dsa',
  label: 'Data Structures & Algorithms Quiz',
  emoji: '🧮',
  buttonColor: 'bg-indigo-600 hover:bg-indigo-700 focus:bg-indigo-700',
  totalQuestions: 10,
  questionerType: 'dsa',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 4,
  gameOverComponent: DSAGameOver,
  statisticsComponent: DSAStatistics,
};
