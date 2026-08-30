import type { Component } from 'vue';
import { developerQuizDefinition } from '../quizzes/developer/developer-quiz.definition';
import { mbtiQuizDefinition } from '../quizzes/mbti/mbti-quiz.definition';
import { systemDesignQuizDefinition } from '../quizzes/system-design/system-design-quiz.definition';
import { devopsQuizDefinition } from '../quizzes/devops/devops-quiz.definition';
import { agileQuizDefinition } from '../quizzes/agile/agile-quiz.definition';
import { securityQuizDefinition } from '../quizzes/security/security-quiz.definition';
import { dsaQuizDefinition } from '../quizzes/dsa/dsa-quiz.definition';
import { frontendQuizDefinition } from '../quizzes/frontend-specialisation/frontend-quiz.definition';
import { codeQualityQuizDefinition } from '../quizzes/code-quality/code-quality-quiz.definition';
import { cleanCodeBookQuizDefinition } from '../quizzes/clean-code-book/clean-code-book-quiz.definition';
import { softwareTestingQuizDefinition } from '../quizzes/software-testing/software-testing-quiz.definition';
import { workStyleQuizDefinition } from '../quizzes/work-style/work-style-quiz.definition';
import { leadershipQuizDefinition } from '../quizzes/leadership/leadership-quiz.definition';

export interface QuizDefinition {
  id: string;
  label: string;
  emoji: string;
  buttonColor: string;
  totalQuestions: number;
  questionerType: string;
  answerStyle: 'multiple-choice' | 'likert';
  answerCount: number;
  /** Overrides the derived estimate shown on the lobby card, in minutes. */
  estimatedMinutes?: number;
  gameOverComponent: Component;
  statisticsComponent: Component;
}

export const quizRegistry: QuizDefinition[] = [
  developerQuizDefinition,
  mbtiQuizDefinition,
  systemDesignQuizDefinition,
  devopsQuizDefinition,
  agileQuizDefinition,
  securityQuizDefinition,
  dsaQuizDefinition,
  frontendQuizDefinition,
  codeQualityQuizDefinition,
  cleanCodeBookQuizDefinition,
  softwareTestingQuizDefinition,
  workStyleQuizDefinition,
  leadershipQuizDefinition,
];