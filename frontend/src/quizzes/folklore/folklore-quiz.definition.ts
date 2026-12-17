import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import FolkloreGameOver from './GameOver.vue';
import FolkloreStatistics from './QuizStatistics.vue';

export const folkloreQuizDefinition: QuizDefinition = {
  id: 'folklore',
  label: 'Folklore Hunt',
  description: 'Engineering claims with evidence behind them, against claims that are only repeated.',
  emoji: '🕵️',
  buttonColor: 'bg-amber-600 hover:bg-amber-700 focus:bg-amber-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-08-30',
  questionerType: 'folklore',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: FolkloreGameOver,
  statisticsComponent: FolkloreStatistics,
};
