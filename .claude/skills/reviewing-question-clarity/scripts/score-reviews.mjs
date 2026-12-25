// Scores each reviewed question from 0 to 100 on the rubric. QUIZ-1232.
//
//   node .claude/skills/reviewing-question-clarity/scripts/score-reviews.mjs <review folder> [...] [--scope <folder>]
//   node .claude/skills/reviewing-question-clarity/scripts/score-reviews.mjs --compare <folder before> <folder after>
//
// The first form reads the recorded blind reviews and the evidence scope results, and it
// writes scores.json to each folder. The scope results come from `<folder>/scope`, or from
// `--scope`. No agent gives a number: the worst finding of a dimension decides its points, so
// the same reviews always give the same score.
//
// The second form compares two scores.json. It refuses when the rubric versions differ, and it
// leaves out the evidence when the versions of the evidence scope brief differ.
//
// docs/question-quality/rubric.json holds the weights, and rubric.md defines each dimension.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { secondResults } from './compare-reviews.mjs';
import { readRecorded } from './reveal-reviews.mjs';
import { CATEGORIES, contextFailures } from './review-schema.mjs';

const RUBRIC_FILE = fileURLToPath(new URL('../../../../docs/question-quality/rubric.json', import.meta.url));
const EVIDENCE = 'Evidence alignment';
const ONE_ANSWER = 'Exactly one defensible answer';
const DIMENSION_OF_FAILURE = {
    'assumption-missing': 'Sufficient context',
    'study-result-hidden': 'Sufficient context',
    'comparison-undecided': 'Sufficient context',
    'second-answer': ONE_ANSWER,
    'no-answer': ONE_ANSWER,
    'answer-given-away': 'Resistance to guesses',
};

const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
const sum = numbers => numbers.reduce((total, one) => total + one, 0);

/** The reasons that a rubric cannot give a score from 0 to 100. */
export function rubricProblems({ dimensions, kept }) {
    const total = sum(dimensions.map(one => one.points));
    const used = dimensions.flatMap(one => one.categories);
    const names = dimensions.map(one => one.name);
    return [
        ...(total === 100 ? [] : [`the points sum to ${total}, not to 100`]),
        ...CATEGORIES.filter(one => used.filter(other => other === one).length !== 1).map(one => `the category '${one}' is not in exactly one dimension`),
        ...[EVIDENCE, ...Object.values(DIMENSION_OF_FAILURE)].filter((one, index, all) => all.indexOf(one) === index && !names.includes(one)).map(one => `the dimension '${one}' is missing`),
        ...['minor', 'major', 'blocker'].filter(one => !(kept[one] >= 0 && kept[one] < 1)).map(one => `the part that a ${one} finding keeps is not from 0 to 1`),
    ];
}

/** The defects of the evidence scope review. `unmeasured` says that no such review exists. */
function evidenceDefects(scope) {
    if (!scope) return [{ severity: 'blocker', reason: 'No evidence scope review of these words exists, so nothing shows that the key agrees with its evidence.', unmeasured: true }];
    const flags = scope.flags.map(one => ({ severity: 'major', reason: `${one.aspect} of the question against its evidence, '${one.standing}': ${one.explanation}` }));
    const overstated = (scope.overstated ?? []).map(one => ({ severity: 'major', reason: `The question overstates the evidence (${one.kind}): ${one.explanation}` }));
    const notes = (scope.notes ?? []).map(one => ({ severity: 'minor', reason: `The question overstates the evidence a little (${one.kind}): ${one.explanation}` }));
    return [...flags, ...overstated, ...notes];
}

/** The defects of one reviewed question, each with its dimension, its severity and a written reason. */
function defectsOf({ row, review, correct, scope }, dimensions) {
    const dimensionOf = category => dimensions.find(one => one.categories.includes(category)).name;
    return [
        ...review.findings.map(one => ({ dimension: dimensionOf(one.category), severity: one.severity, reason: `${one.part}: ${one.explanation} Fix: ${one.recommendation}` })),
        ...contextFailures(review).map(one => ({ dimension: DIMENSION_OF_FAILURE[one.reason], severity: 'major', reason: `${one.reason}: ${one.text}` })),
        ...(row.agreesWithKey ? [] : [{ dimension: ONE_ANSWER, severity: 'blocker', reason: `The blind reviewer chose ${row.selectedAnswer}, and the key is ${correct}.` }]),
        ...evidenceDefects(scope).map(one => ({ dimension: EVIDENCE, ...one })),
    ];
}

/** The score of one reviewed question. Several defects of one dimension take points one time. */
export function scoreOf(question, { version, dimensions, kept }) {
    const defects = defectsOf(question, dimensions);
    const scored = dimensions.map(({ name, points }) => {
        const mine = defects.filter(one => one.dimension === name);
        const part = Math.min(1, ...mine.map(one => kept[one.severity]));
        const isUnmeasured = mine.some(one => one.unmeasured);
        return { name, points: Math.round(points * part * 10) / 10, of: points, ...(isUnmeasured && { isUnmeasured }), reasons: mine.map(one => one.unmeasured ? one.reason : `${one.severity}: ${one.reason}`) };
    });
    const { position, questionKey, verdict } = question.row;
    return { position, questionKey, rubricVersion: version, score: Math.round(sum(scored.map(one => one.points)) * 10) / 10, verdict, dimensions: scored };
}

/**
 * The rows of second-results.json, or the problems. A review or an investigation that changed
 * after the comparison is a problem, because an old `cleared` can hide a critical defect.
 */
function secondOf(folder) {
    const file = join(folder, 'second-results.json');
    if (!existsSync(file)) return { problems: [], results: [] };
    const now = secondResults(folder);
    if (now.problems.length > 0) return now;
    if (!isDeepStrictEqual(readJson(file).results, now.results)) return { problems: [`${file}: does not agree with the reviews. Run compare-reviews.mjs again.`] };
    return now;
}

/**
 * The row and the review that count after an investigation cleared a conflict. The rejected
 * claims take no points: a disagreement with the key, and a factual defect.
 */
export function clearedReview(first, second) {
    const fails = ({ row }) => row.contextFailures.length > 0;
    const isSecond = fails(first) || (!first.row.agreesWithKey && !fails(second));
    const { row, review } = isSecond ? second : first;
    return { row: { ...row, agreesWithKey: true }, review: { ...review, findings: review.findings.filter(one => one.category !== 'factual-correctness') } };
}

/**
 * The scores of a review folder, or the problems. A folder with no evidence scope review gets a
 * score, but a `scopeFolder` that the caller names must hold a result for one of the questions.
 * `seconds` holds the comparisons with the second blind reviews.
 */
export function scoreFolder(folder, rubric, scopeFolder) {
    const { blind, key, reviews, rows, problems } = readRecorded(folder);
    if (problems.length > 0) return { problems };
    const seconds = secondOf(folder);
    if (seconds.problems.length > 0) return { problems: seconds.problems };
    const scopeFile = join(scopeFolder ?? join(folder, 'scope'), 'scope-results.json');
    const scope = existsSync(scopeFile) ? readJson(scopeFile) : { results: [] };
    if (scopeFolder && !scope.results.some(one => rows.some(row => row.questionKey === one.questionKey))) {
        return { problems: [`${scopeFile}: holds no result for a question of ${folder}. Give the folder of its evidence scope review.`] };
    }
    const scores = rows.map(row => {
        const same = one => one.questionKey === row.questionKey;
        const first = { row, review: reviews[row.position] };
        const isCleared = seconds.results.find(same)?.status === 'cleared';
        const counted = isCleared ? clearedReview(first, { row: seconds.secondRows.find(same), review: seconds.secondReviews[row.position] }) : first;
        return scoreOf({ ...counted, correct: key.questions.find(same).correct, scope: scope.results.find(same) }, rubric);
    });
    const versions = { rubricVersion: rubric.version, promptVersion: reviews[rows[0].position].promptVersion, scopePromptVersion: scope.promptVersion };
    return { problems: [], record: { bank: blind.bank, file: blind.file, ...versions, scores }, seconds: seconds.results };
}

/**
 * The change of each question that both records hold, by position. A dimension that one side
 * did not measure is left out of both sums, and so is the evidence when the two sides have two
 * versions of the evidence scope brief. Two versions of the rubric or of the blind brief give no
 * comparison. `unpaired` names the questions that only one side holds.
 */
export function compareScores(before, after) {
    for (const field of ['rubricVersion', 'promptVersion']) {
        if (before[field] !== after[field]) return { problems: [`the ${field} differs: ${before[field]} and ${after[field]}. Score both again with one version.`] };
    }
    const pairs = after.scores.flatMap(now => before.scores.filter(one => one.position === now.position).map(then => ({ then, now })));
    if (pairs.length === 0) return { problems: ['the two folders have no position in common'] };
    const isOtherScope = before.scopePromptVersion !== after.scopePromptVersion;
    const changes = pairs.map(({ then, now }) => {
        const both = now.dimensions.map((one, index) => ({ name: one.name, of: one.of, before: then.dimensions[index], after: one }));
        const measured = both.filter(one => !one.before.isUnmeasured && !one.after.isUnmeasured && !(isOtherScope && one.name === EVIDENCE));
        return {
            position: now.position,
            before: sum(measured.map(one => one.before.points)),
            after: sum(measured.map(one => one.after.points)),
            of: sum(measured.map(one => one.of)),
            changed: measured.filter(one => one.before.points !== one.after.points).map(one => `${one.name} ${one.before.points} to ${one.after.points}`),
            notCompared: both.filter(one => !measured.includes(one)).map(one => `${one.name}, because ${one.before.isUnmeasured || one.after.isUnmeasured ? 'one side has no review of it' : `the two sides have ${before.scopePromptVersion} and ${after.scopePromptVersion}`}`),
        };
    });
    const only = (side, scores, others) => scores.filter(one => !others.some(other => other.position === one.position)).map(one => ({ position: one.position, side }));
    return { problems: [], changes, unpaired: [...only('before', before.scores, after.scores), ...only('after', after.scores, before.scores)] };
}

function printScores(folder, { rubricVersion, scores }) {
    console.log(`${folder} (${rubricVersion})`);
    for (const { position, score, verdict, dimensions } of scores) {
        console.log(`  #${position}  ${score} of 100  ${verdict}`);
        for (const { name, points, of, reasons } of dimensions.filter(one => one.points < one.of)) {
            console.log(`      ${name}: ${points} of ${of}`);
            for (const reason of reasons) console.log(`        - ${reason}`);
        }
    }
}

function fail(problems) {
    for (const problem of problems) console.error(problem);
    process.exitCode = 1;
}

function compareFolders(folders) {
    if (folders.length !== 2) return fail(['--compare needs two folders: the one before and the one after']);
    const files = folders.map(folder => join(folder, 'scores.json'));
    const absent = files.filter(file => !existsSync(file));
    if (absent.length > 0) return fail(absent.map(file => `${file}: does not exist. Score the folder first.`));
    const { problems, changes, unpaired } = compareScores(readJson(files[0]), readJson(files[1]));
    if (problems.length > 0) return fail(problems);
    for (const one of changes) {
        console.log(`#${one.position}  ${one.before} to ${one.after} of ${one.of}  ${one.changed.join(', ') || 'no dimension changed'}`);
        if (one.notCompared.length > 0) console.log(`      Not compared: ${one.notCompared.join(', ')}`);
    }
    for (const { position, side } of unpaired) console.log(`#${position}  not compared, because only the folder ${side} holds it`);
}

function scoreFolders(folders, scope) {
    if (folders.length === 0 || (scope && folders.length > 1)) return fail(['usage: node score-reviews.mjs <review folder> [...] [--scope <folder>], with one review folder for --scope']);
    const rubric = readJson(RUBRIC_FILE);
    const wrong = rubricProblems(rubric);
    if (wrong.length > 0) return fail(wrong.map(problem => `${RUBRIC_FILE}: ${problem}`));
    for (const folder of folders) {
        const { problems, record } = scoreFolder(resolve(folder), rubric, scope && resolve(scope));
        if (problems.length > 0) {
            fail(problems);
            continue;
        }
        writeFileSync(join(folder, 'scores.json'), `${JSON.stringify(record, null, 2)}\n`);
        printScores(folder, record);
    }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const { values, positionals } = parseArgs({ allowPositionals: true, options: { compare: { type: 'boolean' }, scope: { type: 'string' } } });
    if (values.compare) compareFolders(positionals);
    else scoreFolders(positionals, values.scope);
}
