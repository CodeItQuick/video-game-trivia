import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import aiAssistedDeveloperGameOver from './GameOver.vue';
import aiAssistedDeveloperStatistics from './Statistics.vue';

/**
 * The role test for the second track, E24. It is in the registry so the Game
 * Over and Statistics screens resolve, and it is reached from the AI-Assisted
 * Developer track.
 */
export const aiAssistedDeveloperQuizDefinition: QuizDefinition = {
  id: 'ai-assisted-developer',
  label: 'AI-Assisted Developer Test',
  description: 'Measures where you stand across the whole AI-assisted developer role, not one corner of it.',
  emoji: '🧭',
  buttonColor: 'bg-sage hover:bg-sage-hover focus:bg-sage-hover',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-assisted-developer',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: aiAssistedDeveloperGameOver,
  statisticsComponent: aiAssistedDeveloperStatistics,
};
