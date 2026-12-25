import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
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
  gameOverComponent: rankedGameOver({
    quizName: 'Vibe Coding Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Vibe Coder' },
      { below: 2400, title: 'Junior Vibe Coder' },
      { below: 2850, title: 'Mid-level Vibe Coder' },
      { below: 3250, title: 'Senior Vibe Coder' },
      { below: 3700, title: 'Staff Vibe Coder' },
      { below: Infinity, title: '🏆 Vibe Architect' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
