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

/**
 * Quizzes a player must not be able to start. QUIZ-108: the MBTI quiz awards
 * MMR for agreeing with its statements and names a correct answer on a survey
 * that has none. The other two Likert surveys score the same way, so every
 * personality assessment is out of reach until that scoring is fixed. Empty
 * this list to put them back.
 *
 * The registry above keeps every quiz, hidden ones included, because four views
 * look a definition up in it by questionerType and a miss falls through to the
 * developer views. Only the lobby reads the filtered list.
 */
export const HIDDEN_QUIZ_IDS: readonly string[] = ['mbti', 'work-style', 'leadership'];

/** The quizzes the lobby offers. */
export const playableQuizzes: QuizDefinition[] =
  quizRegistry.filter(quiz => !HIDDEN_QUIZ_IDS.includes(quiz.id));