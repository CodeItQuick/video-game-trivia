import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import SystemDesignGameOver from './GameOver.vue';
import SystemDesignStatistics from './Statistics.vue';

export const systemDesignQuizDefinition: QuizDefinition = {
  id: 'system-design',
  label: 'System Design Quiz',
  emoji: '🏗️',
  buttonColor: 'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700',
  totalQuestions: 10,
  questionerType: 'system-design',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 6,
  gameOverComponent: SystemDesignGameOver,
  statisticsComponent: SystemDesignStatistics,
};
