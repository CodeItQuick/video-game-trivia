import type { CitationSource, PracticeCitation } from '../../components/question-review-types';

// Copies of the domain shapes, as question-review-types.ts copies them: the
// frontend does not import from the domain package.
export type Graphic =
  | { kind: 'bars'; claimId: string; unit: string; bars: { label: string; value: number }[]; note?: string }
  | { kind: 'flow'; nodes: { id: string; label: string }[]; edges: { from: string; to: string; label?: string }[]; highlight?: string }
  | { kind: 'toggle'; prompt: string; states: { label: string; items: { name: string; mark?: 'warn' | 'good' }[]; caption: string }[] }
  | { kind: 'table'; columns: string[]; rows: string[][]; claimIds?: string[] }
  | { kind: 'lineup'; prompt: string; bins: string[]; cards: { label: string; bin: number; result: string }[] };

export type GameOption = { text: string; value: number };

export type Game = {
  heading: string;
  question: string;
  unit: string;
  rounds: { task: string; options: [GameOption, GameOption] }[];
  finding: string;
  claimId: string;
  illustrative: boolean;
};

export type GapRound = {
  question: string;
  min: number;
  max: number;
  low: number;
  high: number;
  unit: string;
  claimId: string;
  reveal: string;
};

export type GapGuesser = { heading: string; rounds: GapRound[] };

export type Detective = {
  heading: string;
  case: string;
  clues: { label: string; text: string; claimId?: string }[];
  suspects: string[];
  culprit: number;
  solution: string;
  illustrative: boolean;
};

export type ShipItOption = { text: string; claimId?: string; feedback: string };

// QUIZ-727. With hook, the idea page poses the scenario and the ship-it page recalls it.
export type ShipIt = { heading: string; scenario: string; options: ShipItOption[]; hook?: boolean };

export type ApplyStep = { text: string; claimId?: string; headline?: string };

export type Verdict = 'True' | 'False' | 'Partly';

export type TruthCheck = { statement: string; verdict: Verdict };

export type BossQuestion = {
  claimId: string;
  setup: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type LessonClaim = {
  claimId: string;
  claim: string;
  grade: PracticeCitation['grade'];
  boundary: string;
  sources: CitationSource[];
};

// Claim id to the lessons that teach it. From /api/lesson-index.
export type LessonIndex = Record<string, { id: string; title: string }[]>;

// QUIZ-730. `aside` holds a tangent in a box after the paragraph and before the check.
export type Finding = {
  heading: string;
  text: string;
  claimId: string;
  check: TruthCheck;
  badge: string;
  withMyth?: boolean;
  aside?: { heading: string; text: string };
};

export type StepKey = 'idea' | 'game' | 'show' | 'gapGuesser' | 'why' | 'findings' | 'evidence' | 'detective' | 'myth' | 'apply' | 'shipIt' | 'close' | 'sources';

export type LessonView = {
  id: string;
  area: string;
  title: string;
  claimIds: string[];
  headings: { idea: string; show: string; why: string; evidence: string; apply: string; close: string };
  idea: string;
  show: { graphic: Graphic; alt: string; illustrative: boolean };
  why: string[];
  truthCheck?: TruthCheck[];
  evidence: { graphic?: Graphic; alt?: string; text: string }[];
  evidenceBadges?: { claimId: string; label: string }[];
  // In place of why, truthCheck and evidenceBadges: one page for each finding. QUIZ-726.
  findings?: Finding[];
  myth?: { claimId: string; heading: string; text: string };
  game?: Game;
  gapGuesser?: GapGuesser;
  detective?: Detective;
  shipIt?: ShipIt;
  // A lesson with no apply page has neither. QUIZ-727.
  applyIntro?: string;
  apply?: ApplyStep[];
  close?: string;
  bossFight?: { notCovered: string; seeLessonId?: string };
  // The page order, in place of the default order. QUIZ-725.
  order?: StepKey[];
  // Sent with a lesson that has a boss fight. QUIZ-600.
  questions?: BossQuestion[];
  claims: LessonClaim[];
  questionCount: number;
  // The lesson after this one in the reading order, or null for the last. QUIZ-657.
  nextLesson: { id: string; title: string } | null;
  branchId: string | null;
  trackId: string | null;
};
