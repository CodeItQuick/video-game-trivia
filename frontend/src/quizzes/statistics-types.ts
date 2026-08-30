export interface TagPerformance {
  tag: string;
  correct: number;
  total: number;
  percentage: number;
}

/**
 * One tag of the current quiz's bank. QUIZ-076: `covered` counts every sitting
 * this player has had, while `correct` counts the current one, because
 * correctness is not stored between sittings.
 */
export interface TagMastery {
  tag: string;
  questions: number;
  covered: number;
  correct: number;
  untouched: boolean;
}

/**
 * Where this score sits among the plays the bank has recorded. QUIZ-077:
 * `percentile` is null until `plays` reaches `threshold`, and the screen shows
 * the raw score and says the comparison is not available yet.
 */
export interface CohortRank {
  plays: number;
  percentile: number | null;
  threshold: number;
}

/** A source behind a graded claim, as the ledger records it. */
export interface ClaimSource {
  n: number;
  title: string;
  url: string;
  authors: string;
  year: number | null;
}

/**
 * One wrong answer whose question carries a folklore-graded claim. QUIZ-082:
 * `measuredInstead` is empty when the ledger cites no key claim beside it.
 */
export interface BeliefEntry {
  question: string;
  folklore: string;
  measuredInstead: string;
  sources: ClaimSource[];
}

export interface DifficultyStats {
  correct: number;
  total: number;
  percentage: number;
}

export interface CategoryPerformance {
  category: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface MBTIScores {
  EI: number;
  NS: number;
  TF: number;
  JP: number;
}

export interface StatisticsData {
  totalAttempts: number;
  correctAnswers: number;
  incorrectAnswers: number;
  accuracyRate: number;
  totalMmrGained: number;
  tagPerformance: TagPerformance[];
  // The whole bank by tag, gaps included. Null for a survey, which has no bank
  // to cover. QUIZ-076.
  tagMastery?: TagMastery[] | null;
  // Null until the sitting is finished, because an unfinished score is not
  // comparable with finished ones. QUIZ-077.
  cohort?: CohortRank | null;
  // Null for a bank that cites no research, where an empty audit would claim
  // the player believes no folklore rather than that nothing was checked.
  // QUIZ-082.
  beliefAudit?: BeliefEntry[] | null;
  strongestTopics: TagPerformance[];
  weakestTopics: TagPerformance[];
  difficultyBreakdown: {
    easy?: DifficultyStats;
    medium?: DifficultyStats;
    hard?: DifficultyStats;
    extreme?: DifficultyStats;
  };
  categoryBreakdown?: CategoryPerformance[];
  questionerType?: string;
  // The result of a personality quiz, in the two shapes every one of them uses:
  // a label, and the scores behind it. What the label means belongs to the
  // quiz, in its own directory. QUIZ-051.
  personalityType?: string;
  personalityScores?: Record<string, number>;
}

export interface LeadershipScores {
  DF: number;
  AU: number;
  TP: number;
  SC: number;
}

export const getPerformanceClass = (percentage: number): string => {
  if (percentage >= 80) return 'performance-excellent';
  if (percentage >= 60) return 'performance-good';
  if (percentage >= 40) return 'performance-average';
  return 'performance-poor';
};

export const getPerformanceFillClass = (percentage: number): string => {
  if (percentage >= 80) return 'bg-[#68d391]';
  if (percentage >= 60) return 'bg-[#63b3ed]';
  if (percentage >= 40) return 'bg-[#f6ad55]';
  return 'bg-[#fc8181]';
};

export const getPerformanceChipClass = (percentage: number): string => {
  if (percentage >= 80) return 'bg-[rgba(104,211,145,0.2)] text-[#68d391]';
  if (percentage >= 60) return 'bg-[rgba(99,179,237,0.2)] text-[#63b3ed]';
  if (percentage >= 40) return 'bg-[rgba(246,173,85,0.2)] text-[#f6ad55]';
  return 'bg-[rgba(252,129,129,0.2)] text-[#fc8181]';
};
