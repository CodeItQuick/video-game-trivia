import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import WorkStyleGameOver from './GameOver.vue';
import WorkStyleStatistics from './QuizStatistics.vue';

export const workStyleQuizDefinition: QuizDefinition = {
  id: 'work-style',
  label: 'Work Style & Character Traits',
  description: 'Maps how you work across nine factors. There is no score and no right answer.',
  emoji: '🧭',
  buttonColor: 'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700',
  totalQuestions: 99,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-07-25',
  questionerType: 'work-style',
  answerStyle: 'likert',
  answerCount: 5,
  gameOverComponent: WorkStyleGameOver,
  statisticsComponent: WorkStyleStatistics,
};