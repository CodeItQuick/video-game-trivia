import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const apiDesignQuizDefinition: QuizDefinition = {
  id: 'api-design',
  label: 'APIs & HTTP Quiz',
  description: 'Interfaces that can change without breaking their callers.',
  emoji: '🔌',
  buttonColor: 'bg-teal-700 hover:bg-teal-800 focus:bg-teal-800',
  totalQuestions: 10,
  releasedOn: '2026-08-30',
  questionerType: 'api-design',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'APIs & HTTP Quiz',
    ranks: [
      { below: 2000, title: 'Endpoint Caller' },
      { below: 2500, title: 'API Consumer' },
      { below: 3000, title: 'API Developer' },
      { below: 3500, title: 'API Designer' },
      { below: 4000, title: 'Principal API Architect' },
      { below: Infinity, title: '🏆 Contract Keeper' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
