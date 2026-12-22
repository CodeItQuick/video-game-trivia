import { mkdtempSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import type { RawQuestion } from '../src/questioners/tiered-questioner.js';

/**
The questions of one file, or none when the file is not a four-answer bank. A
category file has no default export, and a survey item has no answer `c`.
*/
export function questionsOf(file: string): RawQuestion[] {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const loaded = (require(file) as { default?: unknown }).default;
    const isBank = Array.isArray(loaded) && loaded.every(one => typeof (one as Partial<RawQuestion>).c === 'string');
    return isBank ? loaded as RawQuestion[] : [];
}

/**
The questions of bank text that is not a file of domain/src. The copy is in the
temporary folder, where no package.json makes it an ES module.
*/
export function questionsOfText(text: string): RawQuestion[] {
    const folder = mkdtempSync(path.join(tmpdir(), 'bank-copy-'));
    const copy = path.join(folder, 'bank.ts');
    writeFileSync(copy, text);
    try {
        return questionsOf(copy);
    } finally {
        unlinkSync(copy);
        rmdirSync(folder);
    }
}
