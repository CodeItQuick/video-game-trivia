import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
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
  gameOverComponent: rankedGameOver({
    quizName: 'Agents & Tool Use Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Agent Builder' },
      { below: 2500, title: 'Junior Agent Builder' },
      { below: 3000, title: 'Mid-level Agent Builder' },
      { below: 3500, title: 'Senior Agent Builder' },
      { below: 4000, title: 'Staff Agent Builder' },
      { below: Infinity, title: '🏆 Agent Architect' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
