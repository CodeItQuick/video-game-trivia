#!/usr/bin/env node
// Measures the blind review on questions with a known verdict. QUIZ-1201.
//
//   node measure-reviews.mjs --prepare <run folder>      write grading.json for a grader agent
//   node measure-reviews.mjs <version folder> [<version folder>]
//
// A version folder holds the runs of one version of the brief, as <part>/<run>/. The part is the
// name of a file of docs/question-quality/fixtures, such as `held-out-questions`. Each run is a normal review
// folder with a results.json. The report never prints the text of a question, because nobody
// tunes the brief on the held-out part. With two version folders, it shows if the second one finds more
// known defects, or only prints more warnings.
//
// A known defect that a reader sees only with the evidence (`visibleBlind: false`) is not
// expected here, because this reviewer has no evidence.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readBanks } from '../../../../domain/scripts/read-bank.mjs';

const FIXTURES = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..', 'docs', 'question-quality', 'fixtures');
const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
const numbered = list => list.map((one, index) => ({ id: index + 1, ...one }));
const isSerious = finding => finding.severity !== 'minor';

/** What a grader compares: the known defects and the findings of each question. */
export function gradingOf(questions, reviews) {
    return Object.entries(reviews).map(([position, review]) => ({
        position: Number(position),
        expected: numbered(questions[position - 1].defects.filter(one => one.visibleBlind).map(({ category, text }) => ({ category, text }))),
        findings: numbered(review.findings.map(({ part, category, severity, explanation }) => ({ part, category, severity, explanation }))),
    }));
}

/** The problems of the grades. Each finding needs one match, with a defect that exists. */
export function gradeProblems(grading, grades) {
    const problems = grading.flatMap(({ position, expected, findings }) => {
        const matches = grades.find(one => one.position === position)?.matches;
        if (!matches) return [`question ${position} has no grade`];
        const ids = matches.map(one => one.finding).sort((a, b) => a - b);
        return [
            ...(ids.join() === findings.map(one => one.id).join() ? [] : [`question ${position}: the matches do not hold each finding one time`]),
            ...matches.filter(one => one.defect !== 0 && !expected.some(defect => defect.id === one.defect)).map(one => `question ${position}: no defect ${one.defect}`),
        ];
    });
    return grading.length === grades.length ? problems : [...problems, `${grades.length} grades for ${grading.length} questions`];
}

/** The counts of one run. A defect that only a minor finding states is not found. */
export function runCounts(grading, grades, results, questions) {
    const rows = grading.map(entry => ({ ...entry, matches: grades.find(one => one.position === entry.position).matches }));
    const findings = rows.flatMap(row => row.findings.map(one => ({ ...one, defect: row.matches.find(match => match.finding === one.id).defect })));
    const serious = findings.filter(isSerious);
    const defects = rows.flatMap(row => row.expected.map(defect => {
        const own = row.findings.filter(one => row.matches.some(match => match.finding === one.id && match.defect === defect.id));
        return { ...defect, isFound: own.some(isSerious), isMinorOnly: own.length > 0 && !own.some(isSerious) };
    }));
    const categories = [...new Set([...serious, ...defects].map(one => one.category))].sort();
    return {
        questions: rows.length,
        expected: defects.length,
        found: defects.filter(one => one.isFound).length,
        foundAsMinor: defects.filter(one => one.isMinorOnly).length,
        warnings: serious.filter(one => one.defect === 0).length,
        byCategory: Object.fromEntries(categories.map(category => [category, {
            expected: defects.filter(one => one.category === category).length,
            found: defects.filter(one => one.category === category && one.isFound).length,
            findings: serious.filter(one => one.category === category).length,
            right: serious.filter(one => one.category === category && one.defect !== 0).length,
        }])),
        good: results.filter(one => questions[one.position - 1].verdict === 'good').length,
        goodRejected: results.filter(one => questions[one.position - 1].verdict === 'good' && ['reword', 'replace'].includes(one.verdict)).map(one => questions[one.position - 1].source),
        defectiveKept: results.filter(one => questions[one.position - 1].verdict !== 'good' && one.verdict === 'keep').length,
        verdicts: Object.fromEntries(results.map(one => [one.position, one.verdict])),
    };
}

const questionsOf = file => readBanks(join(FIXTURES, file)).banks[0].questions.map(one => one.raw);

function readRun(folder) {
    const recorded = readJson(join(folder, 'results.json'));
    const questions = questionsOf(recorded.file);
    const grading = readJson(join(folder, 'grading.json'));
    const grades = readJson(join(folder, 'grades.json'));
    const problems = gradeProblems(grading, grades);
    if (problems.length > 0) throw new Error(`${folder}: ${problems.join(', ')}`);
    return { promptVersion: recorded.promptVersion, ...runCounts(grading, grades, recorded.results, questions) };
}

const foldersIn = folder => readdirSync(folder, { withFileTypes: true }).filter(one => one.isDirectory()).map(one => one.name).sort();

/** `7 (6 to 8)`: the mean of the runs, and the lowest and the highest run. */
export function spread(values, format = value => String(Math.round(10 * value) / 10)) {
    const known = values.filter(value => value !== undefined);
    if (known.length === 0) return '-';
    const mean = known.reduce((sum, one) => sum + one, 0) / known.length;
    return `${format(mean)} (${format(Math.min(...known))} to ${format(Math.max(...known))})`;
}

const percent = value => `${Math.round(100 * value)}%`;
const share = (part, whole) => whole ? part / whole : undefined;

export function partText(part, runs) {
    const categories = [...new Set(runs.flatMap(run => Object.keys(run.byCategory)))].sort();
    const of = (run, category) => run.byCategory[category] ?? { expected: 0, found: 0, findings: 0, right: 0 };
    const positions = Object.keys(runs[0].verdicts);
    const changed = positions.filter(position => new Set(runs.map(run => run.verdicts[position])).size > 1).length;
    const rejected = [...new Set(runs.flatMap(run => run.goodRejected))].sort();
    return [
        `${part}: ${runs[0].questions} question(s), ${runs.length} run(s), ${[...new Set(runs.map(run => run.promptVersion))].join(', ')}`,
        `  known defects found: ${spread(runs.map(run => run.found))} of ${runs[0].expected}, and ${spread(runs.map(run => run.foundAsMinor))} more as minor`,
        `  serious warnings that state no known defect: ${spread(runs.map(run => run.warnings))}`,
        `  defective questions with the verdict keep: ${spread(runs.map(run => run.defectiveKept))} of ${runs[0].questions - runs[0].good}`,
        `  questions whose verdict changed between the runs: ${changed} of ${positions.length}`,
        ...categories.map(category => `  ${category.padEnd(24)} precision ${spread(runs.map(run => share(of(run, category).right, of(run, category).findings)), percent).padEnd(20)} recall ${spread(runs.map(run => share(of(run, category).found, of(run, category).expected)), percent).padEnd(20)} ${of(runs[0], category).expected} known`),
        `  good questions with reword or replace: ${rejected.length} of ${runs[0].good}`,
        ...rejected.map(source => `    ${source}, in ${runs.filter(run => run.goodRejected.includes(source)).length} of ${runs.length} run(s)`),
    ].join('\n');
}

const readVersion = folder => new Map(foldersIn(folder).map(part => [part, foldersIn(join(folder, part)).map(run => readRun(join(folder, part, run)))]));
const mean = values => values.reduce((sum, one) => sum + one, 0) / values.length;

export function comparisonText(before, after) {
    const shared = [...before.keys()].filter(part => after.has(part));
    return shared.map(part => {
        const [one, two] = [before.get(part), after.get(part)];
        const difference = field => { const change = Math.round(10 * (mean(two.map(run => run[field])) - mean(one.map(run => run[field])))) / 10; return `${change < 0 ? '' : '+'}${change}`; };
        return `${part}: ${difference('found')} known defects found, ${difference('warnings')} warnings that state no known defect`;
    }).join('\n');
}

function main(args) {
    if (args[0] === '--prepare' && args[1]) {
        const folder = args[1];
        const questions = questionsOf(readJson(join(folder, 'results.json')).file);
        const reviews = Object.fromEntries(readJson(join(folder, 'blind.json')).questions.map(({ position }) => [position, readJson(join(folder, 'reviews', `${position}.json`))]));
        writeFileSync(join(folder, 'grading.json'), JSON.stringify(gradingOf(questions, reviews), null, 2) + '\n');
        console.log(`${join(folder, 'grading.json')} written`);
        return 0;
    }
    const folders = args.filter(arg => !arg.startsWith('--'));
    if (folders.length === 0 || folders.length > 2 || !folders.every(existsSync)) throw new Error('usage: measure-reviews.mjs --prepare <run folder> | <version folder> [<version folder>]');
    const versions = folders.map(readVersion);
    versions.forEach((version, index) => console.log(`${basename(folders[index])}\n\n${[...version].map(([part, runs]) => partText(part, runs)).join('\n\n')}\n`));
    if (versions.length === 2) console.log(`From ${basename(folders[0])} to ${basename(folders[1])}\n${comparisonText(...versions)}`);
    return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    try {
        process.exit(main(process.argv.slice(2)));
    } catch (error) {
        console.error(error.message);
        process.exit(2);
    }
}
