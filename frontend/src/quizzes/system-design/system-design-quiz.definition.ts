import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const systemDesignQuizDefinition: QuizDefinition = {
  id: 'system-design',
  label: 'System Design Quiz',
  description: 'Defending a design under a constraint you did not choose.',
  emoji: '🏗️',
  buttonColor: 'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-04',
  questionerType: 'system-design',
  // QUIZ-187. Round 1 put every category past ten answerable questions and into
  // all four tiers, so the picker is honest now and was not before.
  topicsPickable: true,
  answerStyle: 'multiple-choice',
  answerCount: 4,
  gameOverComponent: rankedGameOver({
    quizName: 'System Design Quiz',
    ranks: [
      { below: 2000, title: 'Systems Novice' },
      { below: 2500, title: 'Solutions Architect' },
      { below: 3000, title: 'Principal Architect' },
      { below: 3500, title: 'Staff Architect' },
      { below: 4000, title: 'Distinguished Architect' },
      { below: Infinity, title: '🏆 Systems Legend' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
