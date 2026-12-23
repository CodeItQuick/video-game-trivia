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
// The second form compares two scores.json. It refuses when the rubric versions differ.
//
// docs/question-quality/rubric.json holds the weights, and rubric.md defines each dimension.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { readRecorded } from './reveal-reviews.mjs';
import { CATEGORIES, contextFailures } from './review-schema.mjs';

const RUBRIC_FILE = fileURLToPath(new URL('../../../../docs/question-quality/rubric.json', import.meta.url));
const EVIDENCE = 'Evidence alignment';
const ONE_ANSWER = 'Exactly one defensible answer';
const DIMENSION_OF_FAILURE = {
    'assumption-missing': 'Sufficient context',
    'comparison-undecided': 'Sufficient context',
    'second-answer': ONE_ANSWER,
    'no-answer': ONE_ANSWER,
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
        ...review.findings.map(one => ({ dimension: dimensionOf(one.category), severity: one.severity, reason: `${one.part}: ${one.explanation}` })),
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

/** The scores of a review folder, or the problems. */
export function scoreFolder(folder, rubric, scopeFolder = join(folder, 'scope')) {
    const { blind, key, reviews, rows, problems } = readRecorded(folder);
    if (problems.length > 0) return { problems };
    const scopeFile = join(scopeFolder, 'scope-results.json');
    const scopes = existsSync(scopeFile) ? readJson(scopeFile).results : [];
    const scores = rows.map(row => scoreOf({
        row,
        review: reviews[row.position],
        correct: key.questions.find(one => one.position === row.position).correct,
        scope: scopes.find(one => one.questionKey === row.questionKey),
    }, rubric));
    return { problems: [], record: { bank: blind.bank, file: blind.file, rubricVersion: rubric.version, promptVersion: reviews[rows[0].position].promptVersion, scores } };
}

/**
 * The change of each question that both records hold, by position. A dimension that one side
 * did not measure is left out of both sums. Two versions give no comparison.
 */
export function compareScores(before, after) {
    for (const field of ['rubricVersion', 'promptVersion']) {
        if (before[field] !== after[field]) return { problems: [`the ${field} differs: ${before[field]} and ${after[field]}. Score both again with one version.`] };
    }
    const pairs = after.scores.flatMap(now => before.scores.filter(one => one.position === now.position).map(then => ({ then, now })));
    if (pairs.length === 0) return { problems: ['the two folders have no position in common'] };
    const changes = pairs.map(({ then, now }) => {
        const both = now.dimensions.map((one, index) => ({ name: one.name, of: one.of, before: then.dimensions[index], after: one }));
        const measured = both.filter(one => !one.before.isUnmeasured && !one.after.isUnmeasured);
        return {
            position: now.position,
            before: sum(measured.map(one => one.before.points)),
            after: sum(measured.map(one => one.after.points)),
            of: sum(measured.map(one => one.of)),
            changed: measured.filter(one => one.before.points !== one.after.points).map(one => `${one.name} ${one.before.points} to ${one.after.points}`),
            notCompared: both.filter(one => !measured.includes(one)).map(one => one.name),
        };
    });
    return { problems: [], changes };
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
    const { problems, changes } = compareScores(readJson(files[0]), readJson(files[1]));
    if (problems.length > 0) return fail(problems);
    for (const one of changes) {
        console.log(`#${one.position}  ${one.before} to ${one.after} of ${one.of}  ${one.changed.join(', ') || 'no dimension changed'}`);
        if (one.notCompared.length > 0) console.log(`      Not compared, because one side has no review of it: ${one.notCompared.join(', ')}`);
    }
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
