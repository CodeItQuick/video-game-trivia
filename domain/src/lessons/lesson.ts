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

export type Lesson = {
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
};
