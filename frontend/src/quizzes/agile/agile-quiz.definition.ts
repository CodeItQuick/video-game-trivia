import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const agileQuizDefinition: QuizDefinition = {
  id: 'agile',
  label: 'Agile & Team Practices Quiz',
  description: 'Telling an agile practice from the ceremony that replaced it.',
  emoji: '🔄',
  buttonColor: 'bg-green-600 hover:bg-green-700 focus:bg-green-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-05',
  questionerType: 'agile',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  // Six categories, each past ten questions since round 1 of E21. QUIZ-260.
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Agile & Team Practices Quiz',
    ranks: [
      { below: 2000, title: 'Sprint Team Member' },
      { below: 2500, title: 'Scrum Master' },
      { below: 3000, title: 'Senior Scrum Master' },
      { below: 3500, title: 'Agile Coach' },
      { below: 4000, title: 'Enterprise Agile Coach' },
      { below: Infinity, title: '🏆 Agile Legend' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
