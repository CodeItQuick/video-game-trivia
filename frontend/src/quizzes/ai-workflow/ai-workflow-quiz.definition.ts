import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const aIWorkflowQuizDefinition: QuizDefinition = {
  id: 'ai-workflow',
  label: 'AI-Assisted Workflow Quiz',
  description: 'AI productivity, as studies of developers measured it rather than as it feels.',
  emoji: '⚡',
  buttonColor: 'bg-amber-700 hover:bg-amber-800 focus:bg-amber-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'ai-workflow',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'AI-Assisted Workflow Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring AI Pair Programmer' },
      { below: 2400, title: 'Junior AI Pair Programmer' },
      { below: 2850, title: 'Mid-level AI Pair Programmer' },
      { below: 3250, title: 'Senior AI Pair Programmer' },
      { below: 3700, title: 'Staff AI Pair Programmer' },
      { below: Infinity, title: '🏆 Workflow Architect' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
