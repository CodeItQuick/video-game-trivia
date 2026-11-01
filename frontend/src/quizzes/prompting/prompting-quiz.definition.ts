import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import promptingGameOver from './GameOver.vue';
import promptingStatistics from './Statistics.vue';

export const promptingQuizDefinition: QuizDefinition = {
  id: 'prompting',
  label: 'Prompting Quiz',
  description: 'Measures whether you know which prompting habits change model output and which only feel like they do.',
  emoji: '💬',
  buttonColor: 'bg-indigo-700 hover:bg-indigo-800 focus:bg-indigo-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'prompting',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: promptingGameOver,
  statisticsComponent: promptingStatistics,
};
