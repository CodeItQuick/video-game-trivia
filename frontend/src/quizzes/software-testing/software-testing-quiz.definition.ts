import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import SoftwareTestingGameOver from './GameOver.vue';
import SoftwareTestingStatistics from './Statistics.vue';

export const softwareTestingQuizDefinition: QuizDefinition = {
  id: 'software-testing',
  label: 'Software Testing Practices Quiz',
  emoji: '🧪',
  buttonColor: 'bg-indigo-600 hover:bg-indigo-700 focus:bg-indigo-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-07-12',
  questionerType: 'software-testing',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  estimatedMinutes: 3,
  gameOverComponent: SoftwareTestingGameOver,
  statisticsComponent: SoftwareTestingStatistics,
};