#!/usr/bin/env node
// Tells which questions a review approved, and prepares the next batch of blind reviews. QUIZ-1241.
//
//     node domain/scripts/review-questions.mjs [target ...] [--since <git ref>] [--batch 10] [--again] [--json]
//     node domain/scripts/review-questions.mjs [target ...] [--since <git ref>] --status [--json]
//
// A target is a bank file or a folder. With no target, the command reads all banks. The first
// form writes blind.json and key.json for each file of the batch. The skill
// reviewing-question-clarity then sends each question to an agent, because no script reviews.
//
// It leaves out a question with an Error of the rules, a question with a finished review of the
// present words, and a question whose review started in an earlier run. It names the folder of
// that run, so the run continues there, and each reviewed question that needs one more review. `--again` also takes a question that an older version of
// the brief reviewed. `--status` prepares nothing, and lists the questions that wait for a review.
//
// It exits 0 for each status, because a review is work for agents. It exits 2 when it cannot run.
import { execFileSync } from 'node:child_process';
import { hash } from 'node:crypto';
import { existsSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { claimsOfArea } from '../../.claude/skills/reviewing-question-clarity/scripts/evidence-scope.mjs';
import { PROMPT_VERSION } from '../../.claude/skills/reviewing-question-clarity/scripts/review-schema.mjs';
import { changedQuestions } from './bank-history.mjs';
import { explanationStatuses } from './checks/explanation-check.ts';
import { checkBanks, loadRules } from './question-rules/engine.mjs';
import { readReviews, STATUSES, statusesOf } from './question-reviews/status.mjs';
import { bankFolders, readBanks, wordsOf } from './read-bank.mjs';

const DOMAIN = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPOSITORY = path.join(DOMAIN, '..');
const REVIEWS = path.join(REPOSITORY, 'docs/question-quality/reviews');
const WHOLE_NUMBER = /^[1-9]\d*$/;

const inRepository = file => path.relative(REPOSITORY, path.resolve(file)).replaceAll('\\', '/');
const placeOf = ({ file, index }) => `${inRepository(file)}#${index}`;

/**
The places of the questions with an open Error. A rule on a whole bank needs each file of the bank.
*/
async function placesWithError(questions) {
    const folders = [...new Set(questions.map(one => path.dirname(path.resolve(one.file))))];
    const all = folders.flatMap(folder => readBanks(folder).banks).flatMap(one => one.questions);
    const { issues } = checkBanks(await loadRules(), all, { isAsked: () => true, pathInRepository: inRepository });
    return new Set(issues.filter(one => one.severity === 'Error' && !one.accepted).map(one => `${one.file}#${one.index}`));
}

/**
Writes the blind form of the questions of one file. The name of the folder holds the version of the
brief and a hash of the words, so the same batch always gets the same folder. It does not hold the name of
the file, because a blind reviewer sees the path and must not see the tier. blind.json names the file.
*/
function prepare(root, file, questions) {
    const digest = hash('sha256', JSON.stringify(questions.map(one => wordsOf(one.raw))), 'hex').slice(0, 8);
    const folder = path.join(root, questions[0].bank, `batch-${PROMPT_VERSION.replace('reviewer-', '')}-${digest}`);
    const positions = questions.map(one => one.index);
    // The script writes this file last, so a run that stopped between the two files starts again.
    if (!existsSync(path.join(folder, 'key.json'))) {
        const command = ['node_modules/ts-node/dist/bin.js', '--transpile-only', '--project', 'scripts/tsconfig.json', 'scripts/blind-questions.ts'];
        execFileSync(process.execPath, [...command, path.resolve(file), '--out', folder, '--only', positions.join(',')], { cwd: DOMAIN, stdio: ['ignore', 'ignore', 'inherit'] });
    }
    return { folder: inRepository(folder), positions };
}

const placeText = question => `${inRepository(question.file)} #${question.index}`;

const positionsText = positions => positions.map(position => `#${position}`).join(', ');

function textOf({ counts, waiting, prepared, unfinished, withError, open }) {
    return [
        ...waiting.map(one => `pending  ${one.question}: ${one.why}`),
        ...withError.map(one => `not reviewed, because a rule finds an Error  ${one}`),
        ...open.map(one => `continue ${one.question} in ${one.folder}: ${one.why}`),
        ...unfinished.map(one => `continue the review of ${positionsText(one.positions)} in ${one.folder}`),
        ...prepared.map(one => `prepared ${positionsText(one.positions)} in ${one.folder}`),
        Object.entries(counts).map(([status, count]) => `${count} ${status}`).join(', '),
    ].join('\n');
}

const rowOf = ({ question, status, why, critical, isUnconfirmed, isReviewed, hasEvidence, promptVersion, rubricVersion, questionKey, folder, dimensions }) => ({
    question: placeText(question), bank: question.bank, status, why, critical, isUnconfirmed, isReviewed, hasEvidence, promptVersion, rubricVersion, questionKey, folder: folder && inRepository(folder),
    dimensions: dimensions?.map(({ name, points, of, isUnmeasured }) => ({ name, points, of, isUnmeasured })),
});

function byFolder(statuses) {
    const groups = Map.groupBy(statuses.map(one => one.unfinished), one => one.folder);
    return [...groups].map(([folder, all]) => ({ folder: inRepository(folder), positions: all.map(one => one.position) }));
}

async function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            since: { type: 'string' }, batch: { type: 'string', default: '10' }, again: { type: 'boolean' },
            status: { type: 'boolean' }, json: { type: 'boolean' }, reviews: { type: 'string', default: REVIEWS },
        },
    });
    if (!WHOLE_NUMBER.test(values.batch)) {throw new Error(`--batch needs a number of questions, and '${values.batch}' is not one`);}
    const read = (positionals.length > 0 ? positionals : bankFolders(REPOSITORY)).flatMap(target => readBanks(target).banks);
    // Two targets can hold the same file, such as a file and its folder.
    const every = new Map(read.map(one => [path.resolve(one.file), one.questions])).values().toArray().flat();
    if (every.length === 0) {throw new Error('the targets hold no question with a key');}
    const changed = values.since === undefined ? undefined : changedQuestions(REPOSITORY, values.since, every);
    const asked = changed ? every.filter(one => changed.has(one)) : every;

    const reviewsFolder = path.resolve(values.reviews);
    const statuses = statusesOf(asked, { reviews: await readReviews(reviewsFolder), claimsOf: claimsOfArea, explanations: explanationStatuses(reviewsFolder) });
    const counts = Object.fromEntries(STATUSES.map(status => [status, statuses.filter(one => one.status === status).length]));
    const isWanted = one => !one.isReviewed || (values.again && one.promptVersion !== PROMPT_VERSION);
    const wanted = values.status ? [] : statuses.filter(one => isWanted(one));
    const errors = wanted.length > 0 ? await placesWithError(wanted.map(one => one.question)) : new Set();
    const clean = wanted.filter(one => !errors.has(placeOf(one.question)));
    const started = clean.filter(one => one.unfinished);
    // The reviews that an earlier run started are part of this batch, so a second run adds no work.
    const free = Math.max(0, Number(values.batch) - started.length);
    const batch = clean.filter(one => !one.unfinished).slice(0, free);
    const result = {
        promptVersion: PROMPT_VERSION,
        counts,
        // With no `--status`, the batch is the answer. A list of 11,000 pending questions hides it.
        waiting: values.status ? statuses.filter(one => one.status === 'pending').map(one => ({ question: placeText(one.question), why: one.why })) : [],
        withError: wanted.filter(one => errors.has(placeOf(one.question))).map(one => placeText(one.question)),
        unfinished: byFolder(started),
        // A reviewed question can still need a second review, or one of its evidence, objective or explanation.
        open: values.status ? [] : statuses.filter(one => one.isReviewed && one.status === 'pending').map(one => ({ question: placeText(one.question), folder: inRepository(one.folder), why: one.why })),
        prepared: [...Map.groupBy(batch, one => one.question.file)].map(([file, all]) => prepare(reviewsFolder, file, all.map(one => one.question))),
    };
    console.log(values.json ? JSON.stringify({ ...result, ...(values.status && { questions: statuses.map(one => rowOf(one)) }) }, undefined, 2) : textOf(result));
}

try {
    await main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
