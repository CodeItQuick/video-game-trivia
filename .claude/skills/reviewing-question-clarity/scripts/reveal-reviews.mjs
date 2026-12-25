// Joins the blind reviews of a folder to the key, and counts results. QUIZ-1222.
//
//   node .claude/skills/reviewing-question-clarity/scripts/reveal-reviews.mjs <review folder>
//   node .claude/skills/reviewing-question-clarity/scripts/reveal-reviews.mjs --count <root folder>
//
// The first form is the first step that reads key.json. It refuses to read it
// while a review is missing or does not fit the schema, so each review is on
// disk before the key is revealed. It writes results.json to the folder, with the
// date and time of the run.
//
// The second form reads each results.json under the root, and prints the counts
// by bank, by topic and by defect category, apart for each version of the brief.
// The newest result of a question counts. A file with no date is older than one with a date.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { proseWords } from '../../sharpening-quiz-questions/scripts/word-budgets.mjs';
import { DIFFICULTY_OF_TIER, tierOf } from '../../../../server/src/domain/dist/question-intent.js';
import { contextFailures, defensibleAnswers, PROMPT_VERSION, readReviews } from './review-schema.mjs';

const categoriesOf = findings => [...new Set(findings.map(finding => finding.category))].sort();
// A serious finding in one of these says that the question is ambiguous.
const AMBIGUITY = ['one-defensible-answer', 'sufficient-information'];

/** The numbers that this script counts. No agent gives them. QUIZ-1342. */
function measuredOf({ setup, question, answers }, { removableSentences }) {
    const count = texts => texts.reduce((sum, one) => sum + proseWords(one), 0);
    const [setupWords, questionWords, answerWords] = [[setup ?? ''], [question], answers.map(one => one.text)].map(texts => count(texts));
    return { setupWords, questionWords, answerWords, totalWords: setupWords + questionWords + answerWords, removableWords: count(removableSentences.map(one => one.quote)) };
}

/**
 * The differences between the review and what the author wrote: the tier and the need for software knowledge. QUIZ-1342.
 * The blind reviewer sees neither, so only this script compares them. They are advice, and no difference changes a score.
 */
export function intentFindings(review, file, intent) {
    const tier = tierOf(file);
    const level = DIFFICULTY_OF_TIER[tier];
    const { needsSoftwareKnowledge } = intent ?? {};
    return [
        ...(level && level !== review.difficulty ? [{
            about: 'difficulty',
            explanation: `The reviewer judged ${review.difficulty}, and the tier ${tier} asks for ${level}.`,
            recommendation: `Change the technical reasoning to ${level}, as docs/question-quality/difficulty.md says, and do not make the text longer for it. If the objective needs the other level, write the question for that tier.`,
        }] : []),
        ...(needsSoftwareKnowledge !== undefined && needsSoftwareKnowledge === review.outsiderFindsAnswer ? [{
            about: 'knowledge',
            explanation: `The intent has needsSoftwareKnowledge ${needsSoftwareKnowledge}, and the reviewer says that a reader with no software knowledge ${review.outsiderFindsAnswer ? 'finds' : 'does not find'} the answer.`,
            recommendation: needsSoftwareKnowledge ? 'Make the answer depend on the requiredKnowledge of the intent, or correct the intent.' : 'State the knowledge in the setup, or correct the intent.',
        }] : []),
    ];
}

/**
 * One result row for each reviewed question: the review, joined to the key. `judged` holds judgments of the
 * reviewer, and `measured` holds numbers that this script counted.
 */
export function reveal(blind, key, reviews) {
    return key.questions.map(entry => {
        const review = reviews[entry.position];
        const { difficulty, readingEffort, developerFindsAnswer, outsiderFindsAnswer, removableSentences, unclearPhrases } = review;
        return {
            bank: blind.bank,
            file: blind.file,
            position: entry.position,
            questionKey: entry.questionKey,
            tags: entry.tags,
            selectedAnswer: review.selectedAnswer,
            selectedSlot: entry.slots[review.selectedAnswer],
            agreesWithKey: review.selectedAnswer === entry.correct,
            keyIsDefensible: defensibleAnswers(review).includes(entry.correct),
            defensibleCount: defensibleAnswers(review).length,
            strongestCompetitor: review.strongestCompetitor,
            confidence: review.confidence,
            verdict: review.verdict,
            contextFailures: contextFailures(review),
            missingFacts: review.assumptions.filter(one => ['missing', 'study-result'].includes(one.kind)).map(({ text, resolvedBy }) => ({ text, resolvedBy })),
            otherReadings: review.otherReadings,
            inferredObjective: review.inferredObjective,
            inferredConcept: review.inferredConcept,
            solutionMethod: review.solutionMethod,
            decisiveClues: review.decisiveClues,
            assumedKnowledge: review.assumedKnowledge,
            judged: { difficulty, readingEffort, developerFindsAnswer, outsiderFindsAnswer, removableSentences, unclearPhrases },
            measured: measuredOf(blind.questions.find(one => one.position === entry.position), review),
            intentFindings: intentFindings(review, `${blind.bank}/${blind.file}`, entry.intent),
            categories: categoriesOf(review.findings),
            seriousCategories: categoriesOf(review.findings.filter(finding => finding.severity !== 'minor')),
        };
    });
}

/**
 * The content of results.json. `now` gives the date of the run. QUIZ-1273. A second reveal of the
 * same reviews keeps the date of `earlier`, because `--count` takes the newest result.
 */
export function resultsRecord(blind, results, now = () => new Date(), earlier = undefined) {
    const date = isDeepStrictEqual(earlier?.results, results) ? earlier.date : now().toISOString();
    return { bank: blind.bank, file: blind.file, seed: blind.seed, promptVersion: PROMPT_VERSION, date, results };
}

/** The reasons that a question needs a second blind review. QUIZ-1224. Empty when it needs none. */
export function secondReviewReasons(row) {
    return [
        ...(row.agreesWithKey ? [] : ['the answer is not the key']),
        ...(row.contextFailures.length > 0 ? ['the question fails'] : []),
        ...(row.verdict === 'escalate' ? ['the verdict is escalate'] : []),
        ...(row.categories.includes('factual-correctness') ? ['a finding states a factual defect'] : []),
        ...(row.contextFailures.length === 0 && row.seriousCategories.some(one => AMBIGUITY.includes(one)) ? ['a finding states an ambiguity'] : []),
    ];
}

/**
 * The files of a folder whose first reviews are recorded, or the problems. A review
 * that changed after results.json recorded it is a problem.
 */
export function readRecorded(folder) {
    const resultsFile = join(folder, 'results.json');
    if (!existsSync(resultsFile)) {
        return { problems: [`${resultsFile}: does not exist. Run reveal-reviews.mjs first, so that each blind review is recorded.`] };
    }
    const { blind, reviews, problems } = readReviews(folder);
    if (problems.length > 0) return { problems };
    const key = JSON.parse(readFileSync(join(folder, 'key.json'), 'utf8'));
    const rows = reveal(blind, key, reviews);
    if (!isDeepStrictEqual(JSON.parse(readFileSync(resultsFile, 'utf8')).results, rows)) {
        return { problems: [`${resultsFile}: does not agree with the reviews. Run reveal-reviews.mjs again.`] };
    }
    return { blind, key, reviews, rows, problems: [] };
}

function tally(rows, namesOf) {
    const groups = {};
    for (const row of rows) {
        for (const name of namesOf(row)) {
            groups[name] ??= { reviewed: 0, disagree: 0, notKeep: 0 };
            groups[name].reviewed += 1;
            if (!row.agreesWithKey) groups[name].disagree += 1;
            if (row.verdict !== 'keep') groups[name].notKeep += 1;
        }
    }
    return groups;
}

/** The counts of result rows, by bank, by topic and by defect category. */
export function counts(rows) {
    return {
        byBank: tally(rows, row => [row.bank]),
        byTopic: tally(rows, row => row.tags),
        byCategory: tally(rows, row => row.categories),
    };
}

/**
 * The rows of result files, by the version of the brief. A question counts one time in
 * each version, with its newest result. Files with no date come first, in the order given.
 */
export function rowsByVersion(files) {
    const versions = {};
    const oldestFirst = files.toSorted((one, other) => (one.date ?? '').localeCompare(other.date ?? ''));
    for (const { promptVersion, results } of oldestFirst) {
        versions[promptVersion] ??= new Map();
        for (const row of results) versions[promptVersion].set(`${row.bank}/${row.file} ${row.questionKey}`, row);
    }
    return Object.fromEntries(Object.entries(versions).map(([version, rows]) => [version, [...rows.values()]]));
}

function printCounts(rows) {
    for (const [title, groups] of Object.entries(counts(rows))) {
        console.log(`\n${title}`);
        for (const name of Object.keys(groups).sort()) {
            const { reviewed, disagree, notKeep } = groups[name];
            console.log(`  ${name}: ${reviewed} reviewed, ${disagree} with an answer that is not the key, ${notKeep} with a verdict that is not keep`);
        }
    }
}

function resultFilesUnder(root) {
    return readdirSync(root, { recursive: true })
        .map(name => join(root, String(name)))
        .filter(file => basename(file) === 'results.json');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const [first, second] = process.argv.slice(2);
    const folder = first === '--count' ? second : first;
    if (!folder || !existsSync(folder)) {
        console.error('usage: node reveal-reviews.mjs <review folder>, or node reveal-reviews.mjs --count <root folder>');
        process.exit(1);
    }
    if (first === '--count') {
        const files = resultFilesUnder(resolve(folder)).map(file => JSON.parse(readFileSync(file, 'utf8')));
        for (const [version, rows] of Object.entries(rowsByVersion(files))) {
            console.log(`\n${version}: ${rows.length} reviewed question(s) under ${folder}`);
            printCounts(rows);
        }
        process.exit(0);
    }
    const { blind, reviews, problems } = readReviews(resolve(folder));
    if (problems.length > 0) {
        for (const problem of problems) console.error(problem);
        console.error(`The key stays closed: ${problems.length} problem(s) in the reviews.`);
        process.exit(1);
    }
    const key = JSON.parse(readFileSync(join(folder, 'key.json'), 'utf8'));
    const results = reveal(blind, key, reviews);
    const resultsFile = join(folder, 'results.json');
    const earlier = existsSync(resultsFile) ? JSON.parse(readFileSync(resultsFile, 'utf8')) : undefined;
    writeFileSync(resultsFile, JSON.stringify(resultsRecord(blind, results, undefined, earlier), undefined, 2) + '\n');
    for (const row of results) {
        const answer = row.agreesWithKey ? 'the key' : `slot ${row.selectedSlot}, not the key`;
        console.log(`#${row.position}  ${row.verdict.padEnd(8)}  chose ${answer}  ${row.categories.join(', ')}`);
        for (const one of row.contextFailures) console.log(`      fails, ${one.reason}: ${one.text} Resolved by: ${one.resolvedBy}`);
        for (const one of row.otherReadings) console.log(`      other reading, ${one.removedByText ? 'removed by the text' : 'still open'}, leads to ${one.answer}: ${one.reading} Resolved by: ${one.resolvedBy}`);
        console.log(`      solved by ${row.solutionMethod}, concept: ${row.inferredConcept} Clues: ${row.decisiveClues.join(' | ') || 'none'} Needs: ${row.assumedKnowledge.join(' | ') || 'no knowledge'}`);
        const { judged, measured } = row;
        const finds = isFound => isFound ? 'finds the answer' : 'does not find the answer';
        console.log(`      judged by the reviewer: ${judged.difficulty}, reading effort ${judged.readingEffort}, a developer ${finds(judged.developerFindsAnswer)}, a reader with no software knowledge ${finds(judged.outsiderFindsAnswer)}`);
        for (const one of judged.removableSentences) console.log(`        removable: "${one.quote}" ${one.reason}`);
        for (const one of judged.unclearPhrases) console.log(`        unclear: "${one.quote}" A developer says: "${one.developerSays}"`);
        console.log(`      measured by the script: ${measured.setupWords} words of setup, ${measured.totalWords} in total, ${measured.removableWords} in the removable text`);
        for (const one of reviews[row.position].findings) console.log(`      finding, ${one.severity} ${one.category}, ${one.part}: ${one.explanation} Fix: ${one.recommendation}`);
        for (const one of row.intentFindings) console.log(`      finding against the intent, ${one.about}: ${one.explanation} Fix: ${one.recommendation}`);
    }
    printCounts(results);
    const unsettled = results.filter(row => secondReviewReasons(row).length > 0);
    console.log(`\n${unsettled.length} question(s) need a second review`);
    for (const row of unsettled) console.log(`  #${row.position}: ${secondReviewReasons(row).join(', ')}`);
}
