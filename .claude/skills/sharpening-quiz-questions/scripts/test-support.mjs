// Helpers that the tests of the gate scripts share.

import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The words that end each flag past a maximum. */
export const REVIEW = 'review it, or record an exception in word-budgets.json';

/** A text of `count` words. */
export function words(count) {
    return Array.from({ length: count }, () => 'word').join(' ');
}

/** A short-form question that passes each gate, with the given fields in place of its own. */
export function question(fields = {}) {
    return {
        setup: 'Your test passes alone. In the suite it fails.',
        question: 'What is the most likely cause?',
        options: { a: 'Runner bug', b: 'Timing jitter', c: 'Leftover data', e: 'Duplicate coverage' },
        ...fields,
    };
}

/** Runs a gate script on a bank file with the given text, in a new folder under `parent`. */
export function runOn(script, bankText, parent) {
    const file = join(mkdtempSync(join(parent, 'bank-')), 'junior.ts');
    writeFileSync(file, bankText);
    return spawnSync(process.execPath, [script, file], { encoding: 'utf8' });
}
