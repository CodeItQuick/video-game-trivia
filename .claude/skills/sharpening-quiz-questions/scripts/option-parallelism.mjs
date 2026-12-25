// Option parallelism gate for RawQuestion banks.
// Measures the four DISPLAYED options (a, b, c, e) against each other for
// grammatical shape, not for length or content. An option that breaks the
// shape the others share is visible without reading it, which is a tell in
// exactly the way a length outlier is. See the Option Parallelism section of
// SKILL.md. Companion to answer-length-stats.mjs and stem-stats.mjs.
//
//   node scripts/option-parallelism.mjs domain/src/software-testing-questions
//   node scripts/option-parallelism.mjs domain/src/software-testing-questions/senior-tester.ts
//
// Exits 1 when any question is flagged, so it can gate a commit. Only a colon that `c`
// alone has is a flag. The voice, the opening and the connector are advice, because
// symmetry is below a clear answer in precedence.md. QUIZ-1326.
//
// Two narrowing rules keep this from firing on everything:
//
//   1. It reports the ODD ONE OUT, so three options must agree and one must not.
//      Four options in four different shapes are fine: variety is not a tell,
//      a lone deviation is.
//   2. It reports only when the odd one out is `c`. A wrong answer that stands out
//      does not show the key. Only the CORRECT answer differing from all three wrong ones
//      lets a candidate pick it without reading it.
//
// Pass --all to see deviations in a, b and e as well. They are reported for
// context and never counted.

import path from 'node:path';
import { banksForGate } from '../../../../domain/scripts/read-bank.mjs';

// "is checked", "are generated", "was written", "gets flagged".
const PASSIVE = /\b(is|are|was|were|be|been|being|gets|get)\s+(\w+(?:ed|en))\b/i;
const CONNECTORS = ['since', 'because', 'meaning', 'so that', 'so', 'which', 'where', 'if', 'when'];

const args = process.argv.slice(2);
const showAll = args.includes('--all');
const target = args.find(a => !a.startsWith('--'));
if (!target) {
    console.error('usage: node option-parallelism.mjs <file.ts|dir>');
    process.exit(2);
}

// The grammatical shape an option opens with. Options in one question should
// open the same way, so that no option stands out before it is read.
function openingClass(option) {
    const first = option.trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z-]/g, '');
    if (['a', 'an', 'the'].includes(first)) return 'article';
    if (['it', 'they', 'you', 'we', 'this', 'that', 'nothing', 'each', 'every'].includes(first)) return 'pronoun';
    if (first.endsWith('ing')) return 'gerund';
    if (['no', 'not', 'never'].includes(first)) return 'negation';
    return 'verb-or-noun';
}

function connectorOf(option) {
    const lower = option.toLowerCase();
    for (const c of CONNECTORS) {
        if (new RegExp(`[,:]\\s*${c}\\b|\\s${c}\\b`).test(lower)) return c;
    }
    return null;
}

// Three agree and one does not. Returns the odd letter, or null.
function oddOneOut(valueByLetter) {
    const tally = new Map();
    for (const [letter, value] of Object.entries(valueByLetter)) {
        const key = String(value);
        if (!tally.has(key)) tally.set(key, []);
        tally.get(key).push(letter);
    }
    if (tally.size !== 2) return null;
    const groups = [...tally.entries()].sort((x, y) => y[1].length - x[1].length);
    const [majority, minority] = groups;
    if (majority[1].length === 3 && minority[1].length === 1) {
        return { letter: minority[1][0], had: minority[0], others: majority[0] };
    }
    return null;
}

let flagged = 0;
let advised = 0;
let total = 0;

for (const { file, questions } of banksForGate(target)) {
    questions.forEach(({ options }, i) => {
        total++;
        const reasons = [];

        // A colon (like the banned em dash) bolts a definition onto an answer.
        // Checked directly rather than via oddOneOut, because it leaks whenever
        // `c` is the only option carrying one, even if the other three disagree
        // among themselves about everything else.
        const withColon = Object.entries(options).filter(([, v]) => /\S:\s/.test(v)).map(([l]) => l);
        if (withColon.length === 1 && withColon[0] === 'c') {
            reasons.push({ letter: 'c', isFlag: true, text: 'punctuation: c is the only option with a colon-gloss' });
        }

        const voice = oddOneOut(
            Object.fromEntries(Object.entries(options).map(([l, v]) => [l, PASSIVE.test(v) ? 'passive' : 'active']))
        );
        if (voice) {
            reasons.push({ letter: voice.letter, text: `voice: ${voice.letter} is ${voice.had}, the others ${voice.others}` });
        }

        const opening = oddOneOut(
            Object.fromEntries(Object.entries(options).map(([l, v]) => [l, openingClass(v)]))
        );
        if (opening) {
            reasons.push({ letter: opening.letter, text: `opening shape: ${opening.letter} is ${opening.had}, the others ${opening.others}` });
        }

        const connector = oddOneOut(
            Object.fromEntries(Object.entries(options).map(([l, v]) => [l, connectorOf(v) ?? 'none']))
        );
        if (connector) {
            reasons.push({ letter: connector.letter, text: `connector: ${connector.letter} uses "${connector.had}", the others "${connector.others}"` });
        }

        const leaks = reasons.filter(r => r.letter === 'c');
        const context = reasons.filter(r => r.letter !== 'c');
        if (leaks.some(r => r.isFlag)) flagged++;
        else if (leaks.length) advised++;
        if (leaks.length || (showAll && context.length)) {
            console.log(`${path.basename(file).padEnd(18)} #${i + 1}`);
            for (const r of leaks) console.log(`    ${r.isFlag ? '' : 'advice: '}${r.text}`);
            if (showAll) for (const r of context) console.log(`    (not a tell) ${r.text}`);
        }
    });
}

console.log(`\n${flagged}/${total} questions flagged, ${advised} with advice only`);
process.exit(flagged ? 1 : 0);
