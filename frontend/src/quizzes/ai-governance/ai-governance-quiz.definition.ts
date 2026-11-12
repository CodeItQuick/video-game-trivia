import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import aIGovernanceGameOver from './GameOver.vue';
import aIGovernanceStatistics from './Statistics.vue';

export const aIGovernanceQuizDefinition: QuizDefinition = {
  id: 'ai-governance',
  label: 'Responsible AI Quiz',
  description: 'Measures whether you know what licensing, privacy and regulation require of AI-assisted development in practice.',
  emoji: '🏛️',
  buttonColor: 'bg-fuchsia-700 hover:bg-fuchsia-800 focus:bg-fuchsia-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-governance',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: aIGovernanceGameOver,
  statisticsComponent: aIGovernanceStatistics,
};
