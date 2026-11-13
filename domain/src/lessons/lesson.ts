/**
 * A lesson page. QUIZ-539. It stores claim ids and never question references:
 * the ledger already maps each claim to its questions. Graphics are data and
 * one component draws each kind, so a lesson holds no markup.
 */
export type Graphic =
    | { kind: 'bars'; claimId: string; unit: string; bars: { label: string; value: number }[]; note?: string }
    | { kind: 'flow'; nodes: { id: string; label: string }[]; edges: { from: string; to: string; label?: string }[]; highlight?: string }
    | { kind: 'toggle'; prompt: string; states: { label: string; items: { name: string; mark?: 'warn' | 'good' }[]; caption: string }[] }
    /** `claimIds` names the claim of each row, so the row carries its badge. QUIZ-729. */
    | { kind: 'table'; columns: string[]; rows: string[][]; claimIds?: string[] }
    /** The reader sorts each card into a bin, then sees its result. `bin` indexes `bins`. QUIZ-601. */
    | { kind: 'lineup'; prompt: string; bins: string[]; cards: { label: string; bin: number; result: string }[] };

/**
 * Three rounds: the reader picks the option with the higher value, then sees both values.
 * After the last round the page shows `finding`. QUIZ-595.
 */
export type Game = {
    heading: string;
    question: string;
    unit: string;
    rounds: { task: string; options: [GameOption, GameOption] }[];
    finding: string;
    claimId: string;
    illustrative: boolean;
};

export type GameOption = { text: string; value: number };

/**
 * The reader sets a slider in `min` to `max`, then sees the answer, `low` to `high`, and a score.
 * `low` and `high` are in the text of the claim, as a bars value is. QUIZ-604.
 */
export type GapGuesser = {
    heading: string;
    rounds: { question: string; min: number; max: number; low: number; high: number; unit: string; claimId: string; reveal: string }[];
};

/**
 * The reader opens clues, then names one suspect, and sees the solution. `culprit` indexes `suspects`.
 * A clue that states a finding names its claim. QUIZ-605.
 */
export type Detective = {
    heading: string;
    case: string;
    clues: { label: string; text: string; claimId?: string }[];
    suspects: string[];
    culprit: number;
    solution: string;
    illustrative: boolean;
};

/**
 * The reader picks how to ship. Exactly one option has no claim: the takeaway, which no study
 * tested. Every other option names the claim that refutes it. QUIZ-606.
 */
export type ShipIt = {
    heading: string;
    scenario: string;
    options: { text: string; claimId?: string; feedback: string }[];
    /** The idea page poses the scenario with no options, and the ship-it page recalls it. QUIZ-727. */
    hook?: boolean;
};

/** A statement the reader judges before its `why` paragraph opens. One for each paragraph, in order. QUIZ-599. */
export type TruthCheck = { statement: string; verdict: 'True' | 'False' | 'Partly' };

/**
 * One finding on its own page: its paragraph, one statement to judge, and its badge. `withMyth` puts
 * the lesson's myth on this page. QUIZ-726. `aside` holds a tangent in a box after the paragraph. QUIZ-730.
 */
export type Finding = {
    heading: string;
    text: string;
    claimId: string;
    check: TruthCheck;
    badge: string;
    withMyth?: boolean;
    aside?: { heading: string; text: string };
};

/** The key of a lesson page. `findings` stands for one page for each finding. QUIZ-725, QUIZ-726. */
export type StepKey = 'idea' | 'game' | 'show' | 'gapGuesser' | 'why' | 'findings' | 'evidence' | 'detective' | 'myth' | 'apply' | 'shipIt' | 'close' | 'sources';

export type Lesson = {
    id: string;
    area: string;
    title: string;
    claimIds: string[];
    /** The heading of each section, in page order. The myth heading sits on `myth`, so a myth always has one. QUIZ-550. */
    headings: { idea: string; show: string; why: string; evidence: string; apply: string; close: string };
    idea: string;
    show: { graphic: Graphic; alt: string; illustrative: boolean };
    why: string[];
    truthCheck?: TruthCheck[];
    evidence: { graphic?: Graphic; alt?: string; text: string }[];
    /** In place of `evidence`: a short label for each claim. The page adds its grade, source and boundary. QUIZ-602. */
    evidenceBadges?: { claimId: string; label: string }[];
    /** In place of `why`, `truthCheck` and `evidenceBadges`: one page for each finding. QUIZ-726. */
    findings?: Finding[];
    myth?: { claimId: string; heading: string; text: string };
    game?: Game;
    gapGuesser?: GapGuesser;
    detective?: Detective;
    shipIt?: ShipIt;
    /** The paragraph above the `apply` steps. A lesson with no apply page has neither. QUIZ-727. */
    applyIntro?: string;
    /** `headline` is the step in 10 words or fewer; the page shows the text behind it. QUIZ-596, QUIZ-599. */
    apply?: { text: string; claimId?: string; headline?: string }[];
    /** The closing paragraph: the idea in sum, and what the lesson does not cover. A lesson has this or `bossFight`. */
    close?: string;
    /**
     * In place of `close`: bank questions on the lesson's claims, then the sentence on what the
     * lesson does not cover, with a link when another lesson covers it. QUIZ-600.
     */
    bossFight?: { notCovered: string; seeLessonId?: string };
    /** The page order, in place of the default order. It names each page of the lesson once. QUIZ-725. */
    order?: StepKey[];
};
