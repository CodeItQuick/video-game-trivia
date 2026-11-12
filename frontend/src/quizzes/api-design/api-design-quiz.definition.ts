import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import apiDesignGameOver from './GameOver.vue';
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
  gameOverComponent: apiDesignGameOver,
  statisticsComponent: TieredStatistics,
};
