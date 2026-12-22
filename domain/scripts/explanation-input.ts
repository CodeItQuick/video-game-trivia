#!/usr/bin/env node
// Writes what an explanation review reads. QUIZ-1226.
//
//     npm run explanation-input -- <bank file> --out <folder> [--only 3,7]
//
// It writes explanations.json: each question with its key, its wrong answers, its
// explanation and the ledger row of each claim. The file shows the correct answer.
// So the script refuses a folder that holds a blind form while its blind review is
// not recorded in results.json. A results.json of an earlier blind form does not count.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { explanationKeyOf } from './checks/explanation-check.js';
import { keyOf } from './checks/question-check.js';
import { questionsOfText } from './load-bank.js';

const LEDGERS = path.join(__dirname, '../../docs/research/practice');

function fail(message: string): never {
    console.error(message);
    process.exit(1);
}

type Evidence = { claimId: string; claim: string; grade: string; boundary: string };

function evidenceOf(claimId: string): Evidence {
    const ledger = path.join(LEDGERS, `${claimId.replace(/-\d+$/, '')}.md`);
    const lines = existsSync(ledger) ? readFileSync(ledger, 'utf8').split('\n') : [];
    const row = lines.find(line => line.startsWith(`| ${claimId} |`));
    if (!row) {fail(`the claim '${claimId}' is not in a ledger`);}
    const cells = row.split('|').map(cell => cell.trim());
    const [claim = '', grade = '', boundary = ''] = cells.slice(2);
    return { claimId, claim, grade, boundary };
}

/**
The seed and the positions, which are the same in a blind form and in its results.
*/
function runOf(file: string): string {
    type FormOrResults = { seed: string; questions?: { position: number }[]; results?: { position: number }[] };
    const { seed, questions, results } = JSON.parse(readFileSync(file, 'utf8')) as FormOrResults;
    const positions = (questions ?? results ?? []).map(one => one.position);
    return [seed, ...positions].join(' ');
}

function isBlindReviewOpen(reviewFolder: string): boolean {
    const blind = path.join(reviewFolder, 'blind.json');
    const results = path.join(reviewFolder, 'results.json');
    return existsSync(blind) && (!existsSync(results) || runOf(blind) !== runOf(results));
}

const { values, positionals } = parseArgs({ allowPositionals: true, options: { out: { type: 'string' }, only: { type: 'string' } } });
const bankFile = path.resolve(positionals[0] ?? '');
if (!values.out || !bankFile.endsWith('.ts') || !existsSync(bankFile)) {
    fail('usage: npm run explanation-input -- <bank file> --out <folder> [--only 3,7]');
}
const folder = path.resolve(values.out);
if (isBlindReviewOpen(folder)) {
    fail(`${folder}: holds a blind review that is not recorded. Run reveal-reviews.mjs first, because explanations.json shows the key.`);
}

const all = questionsOfText(readFileSync(bankFile, 'utf8')).map((raw, index) => ({ position: index + 1, raw }));
const only = values.only?.split(',').map(Number) ?? all.map(one => one.position);
const chosen = only.map(position => all.find(one => one.position === position) ?? fail(`the bank has no question ${position}`));
const withoutExplanation = chosen.filter(({ raw }) => !raw.explanation?.trim()).map(({ position }) => `#${position}`);
if (chosen.length === 0) {fail(`'${bankFile}' holds no four-answer question`);}
if (withoutExplanation.length > 0) {fail(`no explanation to review: ${withoutExplanation.join(', ')}. Write it first.`);}

const questions = chosen.map(({ position, raw }) => ({
    position,
    questionKey: keyOf(raw),
    explanationKey: explanationKeyOf(raw),
    setup: raw.setup ?? '',
    question: raw.question,
    correctAnswer: raw.c,
    wrongAnswers: { a: raw.a, b: raw.b, e: raw.e },
    explanation: raw.explanation,
    evidence: (raw.intent?.evidenceClaimIds ?? []).map(claimId => evidenceOf(claimId)),
}));
const source = { bank: path.basename(path.dirname(bankFile)), file: path.basename(bankFile) };
mkdirSync(folder, { recursive: true });
writeFileSync(path.join(folder, 'explanations.json'), JSON.stringify({ ...source, questions }, undefined, 2) + '\n');
console.log(`${questions.length} explanation(s) of ${source.bank}/${source.file} written to ${folder}`);
