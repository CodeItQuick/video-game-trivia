import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const contextRetrievalQuizDefinition: QuizDefinition = {
  id: 'context-retrieval',
  label: 'Context & Retrieval Quiz',
  description: 'Retrieval and long context: what they actually buy a model, and where they fail.',
  emoji: '📚',
  buttonColor: 'bg-sky-700 hover:bg-sky-800 focus:bg-sky-800',
  totalQuestions: 10,
  releasedOn: '2026-10-31',
  questionerType: 'context-retrieval',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: rankedGameOver({
    quizName: 'Context & Retrieval Quiz',
    ranks: [
      { below: 2000, title: 'Aspiring Retrieval Engineer' },
      { below: 2400, title: 'Junior Retrieval Engineer' },
      { below: 2850, title: 'Mid-level Retrieval Engineer' },
      { below: 3250, title: 'Senior Retrieval Engineer' },
      { below: 3700, title: 'Staff Retrieval Engineer' },
      { below: Infinity, title: '🏆 Context Architect' },
    ],
  }),
  statisticsComponent: TieredStatistics,
  topicsPickable: true,
};
