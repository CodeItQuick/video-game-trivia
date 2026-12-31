import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const customerDiscoveryQuizDefinition: QuizDefinition = {
  id: 'customer-discovery',
  label: 'Customer Discovery Quiz',
  description: 'Finding the real problem and the real user before you build for a customer.',
  emoji: '🔎',
  buttonColor: 'bg-accent hover:bg-accent-hover focus:bg-accent-hover',
  totalQuestions: 10,
  releasedOn: '2026-12-19',
  questionerType: 'customer-discovery',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Customer Discovery Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Discovery Engineer' },
      { below: 2400, title: 'Junior Discovery Engineer' },
      { below: 2850, title: 'Mid-level Discovery Engineer' },
      { below: 3250, title: 'Senior Discovery Engineer' },
      { below: 3700, title: 'Staff Discovery Engineer' },
      { below: Infinity, title: '🏆 Discovery Lead' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
