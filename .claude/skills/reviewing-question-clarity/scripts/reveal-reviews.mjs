// Joins the blind reviews of a folder to the key, and counts results. QUIZ-1222.
//
//   node .claude/skills/reviewing-question-clarity/scripts/reveal-reviews.mjs <review folder>
//   node .claude/skills/reviewing-question-clarity/scripts/reveal-reviews.mjs --count <root folder>
//
// The first form is the first step that reads key.json. It refuses to read it
// while a review is missing or does not fit the schema, so each review is on
// disk before the key is revealed. It writes results.json to the folder.
//
// The second form reads each results.json under the root, and prints the counts
// by bank, by topic and by defect category.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { contextFailures, readReviews } from './review-schema.mjs';

/** One result row for each reviewed question: the review, joined to the key. */
export function reveal(blind, key, reviews) {
    return key.questions.map(entry => {
        const review = reviews[entry.position];
        return {
            bank: blind.bank,
            file: blind.file,
            position: entry.position,
            questionKey: entry.questionKey,
            tags: entry.tags,
            selectedAnswer: review.selectedAnswer,
            selectedSlot: entry.slots[review.selectedAnswer],
            agreesWithKey: review.selectedAnswer === entry.correct,
            keyIsDefensible: review.defensibleAnswers.includes(entry.correct),
            defensibleCount: review.defensibleAnswers.length,
            confidence: review.confidence,
            verdict: review.verdict,
            contextFailures: contextFailures(review),
            otherReadings: review.otherReadings,
            inferredObjective: review.inferredObjective,
            answerableWithoutKnowledge: review.answerableWithoutKnowledge,
            categories: [...new Set(review.findings.map(finding => finding.category))].sort(),
        };
    });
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
        const rows = resultFilesUnder(resolve(folder)).flatMap(file => JSON.parse(readFileSync(file, 'utf8')).results);
        console.log(`${rows.length} reviewed question(s) under ${folder}`);
        printCounts(rows);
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
    writeFileSync(join(folder, 'results.json'), JSON.stringify({ bank: blind.bank, file: blind.file, seed: blind.seed, results }, undefined, 2) + '\n');
    for (const row of results) {
        const answer = row.agreesWithKey ? 'the key' : `slot ${row.selectedSlot}, not the key`;
        console.log(`#${row.position}  ${row.verdict.padEnd(8)}  chose ${answer}  ${row.categories.join(', ')}`);
        for (const one of row.contextFailures) console.log(`      fails, ${one.reason}: ${one.text} Resolved by: ${one.resolvedBy}`);
        for (const one of row.otherReadings) console.log(`      other reading, leads to ${one.answer}: ${one.reading} Resolved by: ${one.resolvedBy}`);
        if (row.answerableWithoutKnowledge) console.log('      a person who does not know the subject can pick this answer');
    }
    printCounts(results);
}
