import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const lLMApisQuizDefinition: QuizDefinition = {
  id: 'llm-apis',
  label: 'Building on LLM APIs Quiz',
  description: 'Tool calls, structured output and caching: what they cost and deliver in practice.',
  emoji: '🔧',
  buttonColor: 'bg-emerald-700 hover:bg-emerald-800 focus:bg-emerald-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'llm-apis',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Building on LLM APIs Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring LLM Integrator' },
      { below: 2500, title: 'Junior LLM Integrator' },
      { below: 3000, title: 'Mid-level LLM Integrator' },
      { below: 3500, title: 'Senior LLM Integrator' },
      { below: 4000, title: 'Staff LLM Integrator' },
      { below: Infinity, title: '🏆 Platform Builder' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
