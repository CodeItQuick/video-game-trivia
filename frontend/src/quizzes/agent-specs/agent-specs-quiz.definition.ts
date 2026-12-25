import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const agentSpecsQuizDefinition: QuizDefinition = {
  id: 'agent-specs',
  label: 'Agent Specs & Planning Quiz',
  description: 'What a specification and a plan must hold before a coding agent runs alone.',
  emoji: '📐',
  buttonColor: 'bg-cyan-700 hover:bg-cyan-800 focus:bg-cyan-800',
  totalQuestions: 10,
  releasedOn: '2026-11-01',
  questionerType: 'agent-specs',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Agent Specs & Planning Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Agent Planner' },
      { below: 2400, title: 'Junior Agent Planner' },
      { below: 2850, title: 'Mid-level Agent Planner' },
      { below: 3250, title: 'Senior Agent Planner' },
      { below: 3700, title: 'Staff Agent Planner' },
      { below: Infinity, title: '🏆 Agent Program Lead' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
