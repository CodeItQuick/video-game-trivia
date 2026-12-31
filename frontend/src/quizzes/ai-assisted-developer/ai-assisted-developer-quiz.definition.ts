import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { roleTestGameOver } from '../../components/role-test-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

/**
The role test for the second track, E24. It is in the registry so the Game
Over and Statistics screens resolve, and it is reached from the AI-Assisted
Developer track.
*/
export const aiAssistedDeveloperQuizDefinition: QuizDefinition = {
  id: 'ai-assisted-developer',
  label: 'AI-Assisted Developer Test',
  description: 'Where you stand across the whole AI-assisted developer role, not one corner of it.',
  emoji: '🧭',
  buttonColor: 'bg-accent hover:bg-accent-hover focus:bg-accent-hover',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-assisted-developer',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: roleTestGameOver('AI-Assisted Developer'),
  statisticsComponent: TieredStatistics,
};
