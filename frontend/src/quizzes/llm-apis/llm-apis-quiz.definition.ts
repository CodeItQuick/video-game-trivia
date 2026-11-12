import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import lLMApisGameOver from './GameOver.vue';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const lLMApisQuizDefinition: QuizDefinition = {
  id: 'llm-apis',
  label: 'Building on LLM APIs Quiz',
  description: 'Tool calls, structured output and caching: what they cost and deliver in practice.',
  emoji: '🔧',
  buttonColor: 'bg-emerald-700 hover:bg-emerald-800 focus:bg-emerald-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'llm-apis',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: lLMApisGameOver,
  statisticsComponent: TieredStatistics,
};
