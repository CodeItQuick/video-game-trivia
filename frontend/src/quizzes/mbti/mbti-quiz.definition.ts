import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import MbtiGameOver from './GameOver.vue';
import MbtiStatistics from './QuizStatistics.vue';

export const mbtiQuizDefinition: QuizDefinition = {
  id: 'mbti',
  label: 'MBTI Personality Quiz',
  description: 'Maps your preferences across the four MBTI dimensions. There is no score and no right answer.',
  emoji: '🧠',
  buttonColor: 'bg-purple-600 hover:bg-purple-700 focus:bg-purple-700',
  totalQuestions: 24,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-02-22',
  questionerType: 'mbti',
  answerStyle: 'likert',
  answerCount: 4,
  gameOverComponent: MbtiGameOver,
  statisticsComponent: MbtiStatistics,
};
