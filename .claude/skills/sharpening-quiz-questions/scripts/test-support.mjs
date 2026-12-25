// Helpers that the tests of the gate scripts share.

import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The words that end each warning past a limit. */
export const REVIEW = 'cut what changes no reasoning and keep each necessary fact, or write the reason in word-budgets.json';

/**
The budgets of the tests. They are a copy, so a new number in word-budgets.json
breaks no test of the logic.
*/
export const BUDGETS = {
    setupWords: { targetMin: 25, targetMax: 40, limit: 60 },
    totalWords: { targetMin: 60, targetMax: 85, limit: 100 },
    formats: {
        short: {
            answerWords: { targetMin: 1, targetMax: 5, limit: 15 },
            questionWords: { max: 10, maxWithNoSetup: 10 },
        },
        standard: {
            answerWords: { targetMin: 5, targetMax: 10, limit: 15 },
            questionWords: { max: 25, maxWithNoSetup: 12 },
        },
        scenario: {
            answerWords: { targetMin: 5, targetMax: 10, limit: 15 },
            questionWords: { max: 25, maxWithNoSetup: 14 },
        },
    },
    undeclared: { shortFormMaxAnswerWords: 3 },
    shortFormOnly: { maxSetupSentences: 2, maxAnswerBandSpread: 1, bareQuestionWords: 8 },
    anyFormat: { maxQuestionSentenceWords: 25 },
    exceptions: [],
};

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

/**
Runs a gate script on a bank file with the given text, in a new folder under `parent`.
The script reads the given budgets, and not word-budgets.json.
*/
export function runOn(script, bankText, parent, budgets = BUDGETS) {
    const folder = join(mkdtempSync(join(parent, 'run-')), 'demo-questions');
    mkdirSync(folder);
    const file = join(folder, 'junior.ts');
    const budgetsFile = join(folder, 'budgets.json');
    writeFileSync(file, bankText);
    writeFileSync(budgetsFile, JSON.stringify(budgets));
    return spawnSync(process.execPath, [script, file, budgetsFile], { encoding: 'utf8' });
}
