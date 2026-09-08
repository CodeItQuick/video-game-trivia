import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import SystemDesignGameOver from './GameOver.vue';
import SystemDesignStatistics from './Statistics.vue';

export const systemDesignQuizDefinition: QuizDefinition = {
  id: 'system-design',
  label: 'System Design Quiz',
  description: 'Measures whether you can defend a design under a constraint you did not choose.',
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
  gameOverComponent: SystemDesignGameOver,
  statisticsComponent: SystemDesignStatistics,
};
