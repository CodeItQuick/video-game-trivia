import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import lLMFundamentalsGameOver from './GameOver.vue';
import lLMFundamentalsStatistics from './Statistics.vue';

export const lLMFundamentalsQuizDefinition: QuizDefinition = {
  id: 'llm-fundamentals',
  label: 'How LLMs Work Quiz',
  description: 'Measures whether your picture of how a language model behaves matches what has been measured.',
  emoji: '🧠',
  buttonColor: 'bg-violet-700 hover:bg-violet-800 focus:bg-violet-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'llm-fundamentals',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: lLMFundamentalsGameOver,
  statisticsComponent: lLMFundamentalsStatistics,
};
