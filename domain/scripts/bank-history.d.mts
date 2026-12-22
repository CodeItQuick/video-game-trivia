import type { RawQuestion } from '../src/questioners/tiered-questioner.js';

export function mergeBase(root: string, gitReference: string): string;
export function questionsAt(root: string, commit: string, file: string, current: RawQuestion[]): RawQuestion[];
