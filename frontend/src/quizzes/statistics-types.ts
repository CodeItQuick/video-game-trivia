export interface TagPerformance {
  tag: string;
  correct: number;
  total: number;
  percentage: number;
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
  mbtiPersonalityType?: string;
  mbtiScores?: MBTIScores;
  // Nine work-style factor slugs mapped to a normalised 0-100 score.
  workStyleProfile?: Record<string, number>;
  workStyleTopFactor?: string;
  // Four-letter leadership style code, one letter per bipolar dimension.
  leadershipStyle?: string;
  leadershipScores?: LeadershipScores;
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
