import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import FrontendGameOver from './GameOver.vue';
import FrontendStatistics from './Statistics.vue';

export const frontendQuizDefinition: QuizDefinition = {
  id: 'frontend',
  label: 'Frontend Specialisation Quiz',
  emoji: '🎨',
  buttonColor: 'bg-amber-500 hover:bg-amber-600 focus:bg-amber-600',
  totalQuestions: 10,
  questionerType: 'frontend',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 4,
  gameOverComponent: FrontendGameOver,
  statisticsComponent: FrontendStatistics,
};
