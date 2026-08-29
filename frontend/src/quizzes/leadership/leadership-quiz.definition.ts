import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import LeadershipGameOver from './GameOver.vue';
import LeadershipStatistics from './Statistics.vue';

export const leadershipQuizDefinition: QuizDefinition = {
  id: 'leadership',
  label: 'Leadership & Communication Style',
  emoji: '🧭',
  buttonColor: 'bg-amber-600 hover:bg-amber-700 focus:bg-amber-700',
  totalQuestions: 24,
  questionerType: 'leadership',
  showTags: false,
  answerStyle: 'likert',
  autoAdvance: true,
  answerCount: 4,
  gameOverComponent: LeadershipGameOver,
  statisticsComponent: LeadershipStatistics,
};
