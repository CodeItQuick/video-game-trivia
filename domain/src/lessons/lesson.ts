/**
 * A lesson page. QUIZ-539. It stores claim ids and never question references:
 * the ledger already maps each claim to its questions. Graphics are data and
 * one component draws each kind, so a lesson holds no markup.
 */
export type Graphic =
    | { kind: 'bars'; claimId: string; unit: string; bars: { label: string; value: number }[]; note?: string }
    | { kind: 'flow'; nodes: { id: string; label: string }[]; edges: { from: string; to: string; label?: string }[]; highlight?: string }
    | { kind: 'toggle'; prompt: string; states: { label: string; items: { name: string; mark?: 'warn' | 'good' }[]; caption: string }[] }
    | { kind: 'table'; columns: string[]; rows: string[][] };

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

/** An apply step as a prediction: the reader picks a choice, then sees the headline and can open the step text. QUIZ-596. */
export type ApplyCard = { scenario: string; choices: [string, string]; answer: 0 | 1; headline: string };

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
    evidence: { graphic?: Graphic; alt?: string; text: string }[];
    myth?: { claimId: string; heading: string; text: string };
    game?: Game;
    /** The paragraph above the `apply` steps. */
    applyIntro: string;
    apply: { text: string; claimId?: string; card?: ApplyCard }[];
    /** The closing paragraph: the idea in sum, and what the lesson does not cover. */
    close: string;
};
