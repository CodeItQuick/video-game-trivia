import type { Tally } from '../../learning';

/**
What `/api/learning` sends for one role.
*/
export type Activity = {
  id: string;
  kind: 'session' | 'lesson' | 'review' | 'practice' | 'study' | 'topic-quiz' | 'branch-quiz' | 'mixed';
  title: string;
  reason: string;
  minutes: number;
  branch?: string;
  branchId?: string;
  questionerType?: string;
  topic?: string;
  lessonId?: string;
  step?: number;
  sessionId?: string;
  count?: number;
};

export type LearningSettings = { dailyTarget: number | null; sessionLength: number; reviewsOff: boolean; path: 'recommended' | 'personal' };

export type LearningResponse = {
  isNew: boolean;
  role: string;
  activities: Activity[];
  dismissed: number;
  continueWith: Activity | null;
  reviews: { due: number; overdue: number; nextReviewAt: string | null; reviewedToday: number; minutes: number };
  openMistakes: number;
  settings: LearningSettings;
  strengths: { questionerType: string; topic: string; state: 'weak' | 'known' | 'unsure'; all: Tally; recent: Tally }[];
  path: { branch: string; branchId: string; topic: string; state: 'weak' | 'known' | 'next' | 'later'; reason: string; lessonsCompleted: number; lessonCount: number }[];
  accuracy: Record<string, Tally & { topics: Record<string, Tally> }>;
};
