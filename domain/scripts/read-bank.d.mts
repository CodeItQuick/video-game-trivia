// The types of read-bank.mjs. That file is JavaScript because two loaders run it:
// plain Node for the skill scripts, and ts-node for the domain commands. ts-node
// cannot load an .mts file from them, and plain Node warns on each .ts file here.
import type { RawQuestion } from '../src/questioners/tiered-questioner.js';
import type { QuestionIntent } from '../src/question-intent.js';

export type Slot = 'a' | 'b' | 'c' | 'e';

export type BankQuestion = {
    bank: string;
    file: string;
    /**
    The position in the file, from 1. A ledger reference uses the same number.
    */
    index: number;
    setup: string;
    question: string;
    format: string | undefined;
    /**
    The answers that a player sees. The key is `c`.
    */
    options: Record<Slot, string>;
    explanation: string;
    tags: string[];
    /**
    What the author wrote for a reviewer. A player never sees it.
    */
    intent: QuestionIntent | undefined;
    /**
    The question as the file holds it.
    */
    raw: RawQuestion;
};

export type BankText = { kind: 'bank' | 'none' | 'survey'; questions: RawQuestion[] };
export type BankFileQuestions = { file: string; questions: BankQuestion[] };

export const BANKS_FOLDER: string;
export const DISPLAYED: readonly Slot[];
export function readBankText(text: string): BankText;
export function readBankFile(file: string): BankText;
export function placed(file: string, questions: RawQuestion[]): BankQuestion[];
export function bankFolders(root: string): string[];
export function readBanks(target: string): { banks: BankFileQuestions[]; surveys: string[] };
export function banksForGate(target: string): BankFileQuestions[];
export function wordsOf(raw: RawQuestion): string;
