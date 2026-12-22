// Helpers that the tests of the gate scripts share.

import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The words that end each flag past a maximum. */
export const REVIEW = 'review it, or record an exception in word-budgets.json';

/**
The budgets of the tests. They are a copy, so a new number in word-budgets.json
breaks no test of the logic.
*/
export const BUDGETS = {
    formats: {
        short: {
            setupWords: { recommended: 22, max: 35 },
            answerWords: { recommendedMin: 1, recommendedMax: 5, max: 8 },
            totalWords: { recommended: 50, max: 75 },
            questionWords: { max: 10, maxWithNoSetup: 10 },
        },
        standard: {
            setupWords: { recommended: 35, max: 60 },
            answerWords: { recommendedMin: 3, recommendedMax: 10, max: 15 },
            totalWords: { recommended: 80, max: 120 },
            questionWords: { max: 25, maxWithNoSetup: 12 },
        },
        scenario: {
            setupWords: { recommended: 60, max: 100 },
            answerWords: { recommendedMin: 3, recommendedMax: 15, max: 25 },
            totalWords: { recommended: 120, max: 180 },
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
