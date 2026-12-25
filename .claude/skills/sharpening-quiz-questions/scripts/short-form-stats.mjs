// Answer gate for RawQuestion banks. It began as the gate of the short form,
// whose answers are 1-3 words, and it keeps that name.
// See the Short-Form Rules section of SKILL.md.
//
//   node scripts/short-form-stats.mjs domain/src/software-testing-questions
//   node scripts/short-form-stats.mjs domain/src/software-testing-questions/junior-tester.ts
//
// A second argument names another budget file, in place of word-budgets.json.
//
// Exits 1 when any question is flagged, so it can gate a commit. A warning does
// not change the exit code.
//
// Every budget is in word-budgets.json. A length is a warning, and never a flag. QUIZ-1338.
// This script holds no word budget of its own. QUIZ-1203. The shape checks apply to a
// short-form question only, because a longer answer has no single shape.
//
// Why this exists: stem-stats.mjs, option-parallelism.mjs and
// answer-length-stats.mjs all measure prose. At three words a stem passes the
// 25-word rule for free, and voice, connector and length deviation stop
// existing. What replaces them is the failure mode short answers actually have:
// two options that mean the same thing, so the question has no single answer.

import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { answerReasons, DISPLAYED, exceptionFor, formatOf, readGateInput, sortReasons, wordCount } from './word-budgets.mjs';

// Imperative verbs the "next move" format opens with. Hand-maintained: a word
// missing from here reads as a noun phrase, so a mixed-shape warning on two actions
// can mean that this list is short.
//
// Words that are both verb and noun in this domain are deliberately absent:
// `mock`, `stub`, `fake`, `spy`, `test`, `cover`. The noun reading dominates in
// question banks ("Mock count"), so listing them mis-flags more than they catch.
//
// `inline` left by the same rule: in a frontend bank "Inline display" and
// "Inline elements" are noun phrases, and that reading dominates over inlining
// a function.
const VERBS = new Set([
    'add', 'assert', 'buy', 'check', 'cluster', 'delete', 'delay', 'deploy', 'disable',
    'drop', 'extract', 'fix', 'group', 'ignore', 'isolate', 'keep', 'measure',
    'merge', 'move', 'pin', 'profile', 'prune', 'quarantine', 'raise', 'rank',
    'reorder', 'replace', 'rerun', 'reset', 'retry', 'revert', 'rewrite', 'roll', 'run',
    'seed', 'skip', 'split', 'switch', 'trace', 'track', 'wait', 'write'
]);

// Openers that make an option a magnitude rather than a thing.
const QUANTIFIERS = new Set([
    'about', 'almost', 'around', 'roughly', 'nearly', 'over', 'under', 'most', 'few',
    'half', 'none', 'all', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
    'eight', 'nine', 'ten', 'every', 'no', 'a', 'an'
]);

const STOPWORDS = new Set(['a', 'an', 'the', 'of', 'in', 'on', 'to', 'by', 'for', 'and', 'or', 'its', 'it']);

// Domain equivalences that share no word, so the shared-word check misses them.
// Hand-maintained; add a pair the first time it slips through review.
const SYNONYM_GROUPS = [
    ['shared', 'leftover', 'residual', 'global'],
    ['order', 'sequence', 'ordering'],
    ['flaky', 'random', 'intermittent', 'nondeterministic'],
    ['mock', 'stub', 'fake', 'double', 'spy'],
    ['coverage', 'covered', 'exercised'],
    ['slow', 'latency', 'timeout'],
    ['brittle', 'fragile', 'coupled'],
];

function wordsIn(text) {
    return text.split(/\s+/).filter(Boolean);
}

function sentencesOf(text) {
    return text.split(/(?<=[.?!]["'”)]?)\s+/).map(s => s.trim()).filter(Boolean);
}

// Digits and % are kept: a calibration option IS its number, and dropping it
// leaves "Around 10%" and "Around 86%" as the same single word.
function normalise(word) {
    return word.toLowerCase().replace(/[^a-z0-9%-]/g, '').replace(/([a-z])s$/, '$1');
}

// 'quantity' | 'action' | 'noun-phrase'. Read off the first word, since that is
// what a reader sees before deciding whether an option is worth reading.
function optionClass(option) {
    const first = normalise(wordsIn(option)[0] ?? '');
    if (/\d/.test(option) || QUANTIFIERS.has(first)) return 'quantity';
    if (VERBS.has(first)) return 'action';
    return 'noun-phrase';
}

function synonymGroupOf(word) {
    return SYNONYM_GROUPS.findIndex(group => group.includes(word));
}

// Two options that a reader could defend as the same answer.
//
// A shared word is NOT the signal. "False positive" and "False negative" share
// a head and mean opposite things, and a head noun repeated across all four is
// the parallelism the format is after. What collapses two options is the words
// that DIFFER meaning the same thing.
//
// The same words in another order can be one answer ("The data of the test", "The test data")
// or two opposite ones ("Fewer pictures, more texts"). No word list decides that, so it is advice.
function synonymPairs(options) {
    const pairs = [];
    const entries = Object.entries(options);
    for (let i = 0; i < entries.length; i++) {
        for (let j = i + 1; j < entries.length; j++) {
            const [leftLetter, left] = entries[i];
            const [rightLetter, right] = entries[j];
            const leftWords = wordsIn(left).map(normalise).filter(w => w && !STOPWORDS.has(w));
            const rightWords = wordsIn(right).map(normalise).filter(w => w && !STOPWORDS.has(w));

            const leftOnly = leftWords.filter(w => !rightWords.includes(w));
            const rightOnly = rightWords.filter(w => !leftWords.includes(w));

            if (leftOnly.length === 0 && rightOnly.length === 0) {
                const isSameOrder = leftWords.join(' ') === rightWords.join(' ');
                pairs.push(isSameOrder
                    ? { level: 'flag', text: `${leftLetter}/${rightLetter} are the same answer ("${left}" / "${right}")` }
                    : { level: 'warning', text: `${leftLetter}/${rightLetter} have the same words in another order ("${left}" / "${right}")` });
                continue;
            }
            // Every word that separates them is a synonym of a word on the other
            // side, so nothing is left to tell them apart.
            const separated = leftOnly.some(lw => {
                const group = synonymGroupOf(lw);
                return group === -1 || !rightOnly.some(rw => synonymGroupOf(rw) === group);
            });
            if (!separated && leftOnly.length && rightOnly.length) {
                pairs.push({ level: 'flag', text: `${leftLetter}/${rightLetter} are near-synonyms ("${left}" / "${right}")` });
            }
        }
    }
    return pairs;
}

// The minority side of a category split. A 2/2 split is a warning too, and it can mean
// that the verb list is short.
function categorySplit(options) {
    const byClass = new Map();
    for (const [letter, value] of Object.entries(options)) {
        const key = optionClass(value);
        if (!byClass.has(key)) byClass.set(key, []);
        byClass.get(key).push(letter);
    }
    if (byClass.size < 2) return null;
    const groups = [...byClass.entries()].sort((x, y) => y[1].length - x[1].length);
    const [majority, ...rest] = groups;
    const minority = rest.flatMap(([cls, letters]) => letters.map(l => `${l} is ${cls}`));
    if (minority.length > 2) return null;
    return `mixed shape: ${minority.join(', ')}, the rest ${majority[0]}`;
}

/** Each reason that this gate has for one question, as `{ level, text }`. */
export function shortFormReasons(question, budgets) {
    const flag = text => ({ level: 'flag', text });
    // Symmetry is below a clear answer in precedence.md, so an uneven set is advice. QUIZ-1326.
    const advice = text => ({ level: 'warning', text });
    const isShort = formatOf(question, budgets) === 'short';
    const present = DISPLAYED.filter(l => question.options[l] !== undefined);
    const options = Object.fromEntries(present.map(l => [l, question.options[l]]));

    const reasons = [...answerReasons(question, budgets)];

    const counts = present.map(l => wordCount(options[l]));
    const spread = Math.max(...counts) - Math.min(...counts);
    if (isShort && spread > budgets.shortFormOnly.maxAnswerBandSpread) reasons.push(advice(`word band spread ${spread}`));

    const split = isShort ? categorySplit(options) : null;
    if (split) reasons.push(advice(split));

    reasons.push(...synonymPairs(options));

    const sentences = sentencesOf(question.question);
    if (sentences.length > 1) reasons.push(flag(`stem is ${sentences.length} sentences`));
    const stemWords = wordCount(question.question);
    if (stemWords > budgets.anyFormat.maxQuestionSentenceWords) reasons.push(advice(`stem is ${stemWords}w`));
    // A stem this short cannot name its own scenario, so it needs a setup.
    if (isShort && wordCount(question.setup) === 0 && stemWords <= budgets.shortFormOnly.bareQuestionWords) {
        reasons.push(flag('bare stem with no setup'));
    }
    return reasons;
}

/**
 * How much two questions overlap, as shared meaningful words over all of them.
 * QUIZ-167.
 *
 * Measured on `setup` plus stem together, never the stem alone. The friction
 * budget caps a stem at ten words, so the distinguishing content lives in the
 * setup and stems collide by construction: "What is the fix?" is not a
 * duplicate of anything.
 */
function overlap(first, second) {
    const shared = [...first].filter(word => second.has(word)).length;
    const union = new Set([...first, ...second]).size;
    return union === 0 ? 0 : shared / union;
}

function meaningfulWords(question) {
    return new Set(
        wordsIn(`${question.setup ?? ''} ${question.question}`)
            .map(normalise)
            .filter(word => word.length > 2 && !STOPWORDS.has(word)),
    );
}

/**
 * Questions that ask the same thing. QUIZ-167.
 *
 * `generate-citations.mjs` already fails the build on two cited questions
 * sharing a byte-identical stem. That catches a copy-paste and nothing else. As
 * a bank grows the likelier failure is two questions a player reads as the
 * same, which are not textually identical anywhere.
 *
 * **Reported, never failed.** The measure is fuzzy, a legitimate pair will trip
 * it, and a hard gate on a fuzzy measure blocks a good question at the worst
 * moment. The exit code stays the flag count.
 */
const NEAR_DUPLICATE = 0.55;

function nearDuplicates(seen) {
    const pairs = [];
    for (let first = 0; first < seen.length; first++) {
        for (let second = first + 1; second < seen.length; second++) {
            const score = overlap(seen[first].words, seen[second].words);
            const sameOptions =
                JSON.stringify(Object.values(seen[first].q.options).slice().sort())
                === JSON.stringify(Object.values(seen[second].q.options).slice().sort());
            if (score >= NEAR_DUPLICATE || sameOptions) {
                pairs.push({ first: seen[first], second: seen[second], score, sameOptions });
            }
        }
    }
    return pairs.sort((one, two) => two.score - one.score);
}

function main(argv) {
    const target = argv[2];
    if (!target) {
        console.error('usage: node short-form-stats.mjs <file.ts|dir> [budgets.json]');
        return 2;
    }
    const { banks, budgets } = readGateInput(target, argv[3]);
    let flagged = 0;
    let warned = 0;
    let excepted = 0;
    let total = 0;
    /** Every question seen, so the near-duplicate pass can compare across files. */
    const seen = [];

    for (const { file, questions } of banks) {
        questions.forEach((q, i) => {
            total++;
            seen.push({ file: path.basename(file), index: i + 1, q, words: meaningfulWords(q) });
            const exception = exceptionFor(file, q, budgets);
            const sorted = sortReasons(shortFormReasons(q, budgets), exception);
            if (sorted.flags.length) flagged++;
            else if (sorted.warnings.length) warned++;
            if (sorted.excepted.length) excepted++;

            const lines = [
                ...sorted.flags.map(reason => reason.text),
                ...sorted.warnings.map(reason => `warning: ${reason.text}`),
                ...sorted.excepted.map(reason => `excepted (${exception}): ${reason.text}`),
            ];
            if (lines.length) {
                console.log(`${path.basename(file).padEnd(18)} #${i + 1}`);
                for (const line of lines) console.log(`    ${line}`);
            }
        });
    }

    console.log(`\n${flagged}/${total} questions flagged, ${warned} with a warning only, ${excepted} with a recorded exception`);

    const pairs = nearDuplicates(seen);
    if (pairs.length) {
        console.log(`\n${pairs.length} pair(s) may ask the same thing:`);
        for (const pair of pairs) {
            const why = pair.sameOptions ? 'identical options' : `${Math.round(pair.score * 100)}% shared wording`;
            console.log(`  ${pair.first.file}#${pair.first.index} and ${pair.second.file}#${pair.second.index} — ${why}`);
            console.log(`    ${pair.first.q.question}`);
            console.log(`    ${pair.second.q.question}`);
        }
    }

    return flagged ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
