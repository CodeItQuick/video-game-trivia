import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import FrontendGameOver from './GameOver.vue';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const frontendQuizDefinition: QuizDefinition = {
  id: 'frontend',
  label: 'Frontend Specialisation Quiz',
  description: 'Browser, layout and rendering knowledge beyond the framework of the week.',
  emoji: '🎨',
  buttonColor: 'bg-amber-500 hover:bg-amber-600 focus:bg-amber-600',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-05',
  questionerType: 'frontend',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: FrontendGameOver,
  statisticsComponent: TieredStatistics,
};
