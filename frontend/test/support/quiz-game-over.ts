import type { Component } from 'vue';

import { agileQuizDefinition } from '../../src/quizzes/agile/agile-quiz.definition';
import { codeQualityQuizDefinition } from '../../src/quizzes/code-quality/code-quality-quiz.definition';
import DeveloperGameOver from '../../src/quizzes/developer/GameOver.vue';
import { devopsQuizDefinition } from '../../src/quizzes/devops/devops-quiz.definition';
import FolkloreGameOver from '../../src/quizzes/folklore/GameOver.vue';
import GradeTheClaimGameOver from '../../src/quizzes/grade-the-claim/GameOver.vue';
import { frontendQuizDefinition } from '../../src/quizzes/frontend-specialisation/frontend-quiz.definition';
import { securityQuizDefinition } from '../../src/quizzes/security/security-quiz.definition';
import { softwareTestingQuizDefinition } from '../../src/quizzes/software-testing/software-testing-quiz.definition';
import { systemDesignQuizDefinition } from '../../src/quizzes/system-design/system-design-quiz.definition';
import { vibeCodingQuizDefinition } from '../../src/quizzes/vibe-coding/vibe-coding-quiz.definition';

import LeadershipGameOver from '../../src/quizzes/leadership/GameOver.vue';
import MbtiGameOver from '../../src/quizzes/mbti/GameOver.vue';
import WorkStyleGameOver from '../../src/quizzes/work-style/GameOver.vue';

/**
A rank the wrapper shows while the final MMR is under `below`. The last rank
on a ladder has no ceiling and is written with `below: Infinity`.
*/
export interface RankBand {
  below: number;
  rank: string;
}

/**
A game-over wrapper that ranks a final MMR against a ladder of bands.
*/
export interface RankedGameOver {
  id: string;
  component: Component;
  intro: string;
  bands: RankBand[];
}

/**
The MMR floor a ladder starts from, below which no band is defined.
*/
export const LOWEST_MMR = 0;

export const rankedGameOvers: RankedGameOver[] = [
  {
    id: 'agile',
    component: agileQuizDefinition.gameOverComponent,
    intro: 'You completed the Agile & Team Practices Quiz by answering 10 questions!',
    bands: [
      { below: 2000, rank: 'Sprint Team Member' },
      { below: 2500, rank: 'Scrum Master' },
      { below: 3000, rank: 'Senior Scrum Master' },
      { below: 3500, rank: 'Agile Coach' },
      { below: 4000, rank: 'Enterprise Agile Coach' },
      { below: Infinity, rank: '\u{1F3C6} Agile Legend' },
    ],
  },
  {
    id: 'code-quality',
    component: codeQualityQuizDefinition.gameOverComponent,
    intro: 'You completed the Code Quality & Clean Code Quiz by answering 10 questions!',
    bands: [
      { below: 2000, rank: 'Code Reviewer' },
      { below: 2500, rank: 'Clean Coder' },
      { below: 3000, rank: 'Software Craftsperson' },
      { below: 4000, rank: 'Principal Engineer' },
      { below: Infinity, rank: '\u{1F3C6} Clean Code Legend' },
    ],
  },
  {
    id: 'developer',
    component: DeveloperGameOver,
    intro: 'You completed the Developer Quiz by answering 10 questions!',
    bands: [
      { below: 2000, rank: 'Learning the Basics' },
      { below: 2250, rank: 'Junior Developer' },
      { below: 2500, rank: 'Mid-Level Developer' },
      { below: 2800, rank: 'Senior Developer' },
      { below: 3100, rank: 'Staff Engineer' },
      { below: 3300, rank: 'Principal Engineer' },
      { below: 3500, rank: 'Distinguished Engineer' },
      { below: 3650, rank: 'Technical Fellow' },
      { below: Infinity, rank: '\u{1F3C6} Tech Legend' },
    ],
  },
  {
    id: 'devops',
    component: devopsQuizDefinition.gameOverComponent,
    intro: 'You completed the DevOps & Cloud Quiz by answering 10 questions!',
    bands: [
      { below: 2000, rank: 'On-Call Rookie' },
      { below: 2400, rank: 'Site Reliability Engineer' },
      { below: 2850, rank: 'Senior SRE' },
      { below: 3250, rank: 'Platform Engineer' },
      { below: 3700, rank: 'Staff Platform Engineer' },
      { below: Infinity, rank: '\u{1F525} Reliability Legend' },
    ],
  },
  {
    id: 'folklore',
    component: FolkloreGameOver,
    intro: 'You completed the Folklore Hunt by judging 10 sets of claims!',
    bands: [
      { below: 2000, rank: 'Repeats What It Heard' },
      { below: 2500, rank: 'Checks Sometimes' },
      { below: 3000, rank: 'Asks For The Study' },
      { below: 3500, rank: 'Reads The Study' },
      { below: Infinity, rank: '\u{1F3C6} Knows What Was Measured' },
    ],
  },
  {
    id: 'frontend-specialisation',
    component: frontendQuizDefinition.gameOverComponent,
    intro: 'You completed the Frontend Specialisation Quiz by answering 10 questions!',
    bands: [
      { below: 2000, rank: 'HTML Tinkerer' },
      { below: 2500, rank: 'UI Developer' },
      { below: 3000, rank: 'Frontend Developer' },
      { below: 3500, rank: 'Senior Frontend Engineer' },
      { below: 4000, rank: 'Lead Frontend Engineer' },
      { below: Infinity, rank: '\u{1F3C6} Frontend Legend' },
    ],
  },
  {
    id: 'grade-the-claim',
    component: GradeTheClaimGameOver,
    intro: 'You completed the Grade The Claim mode by grading 10 claims!',
    bands: [
      { below: 2000, rank: 'Takes It On Faith' },
      { below: 2500, rank: 'Spots The Weak Ones' },
      { below: 3000, rank: 'Weighs The Evidence' },
      { below: 3500, rank: 'Reads The Boundary' },
      { below: Infinity, rank: '\u{1F3C6} Grades It Like The Ledger' },
    ],
  },
  {
    id: 'security',
    component: securityQuizDefinition.gameOverComponent,
    intro: 'You completed the Security Awareness Quiz by answering 10 questions!',
    bands: [
      { below: 2000, rank: 'Script Kiddie' },
      { below: 2500, rank: 'Security Analyst' },
      { below: 3000, rank: 'Penetration Tester' },
      { below: 3500, rank: 'Security Engineer' },
      { below: 4000, rank: 'Red Team Lead' },
      { below: Infinity, rank: '\u{1F3C6} CISO Legend' },
    ],
  },
  {
    id: 'software-testing',
    component: softwareTestingQuizDefinition.gameOverComponent,
    intro: 'You completed the Software Testing Practices Quiz by answering 10 questions!',
    bands: [
      { below: 2000, rank: 'Junior Tester' },
      { below: 2500, rank: 'QA Engineer' },
      { below: 3000, rank: 'Senior Test Engineer' },
      { below: 4000, rank: 'Staff Test Engineer' },
      { below: Infinity, rank: '\u{1F3C6} Testing Legend' },
    ],
  },
  {
    id: 'system-design',
    component: systemDesignQuizDefinition.gameOverComponent,
    intro: 'You completed the System Design Quiz by answering 10 questions!',
    bands: [
      { below: 2000, rank: 'Systems Novice' },
      { below: 2500, rank: 'Solutions Architect' },
      { below: 3000, rank: 'Principal Architect' },
      { below: 3500, rank: 'Staff Architect' },
      { below: 4000, rank: 'Distinguished Architect' },
      { below: Infinity, rank: '\u{1F3C6} Systems Legend' },
    ],
  },
  // Stands for the twenty quizzes whose tiers are worth 100, 200, 300 and 400.
  {
    id: 'vibe-coding',
    component: vibeCodingQuizDefinition.gameOverComponent,
    intro: 'You completed the Vibe Coding Quiz by answering 10 questions!',
    bands: [
      { below: 2000, rank: 'Aspiring Vibe Coder' },
      { below: 2400, rank: 'Junior Vibe Coder' },
      { below: 2850, rank: 'Mid-level Vibe Coder' },
      { below: 3250, rank: 'Senior Vibe Coder' },
      { below: 3700, rank: 'Staff Vibe Coder' },
      { below: Infinity, rank: '\u{1F3C6} Vibe Architect' },
    ],
  },
];

/**
A game-over wrapper that fetches a finished sitting's profile instead of
ranking an MMR handed to it as a prop.
*/
export interface ProfiledGameOver {
  id: string;
  component: Component;
  intro: string;
  /**
  The message shown when the statistics request does not come back.
  */
  errorMessage: string;
  /**
  A statistics payload the wrapper renders something recognisable from.
  */
  profile: Record<string, unknown>;
  /**
  Text the wrapper must show once that payload arrives.
  */
  showsOnSuccess: string[];
  /**
  What the wrapper shows in place of the result before the payload lands.
  */
  placeholder: string;
}

export const profiledGameOvers: ProfiledGameOver[] = [
  {
    id: 'mbti',
    component: MbtiGameOver,
    intro: 'You completed the MBTI Personality Quiz by answering 24 questions!',
    errorMessage: 'Failed to load your personality type. Please try again.',
    profile: { personalityType: 'INTJ' },
    showsOnSuccess: ['INTJ', 'The Architect'],
    placeholder: '...',
  },
  {
    id: 'work-style',
    component: WorkStyleGameOver,
    intro: 'You completed the Work Style Survey — 99 questions across nine factors.',
    errorMessage: 'Failed to load your work style profile. Please try again.',
    profile: { personalityScores: { patience: 82 }, personalityType: 'Patience' },
    showsOnSuccess: ['Patience', '82', 'a defining strength'],
    placeholder: '...',
  },
  {
    id: 'leadership',
    component: LeadershipGameOver,
    intro: 'You completed the Leadership & Communication Style quiz by answering 24 questions!',
    errorMessage: 'Failed to load your leadership style. Please try again.',
    profile: { personalityType: 'DATS', personalityScores: { DF: 12, AU: 8, TP: -4, SC: 0 } },
    showsOnSuccess: ['DATS', 'The Directive Delivery Analyst', 'Directive', 'Assertive'],
    placeholder: '...',
  },
];

/**
The two MMR values at the edges of one band: its floor and the highest value
still inside it. The bottom band starts at `LOWEST_MMR`; the open-ended top
band has no ceiling, so it is sampled at its floor and far above it instead.
*/
export const edgesOf = (bands: RankBand[], index: number): number[] => {
  const floor = index === 0 ? LOWEST_MMR : bands[index - 1]!.below;
  const ceiling = bands[index]!.below;
  return [floor, ceiling === Infinity ? floor + 10_000 : ceiling - 1];
};
