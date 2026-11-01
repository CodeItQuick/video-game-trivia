import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import contextRetrievalGameOver from './GameOver.vue';
import contextRetrievalStatistics from './Statistics.vue';

export const contextRetrievalQuizDefinition: QuizDefinition = {
  id: 'context-retrieval',
  label: 'Context & Retrieval Quiz',
  description: 'Measures whether you know what retrieval and a long context actually buy a model, and where they fail.',
  emoji: '📚',
  buttonColor: 'bg-sky-700 hover:bg-sky-800 focus:bg-sky-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'context-retrieval',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: contextRetrievalGameOver,
  statisticsComponent: contextRetrievalStatistics,
  topicsPickable: true,
};
