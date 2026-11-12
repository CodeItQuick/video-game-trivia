import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import aISecurityGameOver from './GameOver.vue';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const aISecurityQuizDefinition: QuizDefinition = {
  id: 'ai-security',
  label: 'AI Security Quiz',
  description: 'How systems that run a model are attacked, and which defences hold.',
  emoji: '🛡️',
  buttonColor: 'bg-red-700 hover:bg-red-800 focus:bg-red-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-security',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: aISecurityGameOver,
  statisticsComponent: TieredStatistics,
};
