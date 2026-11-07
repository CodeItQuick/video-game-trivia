import type { CitationSource, PracticeCitation } from '../../components/question-review-types';

// Copies of the domain shapes, as question-review-types.ts copies them: the
// frontend does not import from the domain package.
export type Graphic =
  | { kind: 'bars'; claimId: string; unit: string; bars: { label: string; value: number }[]; note?: string }
  | { kind: 'flow'; nodes: { id: string; label: string }[]; edges: { from: string; to: string; label?: string }[]; highlight?: string }
  | { kind: 'toggle'; prompt: string; states: { label: string; items: { name: string; mark?: 'warn' | 'good' }[]; caption: string }[] }
  | { kind: 'table'; columns: string[]; rows: string[][] };

export type LessonClaim = {
  claimId: string;
  claim: string;
  grade: PracticeCitation['grade'];
  boundary: string;
  sources: CitationSource[];
};

// Claim id to the lessons that teach it. From /api/lesson-index.
export type LessonIndex = Record<string, { id: string; title: string }[]>;

export type LessonView = {
  id: string;
  area: string;
  title: string;
  claimIds: string[];
  idea: string;
  show: { graphic: Graphic; alt: string; illustrative: boolean };
  why: string[];
  evidence: { graphic?: Graphic; alt?: string; text: string }[];
  myth?: { claimId: string; text: string };
  apply: { text: string; claimId?: string }[];
  claims: LessonClaim[];
  questionCount: number;
  branchId: string | null;
  trackId: string | null;
};
