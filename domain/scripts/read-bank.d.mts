// The types of read-bank.mjs. That file is JavaScript because two loaders run it:
// plain Node for the skill scripts, and ts-node for the domain commands. ts-node
// cannot load an .mts file from them, and plain Node warns on each .ts file here.
import type { RawQuestion } from '../src/questioners/tiered-questioner.js';

export type BankText = { kind: 'bank' | 'none' | 'survey'; questions: RawQuestion[] };

export const BANKS_FOLDER: string;
export function readBankText(text: string): BankText;
export function readBankFile(file: string): BankText;
export function wordsOf(raw: RawQuestion): string;
