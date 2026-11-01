import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import aICodeReviewGameOver from './GameOver.vue';
import aICodeReviewStatistics from './Statistics.vue';

export const aICodeReviewQuizDefinition: QuizDefinition = {
  id: 'ai-code-review',
  label: 'Reviewing AI-Generated Code Quiz',
  description: 'Measures whether you know where generated code goes wrong and what review of it misses.',
  emoji: '🔍',
  buttonColor: 'bg-rose-700 hover:bg-rose-800 focus:bg-rose-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-code-review',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: aICodeReviewGameOver,
  statisticsComponent: aICodeReviewStatistics,
};
