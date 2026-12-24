// Prepares and checks the evidence scope review of the questions of one bank file. QUIZ-1225.
// QUIZ-1227 adds the design of the research and five ways to overstate a finding.
//
//   node .claude/skills/reviewing-question-clarity/scripts/evidence-scope.mjs --prepare <bank file> --out <folder> [--only 3,7]
//   node .claude/skills/reviewing-question-clarity/scripts/evidence-scope.mjs <folder>
//
// The first form writes scope.json: each question with its key, beside the claims of
// its ledger rows and their boundaries. A claim comes from `evidenceClaimIds` of the
// intent. If that list is empty, it comes from each ledger row that names the
// question with the role `key`. A question with no claim is reported and not reviewed.
//
// The second form checks one scope-reviews/<position>.json for each question, writes
// scope-results.json, and exits 1 when a question goes outside its evidence or overstates it
// materially.
//
// scope.json shows the key, so no blind reviewer reads it. This script reads and
// writes no file of the blind review.

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readBankFile } from '../../../../domain/scripts/read-bank.mjs';
import { questionKey } from '../../../../domain/src/question-key.ts';
import { parseLedger } from '../../evidence-based-practice-questions/scripts/validate-ledger.mjs';
import { readEach, schemaProblems } from './review-schema.mjs';

const LEDGERS = fileURLToPath(new URL('../../../../docs/research/practice/', import.meta.url));

export const SCOPE_PROMPT_VERSION = 'evidence-scope-brief-2';
export const ASPECTS = ['population', 'conditions', 'outcome', 'direction', 'limits', 'certainty'];
export const STANDINGS = ['match', 'wider', 'different'];
export const DESIGNS = ['experimental', 'observational', 'benchmark', 'mixed', 'unknown'];
export const OVERSTATEMENTS = ['cause', 'individual', 'likelihood', 'diagnosis', 'generalization'];
export const SEVERITIES = ['none', 'minor', 'material'];

const text = { type: 'string', minLength: 1 };

// Each property is required, and no other property is allowed.
export const SCOPE_SCHEMA = {
    type: 'object',
    properties: {
        questionKey: text,
        promptVersion: { type: 'string', enum: [SCOPE_PROMPT_VERSION] },
        checks: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    aspect: { type: 'string', enum: ASPECTS },
                    inQuestion: text,
                    inEvidence: text,
                    standing: { type: 'string', enum: STANDINGS },
                    explanation: text,
                    suggestedFix: { type: 'string' },
                },
            },
        },
        design: {
            type: 'object',
            properties: { kind: { type: 'string', enum: DESIGNS }, basis: text },
        },
        overstatements: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    kind: { type: 'string', enum: OVERSTATEMENTS },
                    inQuestion: text,
                    inEvidence: text,
                    severity: { type: 'string', enum: SEVERITIES },
                    explanation: text,
                    suggestedFix: { type: 'string' },
                },
            },
        },
    },
};

const isSameSet = (given, all) => given.toSorted().join() === all.toSorted().join();

/** `ai_code_review-69` -> `ai_code_review`. */
const areaOf = claimId => claimId.replace(/-\d+$/, '');

/**
 * The claims that a question rests on, and the problems of its references. A fixture
 * is a copy of a bank question, and its `source` names the place of the original.
 * `claimsOf` gives the ledger rows of an area, or none when the area has no ledger.
 */
export function evidenceOf(raw, ownPlace, claimsOf) {
    const named = raw.intent?.evidenceClaimIds ?? [];
    if (named.length === 0) {
        const [, folder, file, index] = /([^/]+)-questions\/([^/]+)#(\d+)$/.exec(raw.source ?? ownPlace) ?? [];
        if (!folder) return { claims: [], problems: [] };
        const claims = claimsOf(folder.replaceAll('-', '_'))
            .filter(claim => claim.questions.some(one => one.file === file && one.index === Number(index) && one.role === 'key'));
        return { claims, problems: [] };
    }
    const claims = named.map(claimId => claimsOf(areaOf(claimId)).find(claim => claim.id === claimId));
    const problems = named.flatMap((claimId, index) => {
        if (!claims[index]) return [`the claim '${claimId}' is not in a ledger`];
        return claims[index].sources.length === 0 ? [`the claim '${claimId}' names no source`] : [];
    });
    return { claims: claims.filter(Boolean), problems };
}

/** What the scope reviewer reads. It leaves out the explanation, which can excuse a wrong scenario. */
export function scopeQuestion(position, raw, claims) {
    const answers = [raw.a, raw.b, raw.c, '', raw.e, ''];
    return {
        position,
        questionKey: questionKey({ id: () => raw.id, message: () => raw.question, answer: slot => answers[slot] }),
        setup: raw.setup ?? '',
        question: raw.question,
        correctAnswer: raw.c,
        wrongAnswers: [raw.a, raw.b, raw.e],
        claims: claims.map(({ id, claim, grade, boundary }) => ({ id, claim, grade, boundary })),
    };
}

/** The problems of one scope review of one question. */
export function scopeProblems(review, question) {
    const problems = schemaProblems(SCOPE_SCHEMA, review, 'review');
    if (problems.length > 0) return problems;
    if (review.questionKey !== question.questionKey) {
        problems.push(`review.questionKey is '${review.questionKey}', and the question has '${question.questionKey}'`);
    }
    const checked = review.checks.map(one => one.aspect);
    if (!isSameSet(checked, ASPECTS)) {
        problems.push(`review.checks has '${checked.join()}', not each of '${ASPECTS.join()}' one time`);
    }
    const kinds = review.overstatements.map(one => one.kind);
    if (!isSameSet(kinds, OVERSTATEMENTS)) {
        problems.push(`review.overstatements has '${kinds.join()}', not each of '${OVERSTATEMENTS.join()}' one time`);
    }
    const withoutFix = review.checks.filter(one => one.standing !== 'match' && one.suggestedFix.trim() === '');
    problems.push(...withoutFix.map(one => `review names no fix for the ${one.aspect}, which is ${one.standing}`));
    const overstatedWithoutFix = review.overstatements.filter(one => one.severity !== 'none' && one.suggestedFix.trim() === '');
    problems.push(...overstatedWithoutFix.map(one => `review names no fix for the ${one.kind}, which is ${one.severity}`));
    return problems;
}

/**
 * One result row for each reviewed question. One aspect that is no match fails the question,
 * and so does one material overstatement. A minor overstatement is a note.
 */
export function scopeResults(questions, reviews) {
    return questions.map(({ position, questionKey: key, claims }) => {
        const { checks, design, overstatements } = reviews[position];
        const flags = checks.filter(one => one.standing !== 'match');
        const overstated = overstatements.filter(one => one.severity === 'material');
        const notes = overstatements.filter(one => one.severity === 'minor');
        const passes = flags.length === 0 && overstated.length === 0;
        return { position, questionKey: key, claimIds: claims.map(one => one.id), design, passes, flags, overstated, notes };
    });
}

function fail(lines) {
    for (const line of lines) console.error(line);
    process.exit(1);
}

function save(file, value) {
    writeFileSync(file, JSON.stringify(value, undefined, 2) + '\n');
}

const ledgers = new Map();

/** The ledger rows of an area, or none when the area has no ledger. */
export function claimsOfArea(area) {
    if (!ledgers.has(area)) {
        const file = join(LEDGERS, `${area}.md`);
        ledgers.set(area, existsSync(file) ? parseLedger(readFileSync(file, 'utf8')).claims : []);
    }
    return ledgers.get(area);
}

function prepare(bankFile, folder, only) {
    const reviews = join(folder, 'scope-reviews');
    if (existsSync(reviews) && readdirSync(reviews).length > 0) fail([`${reviews}: holds the reviews of an earlier run. Use a new folder.`]);
    const { kind, questions: bank } = readBankFile(bankFile);
    if (kind !== 'bank') fail([`${bankFile}: is not a bank of four-answer questions`]);
    const unknown = (only ?? []).filter(position => !bank[position - 1]);
    if (unknown.length > 0) fail([`--only names a position that the bank does not have: ${unknown.join(', ')}`]);
    const source = { bank: basename(dirname(bankFile)), file: basename(bankFile) };
    const questions = [];
    const withoutClaim = [];
    const problems = [];
    for (const position of only ?? bank.keys().map(index => index + 1)) {
        const raw = bank[position - 1];
        const evidence = evidenceOf(raw, `${source.bank}/${source.file}#${position}`, claimsOfArea);
        problems.push(...evidence.problems.map(problem => `${source.bank}/${source.file} #${position}: ${problem}`));
        if (evidence.claims.length === 0) withoutClaim.push(position);
        else questions.push(scopeQuestion(position, raw, evidence.claims));
    }
    if (problems.length > 0) fail(problems);
    mkdirSync(reviews, { recursive: true });
    save(join(folder, 'scope.json'), { ...source, withoutClaim, questions });
    console.log(`${questions.length} question(s) to review`);
    if (withoutClaim.length > 0) console.log(`no claim, not reviewed: ${withoutClaim.map(position => `#${position}`).join(', ')}`);
}

function check(folder) {
    const file = join(folder, 'scope.json');
    if (!existsSync(file)) fail([`${file}: does not exist. Run this script with --prepare first.`]);
    const { bank, file: bankFile, withoutClaim, questions } = JSON.parse(readFileSync(file, 'utf8'));
    const { values, problems } = readEach(join(folder, 'scope-reviews'), questions, scopeProblems);
    if (problems.length > 0) fail(problems);
    const results = scopeResults(questions, values);
    save(join(folder, 'scope-results.json'), { bank, file: bankFile, promptVersion: SCOPE_PROMPT_VERSION, withoutClaim, results });
    for (const row of results) {
        console.log(`#${row.position}  ${row.passes ? 'passes' : 'fails'}  ${row.claimIds.join(', ')}  ${row.design.kind}`);
        for (const { aspect, standing, explanation, suggestedFix } of row.flags) {
            console.log(`      ${aspect} is ${standing}: ${explanation} Fix: ${suggestedFix}`);
        }
        for (const { kind, severity, explanation, suggestedFix } of [...row.overstated, ...row.notes]) {
            console.log(`      ${kind} is overstated, ${severity}: ${explanation} Fix: ${suggestedFix}`);
        }
    }
    const outside = results.filter(row => row.flags.length > 0).length;
    const overstatedOnly = results.filter(row => row.flags.length === 0 && row.overstated.length > 0).length;
    console.log(`${results.length} question(s) reviewed, ${outside} outside the evidence, ${overstatedOnly} only overstated, ${withoutClaim.length} with no claim`);
    if (results.some(row => !row.passes)) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const given = process.argv.slice(2);
    const valueOf = flag => (given.includes(flag) ? given[given.indexOf(flag) + 1] : undefined);
    const bankFile = valueOf('--prepare');
    const folder = given.includes('--prepare') ? valueOf('--out') : given[0];
    if (!folder || given.at(-1) === '--only' || (given.includes('--prepare') && !existsSync(bankFile))) {
        fail(['usage: node evidence-scope.mjs --prepare <bank file> --out <folder> [--only 3,7], or node evidence-scope.mjs <folder>']);
    }
    if (bankFile) prepare(resolve(bankFile), resolve(folder), valueOf('--only')?.split(',').map(Number));
    else check(resolve(folder));
}
