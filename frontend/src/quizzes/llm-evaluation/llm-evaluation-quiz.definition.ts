import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const lLMEvaluationQuizDefinition: QuizDefinition = {
  id: 'llm-evaluation',
  label: 'Evaluating LLM Output Quiz',
  description: 'When an evaluation of model output deserves to be trusted.',
  emoji: '⚖️',
  buttonColor: 'bg-cyan-700 hover:bg-cyan-800 focus:bg-cyan-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'llm-evaluation',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Evaluating LLM Output Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Eval Engineer' },
      { below: 2400, title: 'Junior Eval Engineer' },
      { below: 2850, title: 'Mid-level Eval Engineer' },
      { below: 3250, title: 'Senior Eval Engineer' },
      { below: 3700, title: 'Staff Eval Engineer' },
      { below: Infinity, title: '🏆 Eval Architect' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
