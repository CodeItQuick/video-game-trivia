import type { QuizDefinition } from '../../quiz-registry/quiz-registry';

export const developerQuizDefinition: QuizDefinition = {
  id: 'developer',
  label: 'Senior Developer Quiz',
  emoji: '📊',
  buttonColor: 'bg-blue-600 hover:bg-blue-700 focus:bg-blue-700',
  totalQuestions: 10,
  questionerType: 'developer',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
};
