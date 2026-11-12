import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const codeQualityQuizDefinition: QuizDefinition = {
  id: 'code-quality',
  label: 'Code Quality & Clean Code Quiz',
  description: 'Naming the specific flaw in a piece of code, not just disliking it.',
  emoji: '🧹',
  buttonColor: 'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-05-03',
  questionerType: 'code-quality',
  // QUIZ-223. Turned on after round 1 of E19, when every category cleared ten
  // answerable questions and no category-by-tier cell was left empty.
  topicsPickable: true,
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: rankedGameOver({
    quizName: 'Code Quality & Clean Code Quiz',
    ranks: [
      { below: 2000, title: 'Code Reviewer' },
      { below: 2500, title: 'Clean Coder' },
      { below: 3000, title: 'Software Craftsperson' },
      { below: 4000, title: 'Principal Engineer' },
      { below: Infinity, title: '🏆 Clean Code Legend' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
