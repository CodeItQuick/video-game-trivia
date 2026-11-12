import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const aIGovernanceQuizDefinition: QuizDefinition = {
  id: 'ai-governance',
  label: 'Responsible AI Quiz',
  description: 'Licensing, privacy and regulation, and what they require of AI-assisted development in practice.',
  emoji: '🏛️',
  buttonColor: 'bg-fuchsia-700 hover:bg-fuchsia-800 focus:bg-fuchsia-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-governance',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Responsible AI Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring AI Steward' },
      { below: 2500, title: 'Junior AI Steward' },
      { below: 3000, title: 'Mid-level AI Steward' },
      { below: 3500, title: 'Senior AI Steward' },
      { below: 4000, title: 'Staff AI Steward' },
      { below: Infinity, title: '🏆 Responsible AI Lead' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
