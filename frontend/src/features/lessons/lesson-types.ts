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

// The belief that opens a lesson. QUIZ-1407.
export type Bet = { saidIn: string; belief: string };

// The toy that breaks the belief, by its name. QUIZ-1408.
export type ToyName = 'temperature' | 'stop-the-run' | 'pull-a-page' | 'find-the-target' | 'move-the-lens' | 'draw-your-guess' | 'shield';
export type Play = { toy: ToyName; study: string; claimId: string; note: string };

// A teammate asks for a call on a made-up job. `good` counts how many of ten went well. QUIZ-1409.
export type JobResult = { label: string; good: number };
export type DecideOption = { text: string; reply: string; right?: boolean };
export type Decide = {
  who: string;
  ask: string;
  job: { title: string; unit: string; before: JobResult; after: JobResult };
  options: DecideOption[];
  walkedIn: string;
  leaving: string;
};

// The belief as the boss of the last game, and what the player leaves with once it's gone. QUIZ-1428.
// `excuses` is what it says after each right answer, in order. QUIZ-1429.
export type Boss = { belief: string; leaving: string; excuses: string[] };

export type StepKey = 'bet' | 'play' | 'decide' | 'idea' | 'game' | 'show' | 'gapGuesser' | 'findings' | 'detective' | 'myth' | 'apply' | 'shipIt' | 'close' | 'sources';

export type LessonView = {
  /**
  QUIZ-1133. When this player completed the lesson. Null when not completed.
  */
  completedAt?: string | null;
  /**
  QUIZ-1186. The step this player opened last. Null when never opened, or completed.
  */
  step?: number | null;
  id: string;
  area: string;
  title: string;
  claimIds: string[];
  bet?: Bet;
  boss?: Boss;
  play?: Play;
  decide?: Decide;
  // The claims that the three questions are about. QUIZ-1410.
  prove?: string[];
  // The pages to read. A lesson that is played has none of them. QUIZ-1419.
  headings?: { idea: string; show: string; apply: string; close: string };
  idea?: string;
  show?: { graphic: Graphic; alt: string; illustrative: boolean };
  // One page for each finding. QUIZ-726.
  findings?: Finding[];
  myth?: { claimId: string; heading: string; text: string };
  game?: Game;
  gapGuesser?: GapGuesser;
  detective?: Detective;
  shipIt?: ShipIt;
  // A lesson with no apply page has neither. QUIZ-727. With no shipIt, apply holds the takeaway step. QUIZ-735.
  applyIntro?: string;
  apply?: ApplyStep[];
  close?: string;
  bossFight?: { notCovered: string; seeLessonId?: string };
  // The page order. It names each page of the lesson once. QUIZ-725.
  order: StepKey[];
  // Sent with a lesson that has a boss fight. QUIZ-600.
  questions?: BossQuestion[];
  claims: LessonClaim[];
  questionCount: number;
  // The lesson after this one in the reading order, or null for the last. QUIZ-657.
  nextLesson: { id: string; title: string } | null;
  branchId: string | null;
  // The name of the subject. Null when no track has the area. QUIZ-1407.
  branchLabel: string | null;
  trackId: string | null;
};

// A lesson that the player plays: it has a bet, a toy and a call to make. QUIZ-1408.
export type PlayedLessonView = LessonView & { bet: Bet; play: Play; decide: Decide };
