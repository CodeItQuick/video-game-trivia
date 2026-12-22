// Prepares and checks the evidence scope review of the questions of one bank file. QUIZ-1225.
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
// scope-results.json, and exits 1 when a question goes outside its evidence.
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

export const SCOPE_PROMPT_VERSION = 'evidence-scope-brief-1';
export const ASPECTS = ['population', 'conditions', 'outcome', 'direction', 'limits', 'certainty'];
export const STANDINGS = ['match', 'wider', 'different'];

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
    },
};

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
    if (checked.toSorted().join() !== ASPECTS.toSorted().join()) {
        problems.push(`review.checks has '${checked.join()}', not each of '${ASPECTS.join()}' one time`);
    }
    const withoutFix = review.checks.filter(one => one.standing !== 'match' && one.suggestedFix.trim() === '');
    problems.push(...withoutFix.map(one => `review names no fix for the ${one.aspect}, which is ${one.standing}`));
    return problems;
}

/** One result row for each reviewed question. One aspect that is no match fails the question. */
export function scopeResults(questions, reviews) {
    return questions.map(({ position, questionKey: key, claims }) => {
        const flags = reviews[position].checks.filter(one => one.standing !== 'match');
        return { position, questionKey: key, claimIds: claims.map(one => one.id), passes: flags.length === 0, flags };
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

function claimsOfArea(area) {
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
        console.log(`#${row.position}  ${row.passes ? 'passes' : 'fails'}  ${row.claimIds.join(', ')}`);
        for (const { aspect, standing, explanation, suggestedFix } of row.flags) {
            console.log(`      ${aspect} is ${standing}: ${explanation} Fix: ${suggestedFix}`);
        }
    }
    const failed = results.filter(row => !row.passes).length;
    console.log(`${results.length} question(s) reviewed, ${failed} outside the evidence, ${withoutClaim.length} with no claim`);
    if (failed > 0) process.exit(1);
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
