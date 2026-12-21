import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const frontendQuizDefinition: QuizDefinition = {
  id: 'frontend',
  label: 'Frontend Specialisation Quiz',
  description: 'Browser, layout and rendering knowledge beyond the framework of the week.',
  emoji: '🎨',
  buttonColor: 'bg-amber-500 hover:bg-amber-600 focus:bg-amber-600',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-04-05',
  questionerType: 'frontend',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Frontend Specialisation Quiz',
    ranks: [
      { below: 2000, title: 'HTML Tinkerer' },
      { below: 2500, title: 'UI Developer' },
      { below: 3000, title: 'Frontend Developer' },
      { below: 3500, title: 'Senior Frontend Engineer' },
      { below: 4000, title: 'Lead Frontend Engineer' },
      { below: Infinity, title: '🏆 Frontend Legend' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
