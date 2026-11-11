import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import vibeCodingGameOver from './GameOver.vue';
import vibeCodingStatistics from './Statistics.vue';

export const vibeCodingQuizDefinition: QuizDefinition = {
  id: 'vibe-coding',
  label: 'Vibe Coding Quiz',
  description: 'Measures whether you know what happens to software built from prompts without a read of the code.',
  emoji: '🎛️',
  buttonColor: 'bg-fuchsia-700 hover:bg-fuchsia-800 focus:bg-fuchsia-800',
  totalQuestions: 10,
  releasedOn: '2026-11-01',
  questionerType: 'vibe-coding',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: vibeCodingGameOver,
  statisticsComponent: vibeCodingStatistics,
};
