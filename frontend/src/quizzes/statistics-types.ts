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
}

export const getPerformanceClass = (percentage: number): string => {
  if (percentage >= 80) return 'performance-excellent';
  if (percentage >= 60) return 'performance-good';
  if (percentage >= 40) return 'performance-average';
  return 'performance-poor';
};
