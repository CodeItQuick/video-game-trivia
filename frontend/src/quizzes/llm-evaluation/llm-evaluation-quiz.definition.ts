import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import lLMEvaluationGameOver from './GameOver.vue';
import lLMEvaluationStatistics from './Statistics.vue';

export const lLMEvaluationQuizDefinition: QuizDefinition = {
  id: 'llm-evaluation',
  label: 'Evaluating LLM Output Quiz',
  description: 'Measures whether you can tell when an evaluation of model output deserves to be trusted.',
  emoji: '⚖️',
  buttonColor: 'bg-cyan-700 hover:bg-cyan-800 focus:bg-cyan-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'llm-evaluation',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: lLMEvaluationGameOver,
  statisticsComponent: lLMEvaluationStatistics,
};
