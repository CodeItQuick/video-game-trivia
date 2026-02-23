import { developerQuizDefinition } from '../quizzes/developer/developer-quiz.definition';
import { mbtiQuizDefinition } from '../quizzes/mbti/mbti-quiz.definition';

export interface QuizDefinition {
  id: string;
  label: string;
  emoji: string;
  buttonColor: string;
  totalQuestions: number;
  questionerType: string;
  showTags: boolean;
  answerStyle: 'multiple-choice' | 'likert';
  autoAdvance: boolean;
}

export const quizRegistry: QuizDefinition[] = [
  developerQuizDefinition,
  mbtiQuizDefinition,
];
