#!/usr/bin/env node
// Lists the claims of the lessons of one area that no question uses, and the lessons with fewer than
// five questions whose key uses one of their claims. QUIZ-1337. The opposite list is claims-without-lesson.ts.
//
//     npm run claims-without-question -- vibe_coding
//     npm run claims-without-question -- vibe_coding --drafts src/vibe-coding-questions/mid.ts <draft file> ...
//
// check-lessons.ts fails the domain build with the same "unknown claim" message. It reads the generated
// citations, and this command reads the ledgers. With --drafts it answers as if the drafts were in that bank file.
// It exits 1 when a claim has no question.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { allLessons } from '../src/lessons/index.js';
import { claimsById, type Citations } from '../src/lessons/lesson-view.js';
import { areaOfBank, citationsOfLedger, ledgerFile, readDrafts, withReferences } from './bank-drafts.mjs';
import { claimGradeProblems, keyedQuestionCount } from './checks/lesson-check.js';

const USAGE = 'usage: npm run claims-without-question -- <area> [--drafts <bank file> <draft file> ...]';
const MIN_QUESTIONS = 5;

function fail(message: string): never {
    console.error(message);
    process.exit(2);
}

function given() {
    try {
        const { values, positionals } = parseArgs({ allowPositionals: true, options: { drafts: { type: 'string' }, root: { type: 'string' } } });
        const [area = '', ...draftFiles] = positionals;
        return { area, draftFiles, bankFile: values.drafts, root: path.resolve(values.root ?? path.join(__dirname, '../..')) };
    } catch (error) {
        return fail(`${(error as Error).message}\n${USAGE}`);
    }
}

const { area, bankFile, draftFiles, root } = given();
const lessons = allLessons.filter(lesson => lesson.area === area);
if (lessons.length === 0) {fail(`'${area}' has no lesson. ${USAGE}`);}
if ((bankFile === undefined) !== (draftFiles.length === 0)) {fail(USAGE);}
if (bankFile !== undefined) {
    const folder = path.basename(path.dirname(path.resolve(bankFile)));
    if (areaOfBank(folder) !== area) {fail(`${bankFile} is not a bank file of ${area}`);}
}

/**
The text of a ledger, with the references of the drafts when it is the ledger of the area.
*/
function ledgerText(ledgerArea: string): string {
    const file = ledgerFile(root, ledgerArea);
    if (!existsSync(file)) {return '';}
    const text = readFileSync(file, 'utf8');
    return bankFile !== undefined && ledgerArea === area ? withReferences(text, path.basename(bankFile), readDrafts(draftFiles)) : text;
}

function citations(): Citations {
    // A lesson can teach a claim of another area.
    const areas = new Set(lessons.flatMap(lesson => lesson.claimIds).map(id => id.replace(/-\d+$/, '')));
    try {
        return Object.assign({}, ...[...areas].map(one => citationsOfLedger(ledgerText(one)))) as Citations;
    } catch (error) {
        return fail((error as Error).message);
    }
}

const used = citations();
const byId = claimsById(used);
const problems = lessons.flatMap(lesson => claimGradeProblems(lesson, byId));
const thin = lessons.map(lesson => ({ id: lesson.id, count: keyedQuestionCount(lesson, used) })).filter(({ count }) => count < MIN_QUESTIONS);
for (const problem of problems) {console.log(problem);}
for (const { id, count } of thin) {console.log(`${id}: ${count} keyed question(s), fewer than ${MIN_QUESTIONS}`);}
console.log(`${area}: ${problems.length} claim(s) of a lesson with no question or a wrong grade, ${thin.length} lesson(s) with fewer than ${MIN_QUESTIONS} keyed questions`);
if (problems.length > 0) {process.exit(1);}
