import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const SCRIPTS = path.join(import.meta.dirname, '../../../.claude/skills/reviewing-question-clarity/scripts');

// The complete reviews of one question: the original, which got `replace`, and an accepted draft. Both are
// historical reviews of `reviewer-brief-7` and `rubric-1`.
export const REVIEWS = path.join(import.meta.dirname, '../../../docs/question-quality/reviews/llm-apis-questions');
export const DRAFT = path.join(REVIEWS, 'senior-90-loop/draft-1');

export function changeJson(file, change) {
    const value = JSON.parse(readFileSync(file, 'utf8'));
    writeFileSync(file, JSON.stringify(change(value)));
}

/**
Writes the review of a copied folder again with the fields of the present brief, and gives its verdict.
*/
export function reviewWithPresentBrief(folder) {
    const file = path.join(folder, 'reviews/1.json');
    const present = { answerableWithoutKnowledge: undefined, explanationOnly: undefined, secondReadWords: undefined, promptVersion: 'reviewer-brief-9', inferredConcept: 'Fixed settings fit one workload.', solutionMethod: 'stated-facts', decisiveClues: ['a different mix'], assumedKnowledge: [], developerFindsAnswer: true, outsiderFindsAnswer: false, difficulty: 'Advanced', readingEffort: 'medium', removableSentences: [], unclearPhrases: [], giveaways: [] };
    changeJson(file, review => ({ ...review, ...present }));
    execFileSync(process.execPath, [path.join(SCRIPTS, 'reveal-reviews.mjs'), folder], { stdio: 'ignore' });
    execFileSync(process.execPath, [path.join(SCRIPTS, 'verdict-reviews.mjs'), folder], { stdio: 'ignore' });
}

/**
The question of a review folder, with its answers in the slots of the bank.
*/
export function questionOfReview(folder) {
    const { setup, question, answers } = JSON.parse(readFileSync(path.join(folder, 'blind.json'), 'utf8')).questions[0];
    const { slots } = JSON.parse(readFileSync(path.join(folder, 'key.json'), 'utf8')).questions[0];
    return { setup, question, ...Object.fromEntries(answers.map(({ label, text }) => [slots[label], text])) };
}
