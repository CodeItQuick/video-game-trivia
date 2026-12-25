import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const aISecurityQuizDefinition: QuizDefinition = {
  id: 'ai-security',
  label: 'AI Security Quiz',
  description: 'How systems that run a model are attacked, and which defences hold.',
  emoji: '🛡️',
  buttonColor: 'bg-red-700 hover:bg-red-800 focus:bg-red-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-security',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'AI Security Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring AI Security Engineer' },
      { below: 2400, title: 'Junior AI Security Engineer' },
      { below: 2850, title: 'Mid-level AI Security Engineer' },
      { below: 3250, title: 'Senior AI Security Engineer' },
      { below: 3700, title: 'Staff AI Security Engineer' },
      { below: Infinity, title: '🏆 Red Team Lead' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
