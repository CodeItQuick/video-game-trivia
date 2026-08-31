import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import DSAGameOver from './GameOver.vue';
import DSAStatistics from './Statistics.vue';

export const dsaQuizDefinition: QuizDefinition = {
  id: 'dsa',
  label: 'Data Structures & Algorithms Quiz',
  description: 'Measures whether you can pick the right structure and say what it costs.',
  emoji: '🧮',
  buttonColor: 'bg-indigo-600 hover:bg-indigo-700 focus:bg-indigo-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-05',
  questionerType: 'dsa',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: DSAGameOver,
  statisticsComponent: DSAStatistics,
};
