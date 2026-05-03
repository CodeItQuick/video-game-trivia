import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import CodeQualityGameOver from './GameOver.vue';
import CodeQualityStatistics from './Statistics.vue';

export const codeQualityQuizDefinition: QuizDefinition = {
  id: 'code-quality',
  label: 'Code Quality & Clean Code Quiz',
  emoji: '🧹',
  buttonColor: 'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700',
  totalQuestions: 10,
  questionerType: 'code-quality',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 6,
  gameOverComponent: CodeQualityGameOver,
  statisticsComponent: CodeQualityStatistics,
};
