import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const aICodeReviewQuizDefinition: QuizDefinition = {
  id: 'ai-code-review',
  label: 'Reviewing AI-Generated Code Quiz',
  description: 'Where generated code goes wrong, and what a review of it misses.',
  emoji: '🔍',
  buttonColor: 'bg-rose-700 hover:bg-rose-800 focus:bg-rose-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-code-review',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Reviewing AI-Generated Code Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring AI Code Reviewer' },
      { below: 2500, title: 'Junior AI Code Reviewer' },
      { below: 3000, title: 'Mid-level AI Code Reviewer' },
      { below: 3500, title: 'Senior AI Code Reviewer' },
      { below: 4000, title: 'Staff AI Code Reviewer' },
      { below: Infinity, title: '🏆 Gatekeeper' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
