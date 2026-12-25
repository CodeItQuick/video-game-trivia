import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const lLMFundamentalsQuizDefinition: QuizDefinition = {
  id: 'llm-fundamentals',
  label: 'How LLMs Work Quiz',
  description: 'How a language model behaves, as measured rather than as pictured.',
  emoji: '🧠',
  buttonColor: 'bg-violet-700 hover:bg-violet-800 focus:bg-violet-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'llm-fundamentals',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'How LLMs Work Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring LLM Practitioner' },
      { below: 2400, title: 'Junior LLM Practitioner' },
      { below: 2850, title: 'Mid-level LLM Practitioner' },
      { below: 3250, title: 'Senior LLM Practitioner' },
      { below: 3700, title: 'Staff LLM Practitioner' },
      { below: Infinity, title: '🏆 Model Whisperer' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
