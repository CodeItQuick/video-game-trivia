import type { Component } from 'vue';
import { developerQuizDefinition } from '../quizzes/developer/developer-quiz.definition';
import { mbtiQuizDefinition } from '../quizzes/mbti/mbti-quiz.definition';
import { systemDesignQuizDefinition } from '../quizzes/system-design/system-design-quiz.definition';
import { devopsQuizDefinition } from '../quizzes/devops/devops-quiz.definition';
import { agileQuizDefinition } from '../quizzes/agile/agile-quiz.definition';
import { securityQuizDefinition } from '../quizzes/security/security-quiz.definition';
import { frontendQuizDefinition } from '../quizzes/frontend-specialisation/frontend-quiz.definition';
import { codeQualityQuizDefinition } from '../quizzes/code-quality/code-quality-quiz.definition';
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
import { lLMFundamentalsQuizDefinition } from '../quizzes/llm-fundamentals/llm-fundamentals-quiz.definition';
import { aIWorkflowQuizDefinition } from '../quizzes/ai-workflow/ai-workflow-quiz.definition';
import { promptingQuizDefinition } from '../quizzes/prompting/prompting-quiz.definition';
import { contextRetrievalQuizDefinition } from '../quizzes/context-retrieval/context-retrieval-quiz.definition';
import { lLMEvaluationQuizDefinition } from '../quizzes/llm-evaluation/llm-evaluation-quiz.definition';
import { lLMApisQuizDefinition } from '../quizzes/llm-apis/llm-apis-quiz.definition';
import { aICodeReviewQuizDefinition } from '../quizzes/ai-code-review/ai-code-review-quiz.definition';
import { aIGovernanceQuizDefinition } from '../quizzes/ai-governance/ai-governance-quiz.definition';
import { agenticCodingQuizDefinition } from '../quizzes/agentic-coding/agentic-coding-quiz.definition';
import { vibeCodingQuizDefinition } from '../quizzes/vibe-coding/vibe-coding-quiz.definition';
import { agentSpecsQuizDefinition } from '../quizzes/agent-specs/agent-specs-quiz.definition';
import { aISecurityQuizDefinition } from '../quizzes/ai-security/ai-security-quiz.definition';
import { aiAssistedDeveloperQuizDefinition } from '../quizzes/ai-assisted-developer/ai-assisted-developer-quiz.definition';
import { systemsIntegrationQuizDefinition } from '../quizzes/systems-integration/systems-integration-quiz.definition';
import { customerDiscoveryQuizDefinition } from '../quizzes/customer-discovery/customer-discovery-quiz.definition';
import { solutionScopingQuizDefinition } from '../quizzes/solution-scoping/solution-scoping-quiz.definition';
import { pilotDeliveryQuizDefinition } from '../quizzes/pilot-delivery/pilot-delivery-quiz.definition';
import { forwardDeploymentEngineerQuizDefinition } from '../quizzes/forward-deployment-engineer/forward-deployment-engineer-quiz.definition';

export interface QuizDefinition {
  id: string;
  label: string;
  /**
  One sentence naming what the score measures, not what the topic is.
  QUIZ-121. A track node was a picture and a number without it. QUIZ-030
  renders the same field on the lobby preview card.
  */
  description: string;
  emoji: string;
  buttonColor: string;
  totalQuestions: number;
  /**
  The day this bank first shipped, as YYYY-MM-DD. QUIZ-085.
  */
  releasedOn: string;
  questionerType: string;
  answerStyle: 'multiple-choice' | 'likert';
  answerCount: number;
  /**
  Overrides the derived estimate shown on the lobby card, in minutes.
  */
  estimatedMinutes?: number;
  /**
  The bank is grouped into five or six categories worth choosing between, so
  it offers a topic picker. QUIZ-159 converted Software Testing first and the
  other thirteen follow one at a time.
  
  An unconverted bank carries about thirty tags over forty questions, most of
  them on a single question, which is a list rather than a choice. It offers
  no picker until its vocabulary lands. Set this in the same commit that
  gives the questioner its `categories`.
  */
  topicsPickable?: boolean;
  gameOverComponent: Component;
  statisticsComponent: Component;
}

/**
Every quiz, reachable or not.

It is not a list of what a player can start. Four views look a definition up
here by `questionerType`, and a miss falls through to the developer views
and renders the wrong quiz's results. So a quiz stays registered whether a
branch names it or not, and `resolves-its-own-views.test.ts` holds that.

What a player can start is a fact about the role tracks: a quiz is reachable
when a branch names it, or when a track names it as its role test. QUIZ-299
deleted the filtered list this file used to export, because it answered a
question only the lobby asked.
*/
export const quizRegistry: QuizDefinition[] = [
  developerQuizDefinition,
  mbtiQuizDefinition,
  systemDesignQuizDefinition,
  devopsQuizDefinition,
  agileQuizDefinition,
  securityQuizDefinition,
  frontendQuizDefinition,
  codeQualityQuizDefinition,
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
  lLMFundamentalsQuizDefinition,
  aIWorkflowQuizDefinition,
  promptingQuizDefinition,
  contextRetrievalQuizDefinition,
  lLMEvaluationQuizDefinition,
  lLMApisQuizDefinition,
  aICodeReviewQuizDefinition,
  aIGovernanceQuizDefinition,
  agenticCodingQuizDefinition,
  aISecurityQuizDefinition,
  vibeCodingQuizDefinition,
  agentSpecsQuizDefinition,
  aiAssistedDeveloperQuizDefinition,
  systemsIntegrationQuizDefinition,
  customerDiscoveryQuizDefinition,
  solutionScopingQuizDefinition,
  pilotDeliveryQuizDefinition,
  forwardDeploymentEngineerQuizDefinition,
];

/**
The definition that answers to a questionerType. A type that nothing claims
falls back to the developer quiz, which renders its views, so a quiz that the
lookup misses reads as the wrong quiz rather than as an error.
*/
export const quizDefinitionFor = (questionerType: string): QuizDefinition =>
  quizRegistry.find(quiz => quiz.questionerType === questionerType) ?? quizRegistry[0]!;

