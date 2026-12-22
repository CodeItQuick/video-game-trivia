// Friction gate for RawQuestion banks: how much a player must read before the
// options make sense. See the Friction Budget section of SKILL.md.
//
//   node scripts/question-friction.mjs domain/src/software-testing-questions
//   node scripts/question-friction.mjs domain/src/software-testing-questions/senior-tester.ts
//
// Exits 1 when any question is flagged, so it can gate a commit. A warning does
// not change the exit code.
//
// Why this exists separately from short-form-stats.mjs: that script measures the
// OPTIONS, which is their length band, their shape, and whether two of them
// collapse into one answer. This one measures the other half: the words a player
// reads before an option means anything.
//
// Every budget is in word-budgets.json, one set for each of the three formats.
// This script holds no number of its own. QUIZ-1203.
//
// `explanation` is deliberately unmeasured. It is shown AFTER the player answers,
// so it costs no answering time and carries the nuance short options cannot.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
    exceptionFor, formatOf, formatReasons, loadBudgets, setupReasons, sortReasons, totalReasons, totalWords, wordCount,
} from './word-budgets.mjs';

const FIELD = /^\s*(a|b|c|e):\s*(['"])((?:\\.|(?!\2).)*)\2,?\s*$/;
const STEM = /^\s*question:\s*(['"])((?:\\.|(?!\1).)*)\1,?\s*$/;
const SETUP = /^\s*setup:\s*(['"])((?:\\.|(?!\1).)*)\1,?\s*$/;
const FORMAT = /^\s*format:\s*(['"])([\w-]+)\1,?\s*$/;
const OBJECT_START = /^\s*\{\s*$/;
// `'one ' +` at the end of a line, then `'two'`: one string on two lines.
const CONTINUED = /(['"])\s*\+\s*\r?\n\s*\1/g;
const SETUP_KEY = /^\s*setup:/;

function filesUnder(p) {
    if (fs.statSync(p).isFile()) return [p];
    return fs.readdirSync(p).filter(n => n.endsWith('.ts')).map(n => path.join(p, n));
}

function sentencesOf(text) {
    return text.split(/(?<=[.?!]["'”)]?)\s+/).map(s => s.trim()).filter(Boolean);
}

// `setup` is authored above `question`, so it is buffered and handed to the
// question that follows it rather than the one already open. `format` can be
// on either side of `question`, so the `{` line of an object decides which
// question it belongs to.
export function parseQuestions(src) {
    const questions = [];
    let pendingSetup = '';
    let pendingFormat;
    let current = null;
    for (const line of src.replace(CONTINUED, '').split('\n')) {
        if (OBJECT_START.test(line)) {
            current = null;
            pendingFormat = undefined;
            continue;
        }
        const format = line.match(FORMAT);
        if (format) {
            if (current) current.format = format[2];
            else pendingFormat = format[2];
            continue;
        }
        const setup = line.match(SETUP);
        if (setup) {
            pendingSetup = setup[2].replace(/\\'/g, "'");
            continue;
        }
        // A setup that this parser cannot read must not count as 0 words.
        if (SETUP_KEY.test(line)) throw new Error(`cannot read this setup: ${line.trim()}`);
        const stem = line.match(STEM);
        if (stem) {
            current = { question: stem[2].replace(/\\'/g, "'"), setup: pendingSetup, format: pendingFormat, options: {} };
            pendingSetup = '';
            pendingFormat = undefined;
            questions.push(current);
            continue;
        }
        if (!current) continue;
        const field = line.match(FIELD);
        if (field) current.options[field[1]] = field[3].replace(/\\'/g, "'").replace(/\\"/g, '"');
    }
    return questions;
}

/** Each reason that this gate has for one question, as `{ level, text }`. */
export function frictionReasons(question, budgets) {
    const format = formatOf(question, budgets);
    const maxStemWords = budgets.formats[format].questionWords.max;
    const maxSetupSentences = budgets.shortFormOnly.maxSetupSentences;
    const stemWords = wordCount(question.question);
    const setupSentences = question.setup ? sentencesOf(question.setup).length : 0;

    const reasons = [...formatReasons(question, budgets)];
    // A long stem with no setup at all is the signature of a prose question that
    // was never converted: the scenario is still inside the question sentence.
    if (!question.setup && stemWords > maxStemWords) {
        reasons.push({ level: 'flag', text: `no setup, stem carries the scenario (${stemWords}w)` });
    }
    reasons.push(...setupReasons(question, budgets));
    if (format === 'short' && setupSentences > maxSetupSentences) {
        reasons.push({ level: 'flag', text: `setup is ${setupSentences} sentences (max ${maxSetupSentences})` });
    }
    if (stemWords > maxStemWords) reasons.push({ level: 'flag', text: `stem is ${stemWords}w (max ${maxStemWords})` });
    reasons.push(...totalReasons(question, budgets));
    return reasons;
}

function main(argv) {
    const target = argv[2];
    if (!target) {
        console.error('usage: node question-friction.mjs <file.ts|dir>');
        return 2;
    }
    const budgets = loadBudgets();
    let flagged = 0;
    let warned = 0;
    let excepted = 0;
    let total = 0;

    for (const file of filesUnder(target)) {
        const questions = parseQuestions(fs.readFileSync(file, 'utf8'));
        if (!questions.length) continue;

        console.log(`\n${path.basename(file)}`);
        console.log('  #   format    setup  stem  total');

        const notes = [];
        questions.forEach((q, i) => {
            total++;
            const exception = exceptionFor(file, q, budgets);
            const sorted = sortReasons(frictionReasons(q, budgets), exception);
            if (sorted.flags.length) flagged++;
            else if (sorted.warnings.length) warned++;
            if (sorted.excepted.length) excepted++;

            const mark = sorted.flags.length ? '!' : sorted.warnings.length ? '~' : ' ';
            console.log(
                `${mark} ${String(i + 1).padStart(2)}   ${formatOf(q, budgets).padEnd(8)}` +
                `${String(wordCount(q.setup ?? '')).padStart(7)}${String(wordCount(q.question)).padStart(6)}` +
                `${String(totalWords(q)).padStart(7)}`
            );

            const lines = [
                ...sorted.flags.map(reason => reason.text),
                ...sorted.warnings.map(reason => `warning: ${reason.text}`),
                ...sorted.excepted.map(reason => `excepted (${exception}): ${reason.text}`),
            ];
            if (lines.length) notes.push({ index: i + 1, lines });
        });

        for (const { index, lines } of notes) {
            console.log(`\n  #${index}`);
            for (const line of lines) console.log(`    ${line}`);
        }
    }

    console.log(`\n${flagged}/${total} questions flagged, ${warned} with a warning only, ${excepted} with a recorded exception`);
    return flagged ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
