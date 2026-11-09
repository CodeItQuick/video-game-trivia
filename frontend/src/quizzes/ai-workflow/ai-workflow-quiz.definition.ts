import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import aIWorkflowGameOver from './GameOver.vue';
import aIWorkflowStatistics from './Statistics.vue';

export const aIWorkflowQuizDefinition: QuizDefinition = {
  id: 'ai-workflow',
  label: 'AI-Assisted Workflow Quiz',
  description: 'Measures whether your beliefs about AI productivity match what studies of developers found.',
  emoji: '⚡',
  buttonColor: 'bg-amber-700 hover:bg-amber-800 focus:bg-amber-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-workflow',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: aIWorkflowGameOver,
  statisticsComponent: aIWorkflowStatistics,
};
