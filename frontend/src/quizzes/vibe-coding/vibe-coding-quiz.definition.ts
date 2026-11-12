import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import vibeCodingGameOver from './GameOver.vue';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const vibeCodingQuizDefinition: QuizDefinition = {
  id: 'vibe-coding',
  label: 'Vibe Coding Quiz',
  description: 'Software built from prompts without a read of the code, and what happens to it.',
  emoji: '🎛️',
  buttonColor: 'bg-fuchsia-700 hover:bg-fuchsia-800 focus:bg-fuchsia-800',
  totalQuestions: 10,
  releasedOn: '2026-11-01',
  questionerType: 'vibe-coding',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: vibeCodingGameOver,
  statisticsComponent: TieredStatistics,
};
