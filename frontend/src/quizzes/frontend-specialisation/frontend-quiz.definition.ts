import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import FrontendGameOver from './GameOver.vue';
import FrontendStatistics from './Statistics.vue';

export const frontendQuizDefinition: QuizDefinition = {
  id: 'frontend',
  label: 'Frontend Specialisation Quiz',
  description: 'Measures browser, layout and rendering knowledge beyond the framework of the week.',
  emoji: '🎨',
  buttonColor: 'bg-amber-500 hover:bg-amber-600 focus:bg-amber-600',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-05',
  questionerType: 'frontend',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: FrontendGameOver,
  statisticsComponent: FrontendStatistics,
};
