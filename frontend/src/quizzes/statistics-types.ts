export interface TagPerformance {
  tag: string;
  correct: number;
  total: number;
  percentage: number;
}

/**
One tag of the current quiz's bank. QUIZ-076: `covered` counts every sitting
this player has had, while `correct` counts the current one, because
correctness is not stored between sittings.
*/
export interface TagMastery {
  tag: string;
  questions: number;
  covered: number;
  correct: number;
  untouched: boolean;
}

/**
A source behind a graded claim, as the ledger records it.
*/
export interface ClaimSource {
  n: number;
  title: string;
  url: string;
  authors: string;
  // Absent when the ledger gives no year (QUIZ-861).
  year?: number;
}

/**
One wrong answer whose question carries a folklore-graded claim. QUIZ-082:
`measuredInstead` is empty when the ledger cites no key claim beside it.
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
  /**
  What the sitting is worth on a branch, counted net. QUIZ-149.
  */
  netMmr?: number;
  tagPerformance: TagPerformance[];
  // The whole bank by tag, gaps included. Null for a survey, which has no bank
  // to cover. QUIZ-076.
  tagMastery?: TagMastery[] | null;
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
  if (percentage >= 80) {return 'performance-excellent';}
  if (percentage >= 60) {return 'performance-good';}
  if (percentage >= 40) {return 'performance-average';}
  return 'performance-poor';
};

// QUIZ-632. App tokens on a light surface. A chip is outlined rather than
// tinted: a tint drops text-accent and text-amber under 4.5:1, and text-rose
// fails on every light background, so the poor band reads in error-text.
export const getPerformanceFillClass = (percentage: number): string => {
  if (percentage >= 80) {return 'bg-accent-hover';}
  if (percentage >= 60) {return 'bg-accent';}
  if (percentage >= 40) {return 'bg-amber';}
  return 'bg-rose';
};

export const getPerformanceChipClass = (percentage: number): string => {
  if (percentage >= 80) {return 'bg-surface border border-accent text-accent-hover';}
  if (percentage >= 60) {return 'bg-surface border border-border-control text-text-primary';}
  if (percentage >= 40) {return 'bg-surface border border-amber text-amber';}
  return 'bg-surface border border-rose text-error-text';
};

/**
The difficulty of a question, in plain words. QUIZ-627: the panels named each
tier after a rank, and a player read "Junior Developer 2/5" as their own rank.
Rank names stay on the result card and the track. A tier the server adds
later is shown by its key.
*/
export const difficultyLabel = (difficulty: string): string => {
  const labels: Record<string, string> = {
    easy: '🟢 Easy',
    medium: '🟡 Medium',
    hard: '🟠 Hard',
    extreme: '🔴 Expert',
  };
  return labels[difficulty] ?? difficulty;
};
