import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const observabilityQuizDefinition: QuizDefinition = {
  id: 'observability',
  label: 'Observability Quiz',
  description: 'Diagnosing your own service at three in the morning.',
  emoji: '🔭',
  buttonColor: 'bg-cyan-700 hover:bg-cyan-800 focus:bg-cyan-800',
  totalQuestions: 10,
  releasedOn: '2026-08-30',
  questionerType: 'observability',
  // QUIZ-206. Round 1 put every category past sixteen questions and into all
  // four tiers, so the picker is honest now and was not before.
  topicsPickable: true,
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: rankedGameOver({
    quizName: 'Observability Quiz',
    ranks: [
      { below: 2000, title: 'Log Reader' },
      { below: 2500, title: 'On-Call Developer' },
      { below: 3000, title: 'Service Owner' },
      { below: 3500, title: 'Site Reliability Engineer' },
      { below: 4000, title: 'Principal SRE' },
      { below: Infinity, title: '🏆 Incident Whisperer' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
