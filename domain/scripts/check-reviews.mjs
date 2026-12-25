#!/usr/bin/env node
// Fails when a changed question has no objective, or no passed review of its present content. QUIZ-1332.
//
//     node domain/scripts/check-reviews.mjs --since <git ref> [target ...] [--root <repository>]
//
// QQ034: the area has a catalogue in docs/learning-objectives, and the mapping gives the question no objective.
// QQ035: no finished review with the present brief and rubric approves the present words, objective and claims.
// QQ036: the review of the present content asks for a revision, a replacement or a person.
//
// It reads the reviews that agents finished before, and it starts none. It exits 1 for a finding, and 2 when it cannot run.
import path from 'node:path';
import process from 'node:process';
import { parseArgs } from 'node:util';
import { claimsOfArea } from '../../.claude/skills/reviewing-question-clarity/scripts/evidence-scope.mjs';
import { PROMPT_VERSION } from '../../.claude/skills/reviewing-question-clarity/scripts/review-schema.mjs';
import { RUBRIC } from '../../.claude/skills/reviewing-question-clarity/scripts/verdict-reviews.mjs';
import { questionKey, textKey } from '../src/question-key.ts';
import { changedBankFolders, changedQuestions, mergeBase } from './bank-history.mjs';
import { explanationStatuses } from './checks/explanation-check.ts';
import { readObjectives } from './question-coverage/objectives.mjs';
import { gateFindings, materialOf } from './question-reviews/gate.mjs';
import { readReviews, statusesOf } from './question-reviews/status.mjs';
import { asQuestion, readBanks, wordsOf } from './read-bank.mjs';
import { REPOSITORY } from './run-script.mjs';

const present = { promptVersion: PROMPT_VERSION, rubricVersion: RUBRIC.version };

function keysOf(raw) {
    const question = asQuestion(raw);
    return { questionKey: questionKey(question), version: textKey(question) };
}

/**
The catalogue and the mapping of a bank. Each file is read one time.
*/
function objectivesReader(root) {
    const known = new Map();
    return bank => {
        const area = bank.replace(/-questions$/, '').replaceAll('-', '_');
        if (!known.has(area)) {known.set(area, readObjectives(path.join(root, 'docs/learning-objectives'), area));}
        return known.get(area);
    };
}

async function main() {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { since: { type: 'string' }, root: { type: 'string' } } });
    if (values.since === undefined) {throw new Error('usage: node domain/scripts/check-reviews.mjs --since <git ref> [target ...]');}
    const root = path.resolve(values.root ?? REPOSITORY);
    const targets = positionals.length > 0 ? positionals : changedBankFolders(root, mergeBase(root, values.since));
    const read = targets.flatMap(target => readBanks(target).banks);
    // Two targets can hold the same file, such as a file and its folder.
    const questions = new Map(read.map(one => [path.resolve(one.file), one.questions])).values().toArray().flat();
    const changed = [...changedQuestions(root, values.since, questions, materialOf)];
    if (changed.length === 0) {
        console.log('No question has new words, a new objective or new claims');
        return 0;
    }

    const reviews = path.join(root, 'docs/question-quality/reviews');
    const statuses = statusesOf(changed, { reviews: await readReviews(reviews), claimsOf: claimsOfArea, explanations: explanationStatuses(reviews) });
    const reworded = changedQuestions(root, values.since, questions, wordsOf);
    const findings = gateFindings(statuses, { reworded, objectivesOf: objectivesReader(root), keysOf, present });
    for (const { rule, question, message } of findings) {console.log(`${rule} ${question.bank}/${path.basename(question.file)} #${question.index}: ${message}`);}
    console.log(`${changed.length} changed question(s) checked against ${present.promptVersion} and ${present.rubricVersion}, ${findings.length} finding(s)`);
    return findings.length > 0 ? 1 : 0;
}

try {
    process.exitCode = await main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
