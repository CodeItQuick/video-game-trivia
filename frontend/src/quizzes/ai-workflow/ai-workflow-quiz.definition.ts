import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import aIWorkflowGameOver from './GameOver.vue';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const aIWorkflowQuizDefinition: QuizDefinition = {
  id: 'ai-workflow',
  label: 'AI-Assisted Workflow Quiz',
  description: 'AI productivity, as studies of developers measured it rather than as it feels.',
  emoji: '⚡',
  buttonColor: 'bg-amber-700 hover:bg-amber-800 focus:bg-amber-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-workflow',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: aIWorkflowGameOver,
  statisticsComponent: TieredStatistics,
};
