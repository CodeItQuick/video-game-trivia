import type { RawQuestion } from '../src/questioners/tiered-questioner.js';

export function defaultReference(root: string): string;
export function changedFiles(root: string, commit: string): string[];
export function mergeBase(root: string, gitReference: string): string;
export function movedQuestions(root: string, commit: string): (bank: string) => RawQuestion[];
export function questionsAt(root: string, commit: string, file: string, current: RawQuestion[]): RawQuestion[];
