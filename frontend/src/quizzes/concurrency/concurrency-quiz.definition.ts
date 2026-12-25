import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const concurrencyQuizDefinition: QuizDefinition = {
  id: 'concurrency',
  label: 'Concurrency Quiz',
  description: 'The interleaving that makes correct-looking code wrong.',
  emoji: '🧵',
  buttonColor: 'bg-violet-700 hover:bg-violet-800 focus:bg-violet-800',
  totalQuestions: 10,
  releasedOn: '2026-08-30',
  questionerType: 'concurrency',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Concurrency Quiz',
    ranks: [
      { below: 2000, title: 'Single Threaded' },
      { below: 2400, title: 'Application Developer' },
      { below: 2850, title: 'Concurrent Developer' },
      { below: 3250, title: 'Systems Engineer' },
      { below: 3700, title: 'Principal Systems Engineer' },
      { below: Infinity, title: '🏆 Race Condition Seer' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
