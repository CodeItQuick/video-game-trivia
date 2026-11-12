import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const databasesQuizDefinition: QuizDefinition = {
  id: 'databases',
  label: 'Databases & SQL Quiz',
  description: 'What a query costs, before you run it.',
  emoji: '🗄️',
  buttonColor: 'bg-sky-700 hover:bg-sky-800 focus:bg-sky-800',
  totalQuestions: 10,
  releasedOn: '2026-08-30',
  questionerType: 'databases',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: rankedGameOver({
    quizName: 'Databases & SQL Quiz',
    ranks: [
      { below: 2000, title: 'Schema Novice' },
      { below: 2500, title: 'Application Developer' },
      { below: 3000, title: 'Backend Engineer' },
      { below: 3500, title: 'Database Engineer' },
      { below: 4000, title: 'Principal Data Engineer' },
      { below: Infinity, title: '🏆 Query Plan Whisperer' },
    ],
  }),
  statisticsComponent: TieredStatistics,
  topicsPickable: true,
};
