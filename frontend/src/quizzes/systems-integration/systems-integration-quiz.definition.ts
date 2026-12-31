import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const systemsIntegrationQuizDefinition: QuizDefinition = {
  id: 'systems-integration',
  label: 'Systems Integration Quiz',
  description: 'Integration with customer systems you do not own, and how those integrations fail.',
  emoji: '🔌',
  buttonColor: 'bg-accent hover:bg-accent-hover focus:bg-accent-hover',
  totalQuestions: 10,
  releasedOn: '2026-12-19',
  questionerType: 'systems-integration',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Systems Integration Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Integration Engineer' },
      { below: 2400, title: 'Junior Integration Engineer' },
      { below: 2850, title: 'Mid-level Integration Engineer' },
      { below: 3250, title: 'Senior Integration Engineer' },
      { below: 3700, title: 'Staff Integration Engineer' },
      { below: Infinity, title: '🏆 Integration Architect' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
