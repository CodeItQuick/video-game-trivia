// Friction gate for RawQuestion banks: how much a player must read before the
// options make sense. See the Friction Budget section of SKILL.md.
//
//   node scripts/question-friction.mjs domain/src/software-testing-questions
//   node scripts/question-friction.mjs domain/src/software-testing-questions/senior-tester.ts
//
// A second argument names another budget file, in place of word-budgets.json.
//
// Exits 1 when any question is flagged, so it can gate a commit. A warning does
// not change the exit code.
//
// Why this exists separately from short-form-stats.mjs: that script measures the
// OPTIONS, which is their length band, their shape, and whether two of them
// collapse into one answer. This one measures the other half: the words a player
// reads before an option means anything.
//
// Every budget is in word-budgets.json. A length is a warning, and never a flag. QUIZ-1338.
// This script holds no number of its own. QUIZ-1203.
//
// `explanation` is deliberately unmeasured. It is shown AFTER the player answers,
// so it costs no answering time and carries the nuance short options cannot.

import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
    exceptionFor, formatOf, formatReasons, proseWords, readGateInput, setupReasons, sortReasons, STEP, STRUCTURED, structuredWords, totalReasons, totalWords, wordCount,
} from './word-budgets.mjs';

function sentencesOf(text) {
    return text.split(/(?<=[.?!]["'”)]?)\s+/).map(s => s.trim()).filter(Boolean);
}

/** Each reason that this gate has for one question, as `{ level, text }`. */
export function frictionReasons(question, budgets) {
    const format = formatOf(question, budgets);
    const { max: maxStemWords, maxWithNoSetup } = budgets.formats[format].questionWords;
    const maxSetupSentences = budgets.shortFormOnly.maxSetupSentences;
    const stemWords = wordCount(question.question);
    // A block or a table has no sentence, and it ends the sentence before it. A step is a sentence. QUIZ-1344.
    const setupProse = (question.setup ?? '').replace(STRUCTURED, ' . ').replace(STEP, ' . $1 . ');
    const setupSentences = sentencesOf(setupProse).filter(sentence => /[\p{L}\p{N}]/u.test(sentence)).length;

    const reasons = [...formatReasons(question, budgets)];
    // A long stem with no setup at all is the signature of a prose question that
    // was never converted: the scenario is still inside the question sentence.
    if (wordCount(question.setup) === 0 && stemWords > maxWithNoSetup) {
        reasons.push({ level: 'flag', text: `no setup, stem carries the scenario (${stemWords}w)` });
    }
    reasons.push(...setupReasons(question, budgets));
    if (format === 'short' && setupSentences > maxSetupSentences) {
        reasons.push({ level: 'warning', text: `setup is ${setupSentences} sentences (recommended ${maxSetupSentences} for short form)` });
    }
    if (stemWords > maxStemWords) {
        reasons.push({ level: 'warning', text: `stem is ${stemWords}w (recommended ${maxStemWords})` });
    }
    reasons.push(...totalReasons(question, budgets));
    return reasons;
}

function main(argv) {
    const target = argv[2];
    if (!target) {
        console.error('usage: node question-friction.mjs <file.ts|dir> [budgets.json]');
        return 2;
    }
    const { banks, budgets } = readGateInput(target, argv[3]);
    let flagged = 0;
    let warned = 0;
    let excepted = 0;
    let total = 0;

    for (const { file, questions } of banks) {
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

            const code = structuredWords(q.setup) + structuredWords(q.question);
            const mark = sorted.flags.length ? '!' : sorted.warnings.length ? '~' : ' ';
            console.log(
                `${mark} ${String(i + 1).padStart(2)}   ${formatOf(q, budgets).padEnd(8)}` +
                `${String(proseWords(q.setup)).padStart(7)}${String(proseWords(q.question)).padStart(6)}` +
                `${String(totalWords(q)).padStart(7)}${code ? `  and ${code} of code or cells` : ''}`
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
