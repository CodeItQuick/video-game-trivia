import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import DevOpsGameOver from './GameOver.vue';
import DevOpsStatistics from './Statistics.vue';

export const devopsQuizDefinition: QuizDefinition = {
  id: 'devops',
  label: 'DevOps & Cloud Quiz',
  description: 'Measures whether you understand what happens between a merged commit and a serving process.',
  emoji: '☁️',
  buttonColor: 'bg-orange-600 hover:bg-orange-700 focus:bg-orange-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-04',
  questionerType: 'devops',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: DevOpsGameOver,
  statisticsComponent: DevOpsStatistics,
};
