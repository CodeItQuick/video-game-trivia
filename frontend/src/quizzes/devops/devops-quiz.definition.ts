import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const devopsQuizDefinition: QuizDefinition = {
  id: 'devops',
  label: 'DevOps & Cloud Quiz',
  description: 'Everything between a merged commit and a serving process.',
  emoji: '☁️',
  buttonColor: 'bg-orange-600 hover:bg-orange-700 focus:bg-orange-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-04',
  questionerType: 'devops',
  // QUIZ-241. Both conditions from bank-grid.mjs are met after round 1: no
  // category-by-tier cell is empty, and every category holds well past ten
  // answerable questions, so a drafted sitting cannot refuse after the pick.
  topicsPickable: true,
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: rankedGameOver({
    quizName: 'DevOps & Cloud Quiz',
    ranks: [
      { below: 2000, title: 'On-Call Rookie' },
      { below: 2500, title: 'Site Reliability Engineer' },
      { below: 3000, title: 'Senior SRE' },
      { below: 3500, title: 'Platform Engineer' },
      { below: 4000, title: 'Staff Platform Engineer' },
      { below: Infinity, title: '🔥 Reliability Legend' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
