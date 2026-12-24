#!/usr/bin/env node
// Ranks the bank files, and the questions of each file, by how much they need a fix. QUIZ-1249.
//
//     node domain/scripts/rank-questions.mjs [target ...] [--usage <file>] [--json]
//
// A target is a bank file or a folder. With no target, the command ranks all banks. It joins the rules
// and the reviews, and it changes no file. For one file it also lists each question with its reasons.
//
// `--usage` names the output of `npm run -s question:usage` in server/, which holds the displays and the
// player reports of each question. Without it, the ranking holds neither.
//
// It exits 0 for each ranking, and 2 when it cannot run.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';
import { parseArgs } from 'node:util';
import { judged, LEVELS, rankedFiles } from './question-ranking/rank.mjs';
import { loadRules } from './question-rules/engine.mjs';
import { bankFolders, readBanks } from './read-bank.mjs';
import { jsonOf, REPOSITORY } from './run-script.mjs';
import { table } from './table.mjs';

const require = createRequire(import.meta.url);
const DIST = '../../server/src/domain/dist';
const { trackById } = require(`${DIST}/role-track.js`);
const { bankQuestions } = require(`${DIST}/questioners/player-questioner.js`);
const { questionKey } = require(`${DIST}/question-key.js`);

// The track that a new player opens, by `defaultTrack` of frontend/src/track-link.ts.
const FIRST_TRACK = 'ai-assisted-developer';

const inRepository = file => path.relative(REPOSITORY, path.resolve(file)).replaceAll('\\', '/');

/**
The key by which the server stores a question.
*/
function keyOf(raw) {
    const answers = [raw.a, raw.b, raw.c, '', raw.e, ''];
    return questionKey({ message: () => raw.question, answer: slot => answers[slot], id: () => raw.id });
}

/**
The keys of the questions with which a first role test can start. Each role test starts at the easy
tier, and `bankQuestions` gives that tier first.
*/
function firstKeys() {
    const first = trackById(FIRST_TRACK).branches.map(branch => bankQuestions(branch.questionerType)[0]);
    return new Set(first.map(question => questionKey(question)));
}

const FILE_COLUMNS = {
    'file': one => one.file.replace('domain/src/', ''),
    'first test': one => one.isFirst ? 'yes' : '',
    ...Object.fromEntries([...LEVELS, 'keep'].map(level => [level, one => one[level]])),
    'reports': one => one.reports,
    'displays': one => one.displays,
};

function textOf(files, hasUsage) {
    const lines = [table([Object.keys(FILE_COLUMNS), ...files.map(one => Object.values(FILE_COLUMNS).map(cellOf => cellOf(one)))])];
    if (files.length === 1) {
        lines.push(files[0].ranked.flatMap((one, at) => [`${at + 1}. ${one.place}  ${one.level}`, ...one.reasons.map(reason => `     ${reason}`)]).join('\n'));
    }
    if (!hasUsage) {lines.push('No --usage file, so the reports and the displays are not counted.');}
    return lines.join('\n\n');
}

async function main() {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { usage: { type: 'string' }, json: { type: 'boolean' } } });
    const targets = positionals.map(target => path.resolve(target));
    const read = (targets.length > 0 ? targets : bankFolders(REPOSITORY)).flatMap(target => readBanks(target).banks);
    // Two targets can hold the same file, such as a file and its folder.
    const banks = new Map(read.map(one => [path.resolve(one.file), one])).values().toArray();
    if (banks.length === 0) {throw new Error('the targets hold no question with a key');}
    const usage = values.usage ? JSON.parse(readFileSync(values.usage, 'utf8')) : { displays: {}, reports: {} };

    const [rules, found, reviews] = await Promise.all([loadRules(), jsonOf('question-rules.mjs', ...targets), jsonOf('review-questions.mjs', ...targets, '--status')]);
    const categories = new Map(rules.map(rule => [rule.id, rule.category]));
    const open = found.issues.filter(one => !one.accepted).map(one => ({ ...one, category: categories.get(one.rule) }));
    const issuesAt = Map.groupBy(open, one => `${one.file} #${one.index}`);
    const reviewAt = new Map(reviews.questions.map(one => [one.question, one]));
    const first = firstKeys();

    const questions = banks.flatMap(({ file, questions: own }) => {
        const isFirst = own.some(one => first.has(keyOf(one.raw)));
        return own.map(one => {
            const place = `${inRepository(file)} #${one.index}`;
            const key = keyOf(one.raw);
            return judged({ place, file: inRepository(file), issues: issuesAt.get(place) ?? [], review: reviewAt.get(place), isFirst, reports: usage.reports[key], displays: usage.displays[key] });
        });
    });
    const files = rankedFiles(questions);
    console.log(values.json ? JSON.stringify({ files }, undefined, 2) : textOf(files, values.usage !== undefined));
}

try {
    await main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
