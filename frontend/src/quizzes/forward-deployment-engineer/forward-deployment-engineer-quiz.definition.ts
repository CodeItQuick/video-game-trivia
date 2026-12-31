import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { roleTestGameOver } from '../../components/role-test-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

/**
The role test for the third track, E69. It is in the registry so the Game
Over and Statistics screens resolve, and it is reached from the Forward
Deployment Engineer track.
*/
export const forwardDeploymentEngineerQuizDefinition: QuizDefinition = {
  id: 'forward-deployment-engineer',
  label: 'Forward Deployment Engineer Test',
  description: 'Where you stand across the whole forward deployment engineer role, not one corner of it.',
  emoji: '🛰️',
  buttonColor: 'bg-accent hover:bg-accent-hover focus:bg-accent-hover',
  totalQuestions: 10,
  releasedOn: '2026-12-19',
  questionerType: 'forward-deployment-engineer',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: roleTestGameOver('Forward Deployment Engineer'),
  statisticsComponent: TieredStatistics,
};
