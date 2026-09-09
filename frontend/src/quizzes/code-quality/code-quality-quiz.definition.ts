import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import CodeQualityGameOver from './GameOver.vue';
import CodeQualityStatistics from './Statistics.vue';

export const codeQualityQuizDefinition: QuizDefinition = {
  id: 'code-quality',
  label: 'Code Quality & Clean Code Quiz',
  description: 'Measures whether you can name the specific flaw in a piece of code, not just dislike it.',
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
  gameOverComponent: CodeQualityGameOver,
  statisticsComponent: CodeQualityStatistics,
};
