#!/usr/bin/env node
// Writes the blind form of the questions of one bank file. QUIZ-1221.
//
//     npm run blind-questions -- <bank file> --out <folder> [--seed <text>] [--only 3,7]
//
// It writes two files to the folder. `blind.json` holds what a player sees: the
// setup, the question and the four answers, in a shuffled order with the labels
// A to D. `key.json` holds the slot behind each label, the correct label and
// the tags. A reviewer gets `blind.json` only.
//
// The same seed gives the same order. With no --seed, the script makes one.
// Each file records the seed.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { blindForm } from './checks/blind-form.js';
import { questionsOfText } from './load-bank.js';

const USAGE = 'usage: npm run blind-questions -- <bank file> --out <folder> [--seed <text>] [--only 3,7]';

function valueOf(flag: string): string | undefined {
    const at = process.argv.indexOf(flag);
    return at === -1 ? undefined : process.argv[at + 1] ?? fail(USAGE);
}

function fail(message: string): never {
    console.error(message);
    process.exit(1);
}

const given = process.argv[2] ?? '';
const bankFile = path.resolve(given);
const out = valueOf('--out');
if (!out || !given.endsWith('.ts') || !existsSync(bankFile)) {fail(USAGE);}

const all = questionsOfText(readFileSync(bankFile, 'utf8')).map((raw, index) => ({ position: index + 1, raw }));
if (all.length === 0) {fail(`'${given}' holds no four-answer question`);}

const only = valueOf('--only')?.split(',').map(Number);
const unknown = only?.filter(position => all.every(one => one.position !== position)) ?? [];
if (unknown.length > 0) {fail(`--only names a position that '${given}' does not have: ${unknown.join(', ')}`);}
const chosen = only ? all.filter(one => only.includes(one.position)) : all;

const seed = valueOf('--seed') ?? String(Date.now());
const source = { bank: path.basename(path.dirname(bankFile)), file: path.basename(bankFile), seed };
const { blind, key } = blindForm(chosen, seed);

const folder = path.resolve(out);
mkdirSync(folder, { recursive: true });
writeFileSync(path.join(folder, 'blind.json'), JSON.stringify({ ...source, questions: blind }, undefined, 2) + '\n');
writeFileSync(path.join(folder, 'key.json'), JSON.stringify({ ...source, questions: key }, undefined, 2) + '\n');
console.log(`${blind.length} question(s) of ${source.bank}/${source.file} written to ${folder}, seed ${seed}`);
