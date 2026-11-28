// Short-form gate for RawQuestion banks whose answers are 1-3 words.
// See the Short-Form Rules section of SKILL.md.
//
//   node scripts/short-form-stats.mjs domain/src/software-testing-questions
//   node scripts/short-form-stats.mjs domain/src/software-testing-questions/junior-tester.ts
//
// Exits 1 when any question is flagged, so it can gate a commit.
//
// Why this exists: stem-stats.mjs, option-parallelism.mjs and
// answer-length-stats.mjs all measure prose. At three words a stem passes the
// 25-word rule for free, and voice, connector and length deviation stop
// existing. What replaces them is the failure mode short answers actually have:
// two options that mean the same thing, so the question has no single answer.
//
// It measures all SIX authored options, not the four displayed ones. `d` and
// `f` are never shown, but they rotate into future edits, so a synonym parked
// in `d` is a defect waiting to surface.

import fs from 'node:fs';
import path from 'node:path';

const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];
const MAX_OPTION_WORDS = 3;
const MAX_BAND_SPREAD = 1;
const MAX_STEM_WORDS = 25;
// A stem this short cannot name its own scenario, so it needs a setup.
const BARE_STEM_WORDS = 8;

const FIELD = /^\s*(a|b|c|d|e|f):\s*(['"])((?:\\.|(?!\2).)*)\2,?\s*$/;
const STEM = /^\s*question:\s*(['"])((?:\\.|(?!\1).)*)\1,?\s*$/;
const SETUP = /^\s*setup:\s*(['"])((?:\\.|(?!\1).)*)\1,?\s*$/;

// Imperative verbs the "next move" format opens with. Hand-maintained: a word
// missing from here reads as a noun phrase, which is why a 3/3 split is
// reported as unclassified rather than flagged.
//
// Words that are both verb and noun in this domain are deliberately absent —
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

const target = process.argv[2];
if (!target) {
    console.error('usage: node short-form-stats.mjs <file.ts|dir>');
    process.exit(2);
}

function filesUnder(p) {
    if (fs.statSync(p).isFile()) return [p];
    return fs.readdirSync(p).filter(n => n.endsWith('.ts')).map(n => path.join(p, n));
}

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
// a head and mean opposite things, and a head noun repeated across all six is
// the parallelism the format is after. What collapses two options is the words
// that DIFFER meaning the same thing.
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
                pairs.push(`${leftLetter}/${rightLetter} are the same answer ("${left}" / "${right}")`);
                continue;
            }
            // Every word that separates them is a synonym of a word on the other
            // side, so nothing is left to tell them apart.
            const separated = leftOnly.some(lw => {
                const group = synonymGroupOf(lw);
                return group === -1 || !rightOnly.some(rw => synonymGroupOf(rw) === group);
            });
            if (!separated && leftOnly.length && rightOnly.length) {
                pairs.push(`${leftLetter}/${rightLetter} are near-synonyms ("${left}" / "${right}")`);
            }
        }
    }
    return pairs;
}

// The minority side of a category split, when it is small enough to be a real
// outlier. A 3/3 split means the verb list is short, not that the bank is wrong.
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

// `setup` is authored above `question`, so it is buffered and handed to the
// question that follows it rather than the one already open.
function parseQuestions(src) {
    const questions = [];
    let pendingSetup = '';
    let current = null;
    for (const line of src.split('\n')) {
        const setup = line.match(SETUP);
        if (setup) {
            pendingSetup = setup[2].replace(/\\'/g, "'");
            continue;
        }
        const stem = line.match(STEM);
        if (stem) {
            current = { question: stem[2].replace(/\\'/g, "'"), setup: pendingSetup, options: {} };
            pendingSetup = '';
            questions.push(current);
            continue;
        }
        if (!current) continue;
        const field = line.match(FIELD);
        if (field) current.options[field[1]] = field[3].replace(/\\'/g, "'").replace(/\\"/g, '"');
    }
    return questions;
}

let flagged = 0;
let total = 0;
/** Every question seen, so the near-duplicate pass can compare across files. */
const seen = [];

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

for (const file of filesUnder(target)) {
    const questions = parseQuestions(fs.readFileSync(file, 'utf8'));
    questions.forEach((q, i) => {
        total++;
        seen.push({ file: path.basename(file), index: i + 1, q, words: meaningfulWords(q) });
        const reasons = [];
        const present = LETTERS.filter(l => q.options[l] !== undefined);
        const options = Object.fromEntries(present.map(l => [l, q.options[l]]));

        const counts = present.map(l => wordsIn(options[l]).length);
        const tooLong = present.filter(l => wordsIn(options[l]).length > MAX_OPTION_WORDS);
        if (tooLong.length) {
            reasons.push(`over ${MAX_OPTION_WORDS} words: ${tooLong.map(l => `${l} (${wordsIn(options[l]).length}w)`).join(', ')}`);
        }
        const spread = Math.max(...counts) - Math.min(...counts);
        if (spread > MAX_BAND_SPREAD) reasons.push(`word band spread ${spread}`);

        const split = categorySplit(options);
        if (split) reasons.push(split);

        reasons.push(...synonymPairs(options));

        const sentences = sentencesOf(q.question);
        if (sentences.length > 1) reasons.push(`stem is ${sentences.length} sentences`);
        const stemWords = wordsIn(q.question).length;
        if (stemWords > MAX_STEM_WORDS) reasons.push(`stem is ${stemWords}w`);
        if (!q.setup && stemWords <= BARE_STEM_WORDS) reasons.push('bare stem with no setup');

        if (reasons.length) {
            flagged++;
            console.log(`${path.basename(file).padEnd(18)} #${i + 1}`);
            for (const reason of reasons) console.log(`    ${reason}`);
        }
    });
}

console.log(`\n${flagged}/${total} questions flagged`);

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
 * moment. The exit code stays the flag count above.
 */
const NEAR_DUPLICATE = 0.55;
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

if (pairs.length) {
    console.log(`\n${pairs.length} pair(s) may ask the same thing:`);
    for (const pair of pairs.sort((one, two) => two.score - one.score)) {
        const why = pair.sameOptions ? 'identical options' : `${Math.round(pair.score * 100)}% shared wording`;
        console.log(`  ${pair.first.file}#${pair.first.index} and ${pair.second.file}#${pair.second.index} — ${why}`);
        console.log(`    ${pair.first.q.question}`);
        console.log(`    ${pair.second.q.question}`);
    }
}

process.exit(flagged ? 1 : 0);