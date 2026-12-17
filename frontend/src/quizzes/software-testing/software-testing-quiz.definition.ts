import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import SoftwareTestingStatistics from './QuizStatistics.vue';

export const softwareTestingQuizDefinition: QuizDefinition = {
  id: 'software-testing',
  label: 'Software Testing Practices Quiz',
  description: 'What a test proves, and what it only appears to prove.',
  emoji: '🧪',
  buttonColor: 'bg-indigo-600 hover:bg-indigo-700 focus:bg-indigo-700',
  totalQuestions: 10,
  // The day this bank first shipped. QUIZ-085.
  releasedOn: '2026-07-12',
  questionerType: 'software-testing',
  answerStyle: 'multiple-choice',
  answerCount: 4,
  // QUIZ-159. The first bank grouped into six categories.
  topicsPickable: true,
  gameOverComponent: rankedGameOver({
    quizName: 'Software Testing Practices Quiz',
    ranks: [
      { below: 2000, title: 'Junior Tester' },
      { below: 2500, title: 'QA Engineer' },
      { below: 3000, title: 'Senior Test Engineer' },
      { below: 4000, title: 'Staff Test Engineer' },
      { below: Infinity, title: '🏆 Testing Legend' },
    ],
  }),
  statisticsComponent: SoftwareTestingStatistics,
};