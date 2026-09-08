import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import observabilityGameOver from './GameOver.vue';
import observabilityStatistics from './Statistics.vue';

export const observabilityQuizDefinition: QuizDefinition = {
  id: 'observability',
  label: 'Observability Quiz',
  description: 'Measures whether you could diagnose your own service at three in the morning.',
  emoji: '🔭',
  buttonColor: 'bg-cyan-700 hover:bg-cyan-800 focus:bg-cyan-800',
  totalQuestions: 10,
  releasedOn: '2026-08-30',
  questionerType: 'observability',
  // QUIZ-206. Round 1 put every category past sixteen questions and into all
  // four tiers, so the picker is honest now and was not before.
  topicsPickable: true,
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: observabilityGameOver,
  statisticsComponent: observabilityStatistics,
};
