import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const securityQuizDefinition: QuizDefinition = {
  id: 'security',
  label: 'Security Awareness Quiz',
  description: 'Spotting the vulnerability before it is a headline.',
  emoji: '🔒',
  buttonColor: 'bg-red-600 hover:bg-red-700 focus:bg-red-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-05',
  questionerType: 'security',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: rankedGameOver({
    quizName: 'Security Awareness Quiz',
    ranks: [
      { below: 2000, title: 'Script Kiddie' },
      { below: 2500, title: 'Security Analyst' },
      { below: 3000, title: 'Penetration Tester' },
      { below: 3500, title: 'Security Engineer' },
      { below: 4000, title: 'Red Team Lead' },
      { below: Infinity, title: '🏆 CISO Legend' },
    ],
  }),
  statisticsComponent: TieredStatistics,
  topicsPickable: true,
};
