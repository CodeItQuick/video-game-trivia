import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const promptingQuizDefinition: QuizDefinition = {
  id: 'prompting',
  label: 'Prompting Quiz',
  description: 'Which prompting habits change model output, and which only feel like they do.',
  emoji: '💬',
  buttonColor: 'bg-indigo-700 hover:bg-indigo-800 focus:bg-indigo-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'prompting',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Prompting Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Prompt Writer' },
      { below: 2400, title: 'Junior Prompt Writer' },
      { below: 2850, title: 'Mid-level Prompt Writer' },
      { below: 3250, title: 'Senior Prompt Writer' },
      { below: 3700, title: 'Staff Prompt Writer' },
      { below: Infinity, title: '🏆 Prompt Craftsperson' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
