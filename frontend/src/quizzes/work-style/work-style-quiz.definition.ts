import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import WorkStyleGameOver from './GameOver.vue';
import WorkStyleStatistics from './Statistics.vue';

export const workStyleQuizDefinition: QuizDefinition = {
  id: 'work-style',
  label: 'Work Style & Character Traits',
  emoji: '🧭',
  buttonColor: 'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700',
  totalQuestions: 99,
  questionerType: 'work-style',
  showTags: true,
  answerStyle: 'likert',
  autoAdvance: true,
  answerCount: 5,
  gameOverComponent: WorkStyleGameOver,
  statisticsComponent: WorkStyleStatistics,
};