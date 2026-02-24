import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import MbtiGameOver from './GameOver.vue';
import MbtiStatistics from './Statistics.vue';

export const mbtiQuizDefinition: QuizDefinition = {
  id: 'mbti',
  label: 'MBTI Personality Quiz',
  emoji: '🧠',
  buttonColor: 'bg-purple-600 hover:bg-purple-700 focus:bg-purple-700',
  totalQuestions: 24,
  questionerType: 'mbti',
  showTags: false,
  answerStyle: 'likert',
  autoAdvance: true,
  answerCount: 4,
  gameOverComponent: MbtiGameOver,
  statisticsComponent: MbtiStatistics,
};
