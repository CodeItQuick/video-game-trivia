// The types of bank-drafts.mjs, for the two commands that ts-node runs. See read-bank.d.mts.
import type { Lesson } from '../src/lessons/lesson.js';
import type { Citations } from '../src/lessons/lesson-view.js';
import type { RawQuestion } from '../src/questioners/tiered-questioner.js';

export type Draft = { position: number; situation: string | undefined; raw: RawQuestion };
export type PlannedFile = { file: string; text: string; old: string | undefined };
export type Plan = {
    questions: RawQuestion[];
    next: RawQuestion[];
    problems: string[];
    /**
    Only the files that change.
    */
    files: PlannedFile[];
    claims?: ReadonlyMap<string, string>;
    mapping?: { questions: { questionKey: string; file: string; scenarioId: string }[] };
};

export function areaOfBank(folder: string): string;
export function ledgerFile(root: string, area: string): string;
export function readDrafts(files: string[]): Draft[];
export function withReferences(ledgerText: string, file: string, drafts: Draft[]): string;
export function plannedFiles(given: { root: string; bankFile: string; drafts: Draft[]; lessons: Lesson[] }): Plan;
export function citationsOfLedger(ledgerText: string): Citations;
