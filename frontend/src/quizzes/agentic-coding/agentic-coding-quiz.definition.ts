import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import agenticCodingGameOver from './GameOver.vue';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const agenticCodingQuizDefinition: QuizDefinition = {
  id: 'agentic-coding',
  label: 'Agents & Tool Use Quiz',
  description: 'How coding agents behave when they act with tools over many steps.',
  emoji: '🤖',
  buttonColor: 'bg-slate-700 hover:bg-slate-800 focus:bg-slate-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'agentic-coding',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: agenticCodingGameOver,
  statisticsComponent: TieredStatistics,
};
