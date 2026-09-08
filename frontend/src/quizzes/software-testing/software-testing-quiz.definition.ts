import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import SoftwareTestingGameOver from './GameOver.vue';
import SoftwareTestingStatistics from './Statistics.vue';

export const softwareTestingQuizDefinition: QuizDefinition = {
  id: 'software-testing',
  label: 'Software Testing Practices Quiz',
  description: 'Measures whether you can say what a test proves, and what it only appears to prove.',
  emoji: '🧪',
  buttonColor: 'bg-indigo-600 hover:bg-indigo-700 focus:bg-indigo-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-07-12',
  questionerType: 'software-testing',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  // QUIZ-159. The first bank grouped into six categories.
  topicsPickable: true,
  gameOverComponent: SoftwareTestingGameOver,
  statisticsComponent: SoftwareTestingStatistics,
};