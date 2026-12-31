import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { roleTestGameOver } from '../../components/role-test-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

/**
The role test. QUIZ-132.

It is in the registry so the Game Over and Statistics screens resolve, and in
`HIDDEN_QUIZ_IDS` so the lobby does not offer it as a twentieth topic. It is
reached from the Backend Developer track, which is the screen it belongs to.
*/
export const backendDeveloperQuizDefinition: QuizDefinition = {
  id: 'backend-developer',
  label: 'Backend Developer Test',
  description: 'Where you stand across the whole backend role, not one corner of it.',
  emoji: '🧭',
  buttonColor: 'bg-accent hover:bg-accent-hover focus:bg-accent-hover',
  totalQuestions: 10,
  releasedOn: '2026-08-31',
  questionerType: 'backend-developer',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: roleTestGameOver('Backend Developer'),
  statisticsComponent: TieredStatistics,
};
