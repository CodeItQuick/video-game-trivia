// Stem readability gate for RawQuestion banks.
// Measures the STEM (the `question:` field), not the answers.
// See the Stem Rules section of SKILL.md. Companion to answer-length-stats.mjs.
//
//   node scripts/stem-stats.mjs domain/src/software-testing-questions
//   node scripts/stem-stats.mjs domain/src/software-testing-questions/senior-tester.ts
//
// Exits 1 when any stem is flagged, so it can gate a commit. Only a sentence that is too
// long is a flag. The commas, the clauses, an appositive and a fused question are advice,
// because a clear natural sentence can have each of them. QUIZ-1326.

import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { banksForGate } from '../../../../domain/scripts/read-bank.mjs';

const MAX_WORDS_PER_SENTENCE = 25;
const MAX_COMMAS_PER_SENTENCE = 1;
const MAX_SUBORDINATORS_PER_SENTENCE = 1;

// `that` is deliberately absent: as a determiner ("that row") it is not a clause,
// and telling the two apart needs a parser rather than a word list.
const SUBORDINATOR_SOURCE = String.raw`\b(which|who|whose|even though|although|though|since|while|after|before|when|because|whereas|rather than|instead of)\b`;
const SUBORDINATOR = new RegExp(SUBORDINATOR_SOURCE, 'gi');
const HAS_SUBORDINATOR = new RegExp(SUBORDINATOR_SOURCE, 'i');

export function sentencesOf(stem) {
    // A closing quote or bracket may follow the terminator: `... bug-free." What's ...`
    return stem.split(/(?<=[.?!]["'”)]?)\s+/).map(s => s.trim()).filter(Boolean);
}

function wordsIn(sentence) {
    return sentence.split(/\s+/).filter(Boolean).length;
}

// An appositive: a comma-delimited fragment sitting mid-sentence with no
// subordinator introducing it. This is the `, one nothing outside the class calls,`
// shape that makes a stem hard to hold in one breath.
function hasAppositive(sentence) {
    const parts = sentence.split(',');
    if (parts.length < 3) return false;
    return parts.slice(1, -1).some(p => !HAS_SUBORDINATOR.test(p.trim()) && wordsIn(p) >= 3);
}

/** The words, the commas and the subordinate clauses of one sentence. QQ015 reads the same counts. */
export function countsOf(sentence) {
    return {
        words: wordsIn(sentence),
        commas: (sentence.match(/,/g) || []).length,
        clauses: (sentence.match(SUBORDINATOR) || []).length,
    };
}

/** The flags and the advice of one stem. */
export function stemReasons(stem) {
    const flags = [];
    const advice = [];
    for (const sentence of sentencesOf(stem)) {
        const { words, commas, clauses } = countsOf(sentence);
        if (words > MAX_WORDS_PER_SENTENCE) flags.push(`long sentence (${words}w)`);
        if (commas > MAX_COMMAS_PER_SENTENCE) advice.push(`commas (${commas})`);
        if (clauses > MAX_SUBORDINATORS_PER_SENTENCE) advice.push(`clauses (${clauses})`);
        if (hasAppositive(sentence)) advice.push('appositive');
    }
    if (questionIsFused(stem)) advice.push('question fused with setup');
    return { flags: [...new Set(flags)], advice: [...new Set(advice)] };
}

// The question belongs in its own sentence, so the reader meets the facts first.
function questionIsFused(stem) {
    const last = sentencesOf(stem).at(-1) ?? '';
    return wordsIn(last) > 15 && /,/.test(last) && /\?["'”)]?$/.test(last);
}

function main(argv) {
    const target = argv[2];
    if (!target) {
        console.error('usage: node stem-stats.mjs <file.ts|dir>');
        return 2;
    }

    let flagged = 0;
    let advised = 0;
    let total = 0;

    for (const { file, questions } of banksForGate(target)) {
        questions.forEach(({ question: stem }, i) => {
            total++;
            const { flags, advice } = stemReasons(stem);
            const notes = [...flags, ...advice.map(text => `advice: ${text}`)];
            const sentences = sentencesOf(stem);
            const longest = Math.max(...sentences.map(wordsIn));
            if (flags.length) flagged++;
            else if (advice.length) advised++;
            console.log([
                path.basename(file).padEnd(18),
                ('#' + (i + 1)).padEnd(4),
                `sent=${sentences.length}`,
                `longest=${String(longest).padStart(2)}w`,
                notes.length ? '<< ' + notes.join(', ') : 'ok'
            ].join(' '));
        });
    }

    console.log(`\n${flagged}/${total} stems flagged, ${advised} with advice only`);
    return flagged ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(main(process.argv));
