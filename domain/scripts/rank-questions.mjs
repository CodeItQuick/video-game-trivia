#!/usr/bin/env node
// Ranks the bank files, and the questions, by how much they need a fix. QUIZ-1249 and QUIZ-1346.
//
//     node domain/scripts/rank-questions.mjs [target ...] [--usage <file>] [--json]
//
// A target is a bank file or a folder. With no target, the command ranks all banks. It joins the rules
// and the reviews with the reading effort and the technical depth, and it changes no file. It names the ten questions to fix
// first, and all of them for one file. Then it names the questions to keep. A question with a factual or a critical defect
// comes before one that is only long and shallow, because a wrong key harms a player more.
//
// `--json` gives one record for each question, with each metric of section 12 of the criteria of E106. `null` is unknown.
//
// `--usage` names the output of `npm run -s question:usage` in server/, which holds the displays and the
// player reports of each question. Without it, the ranking holds neither.
//
// It exits 0 for each ranking, and 2 when it cannot run.
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';
import { parseArgs } from 'node:util';
import { effortByDepth, GROUPS, judged, LEVELS, ranked, rankedFiles } from './question-ranking/rank.mjs';
import { recordOf } from './question-ranking/record.mjs';
import { loadRules } from './question-rules/engine.mjs';
import { asQuestion, bankFolders, readBanks } from './read-bank.mjs';
import { jsonOf, REPOSITORY } from './run-script.mjs';
import { table } from './table.mjs';

const require = createRequire(import.meta.url);
const DIST = '../../server/src/domain/dist';
const { trackById } = require(`${DIST}/role-track.js`);
const { bankQuestions } = require(`${DIST}/questioners/player-questioner.js`);
const { questionKey } = require(`${DIST}/question-key.js`);
const { allLessons } = require(`${DIST}/lessons/index.js`);
const { lessonIndex } = require(`${DIST}/lessons/lesson-view.js`);
const { citationsByStem } = require(`${DIST}/generated/practice-citations.js`);
const MAPPINGS = path.join(REPOSITORY, 'docs/learning-objectives/mappings');

// The track that a new player opens, by `defaultTrack` of frontend/src/track-link.ts.
const FIRST_TRACK = 'ai-assisted-developer';

const inRepository = file => path.relative(REPOSITORY, path.resolve(file)).replaceAll('\\', '/');

/**
The key by which the server stores a question.
*/
function keyOf(raw) {
    return questionKey(asQuestion(raw));
}

/**
The keys of the questions with which a first role test can start. Each role test starts at the easy
tier, and `bankQuestions` gives that tier first.
*/
function firstKeys() {
    const first = trackById(FIRST_TRACK).branches.map(branch => bankQuestions(branch.questionerType)[0]);
    return new Set(first.map(question => questionKey(question)));
}

/**
Gives the lessons of a question: each lesson of its area that teaches a claim behind its key, and each one
whose worked example a mapping joins to it. An empty list says that no lesson has the question.
*/
function lessonsReader() {
    const byClaim = lessonIndex(allLessons);
    const files = readdirSync(MAPPINGS).filter(name => name.endsWith('.json')).map(name => path.join(MAPPINGS, name));
    const joined = files.map(file => readFileSync(file, 'utf8')).flatMap(text => JSON.parse(text).lessons ?? []);
    const byQuestion = Map.groupBy(joined, one => one.questionKey);
    return ({ bank, question }, key) => {
        const area = bank.replace(/-questions$/, '').replaceAll('-', '_');
        const claims = (citationsByStem[question] ?? []).filter(one => one.role === 'key' && one.area === area);
        const taught = claims.flatMap(one => byClaim[one.claimId] ?? []).map(one => one.id);
        const shown = (byQuestion.get(key) ?? []).map(one => one.lessonId);
        return [...new Set([...taught, ...shown])];
    };
}

/**
Gives the row of results.json for a review, or undefined when no finished review read the present words.
*/
function resultsReader() {
    const folders = new Map();
    return ({ isReviewed, folder, questionKey: reviewed }) => {
        if (!isReviewed) {return;}
        const file = path.join(REPOSITORY, folder, 'results.json');
        if (!folders.has(file)) {folders.set(file, JSON.parse(readFileSync(file, 'utf8')).results);}
        return folders.get(file).find(one => one.questionKey === reviewed);
    };
}

const FILE_COLUMNS = {
    'file': one => one.file.replace('domain/src/', ''),
    'first test': one => one.isFirst ? 'yes' : '',
    ...Object.fromEntries(GROUPS.map(level => [level, one => one[level]])),
    'reports': one => one.reports,
    'displays': one => one.displays,
};

/**
The JSON of a result. JSON has no `undefined`, and a metric that goes away does not say that it is unknown.
*/
// eslint-disable-next-line unicorn/no-null
const jsonText = result => JSON.stringify(result, (_, value) => value === undefined ? null : value, 2);

const FIRST = 10;

const withFindings = questions => questions.flatMap((one, at) => [
    `${at + 1}. ${one.place}  ${one.level}  ${one.measured.totalWords} words, depth ${one.depth.level}`,
    ...one.findings.map(({ severity, text }) => `     ${severity}  ${text}`),
]);

/**
The places of questions, with each file one time.
*/
const byFile = questions => [...Map.groupBy(questions, one => one.file)].map(([file, own]) => `  ${file} ${own.map(one => one.place.slice(file.length + 1)).join(', ')}`);

function textOf({ files, questions, effort }, hasUsage) {
    const isOneFile = files.length === 1;
    const toFix = questions.filter(one => LEVELS.includes(one.level));
    const shown = isOneFile ? toFix : toFix.slice(0, FIRST);
    const of = level => questions.filter(one => one.level === level);
    const unknown = questions.filter(one => one.effort.isHigh && one.depth.level === 'unknown').toSorted((one, two) => two.measured.totalWords - one.measured.totalWords);
    const lines = [
        table([Object.keys(FILE_COLUMNS), ...files.map(one => Object.values(FILE_COLUMNS).map(cellOf => cellOf(one)))]),
        table([['Reading effort', 'depth low', 'depth enough', 'depth unknown'], ...Object.entries(effort).map(([name, counts]) => [name, counts.low, counts.enough, counts.unknown])]),
        [`The questions to fix first, ${shown.length} of ${toFix.length}`, ...withFindings(shown)].join('\n'),
        [`High reading effort and unknown depth, ${Math.min(FIRST, unknown.length)} of ${unknown.length}. Review these, or state their depth`, ...unknown.slice(0, FIRST).map(one => `  ${one.place}  ${one.measured.totalWords} words`)].join('\n'),
        [`Unproven: ${of('unproven').length}. No check found a defect, and the depth is unknown or no review approved the present question`, ...(isOneFile ? byFile(of('unproven')) : [])].join('\n'),
        [`Keep: ${of('keep').length}. No open finding, no word limit passed with no written reason, a known depth that is not low, and an approved review of the present question`, ...byFile(of('keep'))].join('\n'),
    ];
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
    const lessonsOf = lessonsReader();
    const resultOf = resultsReader();

    const all = banks.flatMap(({ file, questions: own }) => {
        const isFirst = own.some(one => first.has(keyOf(one.raw)));
        return own.map(one => {
            const place = `${inRepository(file)} #${one.index}`;
            const key = keyOf(one.raw);
            const review = reviewAt.get(place);
            return judged({
                place, file: inRepository(file), questionKey: key, lessons: lessonsOf(one, key), issues: issuesAt.get(place) ?? [], review, record: recordOf(one, resultOf(review)),
                isFirst, reports: usage.reports[key], displays: usage.displays[key],
            });
        });
    });
    const result = { files: rankedFiles(all), effort: effortByDepth(all), questions: ranked(all) };
    console.log(values.json ? jsonText(result) : textOf(result, values.usage !== undefined));
}

try {
    await main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
