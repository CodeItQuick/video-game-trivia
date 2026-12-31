import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const solutionScopingQuizDefinition: QuizDefinition = {
  id: 'solution-scoping',
  label: 'Solution Scoping Quiz',
  description: 'Turning an estimate into a scope, a price and a build-or-buy choice that holds.',
  emoji: '📏',
  buttonColor: 'bg-accent hover:bg-accent-hover focus:bg-accent-hover',
  totalQuestions: 10,
  releasedOn: '2026-12-19',
  questionerType: 'solution-scoping',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Solution Scoping Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Scoping Engineer' },
      { below: 2400, title: 'Junior Scoping Engineer' },
      { below: 2850, title: 'Mid-level Scoping Engineer' },
      { below: 3250, title: 'Senior Scoping Engineer' },
      { below: 3700, title: 'Staff Scoping Engineer' },
      { below: Infinity, title: '🏆 Solutions Architect' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
