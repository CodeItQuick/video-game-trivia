import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const pilotDeliveryQuizDefinition: QuizDefinition = {
  id: 'pilot-delivery',
  label: 'Pilots & Handover Quiz',
  description: 'Taking a customer pilot to production and handing it to the team that keeps it.',
  emoji: '🚀',
  buttonColor: 'bg-accent hover:bg-accent-hover focus:bg-accent-hover',
  totalQuestions: 10,
  releasedOn: '2026-12-19',
  questionerType: 'pilot-delivery',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Pilots & Handover Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Delivery Engineer' },
      { below: 2400, title: 'Junior Delivery Engineer' },
      { below: 2850, title: 'Mid-level Delivery Engineer' },
      { below: 3250, title: 'Senior Delivery Engineer' },
      { below: 3700, title: 'Staff Delivery Engineer' },
      { below: Infinity, title: '🏆 Delivery Lead' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
