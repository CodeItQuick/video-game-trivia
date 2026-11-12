import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import aICodeReviewGameOver from './GameOver.vue';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const aICodeReviewQuizDefinition: QuizDefinition = {
  id: 'ai-code-review',
  label: 'Reviewing AI-Generated Code Quiz',
  description: 'Where generated code goes wrong, and what a review of it misses.',
  emoji: '🔍',
  buttonColor: 'bg-rose-700 hover:bg-rose-800 focus:bg-rose-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-code-review',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: aICodeReviewGameOver,
  statisticsComponent: TieredStatistics,
};
