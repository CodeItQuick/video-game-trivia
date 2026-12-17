import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import LeadershipGameOver from './GameOver.vue';
import LeadershipStatistics from './QuizStatistics.vue';

export const leadershipQuizDefinition: QuizDefinition = {
  id: 'leadership',
  label: 'Leadership & Communication Style',
  description: 'Maps how you lead across four dimensions. There is no score and no right answer.',
  emoji: '🧭',
  buttonColor: 'bg-amber-600 hover:bg-amber-700 focus:bg-amber-700',
  totalQuestions: 24,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-08-29',
  questionerType: 'leadership',
  answerStyle: 'likert',
  answerCount: 4,
  gameOverComponent: LeadershipGameOver,
  statisticsComponent: LeadershipStatistics,
};
