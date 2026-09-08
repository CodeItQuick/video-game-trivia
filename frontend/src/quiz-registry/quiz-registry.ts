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
import { folkloreQuizDefinition } from '../quizzes/folklore/folklore-quiz.definition';
import { gradeTheClaimQuizDefinition } from '../quizzes/grade-the-claim/grade-the-claim-quiz.definition';
import { databasesQuizDefinition } from '../quizzes/databases/databases-quiz.definition';
import { apiDesignQuizDefinition } from '../quizzes/api-design/api-design-quiz.definition';
import { concurrencyQuizDefinition } from '../quizzes/concurrency/concurrency-quiz.definition';
import { observabilityQuizDefinition } from '../quizzes/observability/observability-quiz.definition';
import { backendDeveloperQuizDefinition } from '../quizzes/backend-developer/backend-developer-quiz.definition';

export interface QuizDefinition {
  id: string;
  label: string;
  /**
   * One sentence naming what the score measures, not what the topic is.
   * QUIZ-121. A track node was a picture and a number without it. QUIZ-030
   * renders the same field on the lobby preview card.
   */
  description: string;
  emoji: string;
  buttonColor: string;
  totalQuestions: number;
  /** The day this bank first shipped, as YYYY-MM-DD. QUIZ-085. */
  releasedOn: string;
  questionerType: string;
  answerStyle: 'multiple-choice' | 'likert';
  answerCount: number;
  /** Overrides the derived estimate shown on the lobby card, in minutes. */
  estimatedMinutes?: number;
  /**
   * The bank is grouped into five or six categories worth choosing between, so
   * it offers a topic picker. QUIZ-159 converted Software Testing first and the
   * other thirteen follow one at a time.
   *
   * An unconverted bank carries about thirty tags over forty questions, most of
   * them on a single question, which is a list rather than a choice. It offers
   * no picker until its vocabulary lands. Set this in the same commit that
   * gives the questioner its `categories`.
   */
  topicsPickable?: boolean;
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
  folkloreQuizDefinition,
  gradeTheClaimQuizDefinition,
  databasesQuizDefinition,
  apiDesignQuizDefinition,
  concurrencyQuizDefinition,
  observabilityQuizDefinition,
  backendDeveloperQuizDefinition,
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
export const HIDDEN_QUIZ_IDS: readonly string[] = [
  'mbti',
  'work-style',
  'leadership',
  // QUIZ-132. The role test is not a topic. It is reached from the Backend
  // Developer track, where it says something the lobby cannot: how the thirteen
  // branches add up.
  'backend-developer',
];

/**
 * How long a bank counts as new. QUIZ-085: shipping a bank is the one return
 * mechanic that costs no extra work, and it only works if a returning player
 * can see that something is new.
 */
export const RECENTLY_RELEASED_DAYS = 30;

/**
 * True when this bank shipped inside the window, and after the player's last
 * visit when there was one.
 *
 * A first visit marks only what is genuinely recent. Marking everything a
 * stranger has never seen would mark the whole lobby, which says nothing.
 */
export function isNewlyReleased(
  quiz: QuizDefinition,
  now: Date = new Date(),
  lastVisit: Date | null = null,
): boolean {
  const released = new Date(`${quiz.releasedOn}T00:00:00Z`);
  if (Number.isNaN(released.getTime())) return false;

  const days = (now.getTime() - released.getTime()) / 86_400_000;
  if (days < 0 || days > RECENTLY_RELEASED_DAYS) return false;

  return lastVisit === null || released > lastVisit;
}

/** The quizzes the lobby offers. */
export const playableQuizzes: QuizDefinition[] =
  quizRegistry.filter(quiz => !HIDDEN_QUIZ_IDS.includes(quiz.id));