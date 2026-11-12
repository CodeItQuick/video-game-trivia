import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import agentSpecsGameOver from './GameOver.vue';
import agentSpecsStatistics from './Statistics.vue';

export const agentSpecsQuizDefinition: QuizDefinition = {
  id: 'agent-specs',
  label: 'Agent Specs & Planning Quiz',
  description: 'Measures whether you know what a specification and a plan must hold before a coding agent runs alone.',
  emoji: '📐',
  buttonColor: 'bg-cyan-700 hover:bg-cyan-800 focus:bg-cyan-800',
  totalQuestions: 10,
  releasedOn: '2026-11-01',
  questionerType: 'agent-specs',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: agentSpecsGameOver,
  statisticsComponent: agentSpecsStatistics,
};
