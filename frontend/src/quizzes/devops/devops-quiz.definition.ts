import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import DevOpsGameOver from './GameOver.vue';
import DevOpsStatistics from './Statistics.vue';

export const devopsQuizDefinition: QuizDefinition = {
  id: 'devops',
  label: 'DevOps & Cloud Quiz',
  emoji: '☁️',
  buttonColor: 'bg-orange-600 hover:bg-orange-700 focus:bg-orange-700',
  totalQuestions: 10,
  questionerType: 'devops',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 6,
  gameOverComponent: DevOpsGameOver,
  statisticsComponent: DevOpsStatistics,
};
