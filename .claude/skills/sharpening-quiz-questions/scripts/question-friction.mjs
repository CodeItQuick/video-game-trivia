// Friction gate for RawQuestion banks: how much a player must read before the
// options make sense. See the Friction Budget section of SKILL.md.
//
//   node scripts/question-friction.mjs domain/src/software_testing_questions
//   node scripts/question-friction.mjs domain/src/software_testing_questions/senior_tester.ts
//
// Exits 1 when any question is flagged, so it can gate a commit.
//
// Why this exists separately from short-form-stats.mjs: that script measures the
// OPTIONS — their length band, their shape, whether two of them collapse into
// one answer. It says almost nothing about the stem, because at three words per
// option the stem was never the thing under suspicion. This one measures the
// other half: the words a player reads before an option means anything.
//
// The budget is not invented. It is read off junior_tester.ts and mid_tester.ts,
// the two files already in the short form and already comfortable to read:
//
//   junior_tester   setup avg 16.7   stem avg 5.0   combined max 26
//   mid_tester      setup avg 18.4   stem avg 6.8   combined max 31
//
// `explanation` is deliberately unmeasured. It is shown AFTER the player answers,
// so it costs no answering time and carries the nuance short options cannot.

import fs from 'node:fs';
import path from 'node:path';

const MAX_SETUP_WORDS = 22;
const MAX_SETUP_SENTENCES = 2;
const MAX_STEM_WORDS = 10;
const MAX_COMBINED_WORDS = 30;
// A stem longer than the stem budget with no setup at all is the signature of a
// prose question that was never converted: the scenario is still inside the
// question sentence.
const UNCONVERTED_STEM_WORDS = MAX_STEM_WORDS;

const FIELD = /^\s*(a|b|c|d|e|f):\s*(['"])((?:\\.|(?!\2).)*)\2,?\s*$/;
const STEM = /^\s*question:\s*(['"])((?:\\.|(?!\1).)*)\1,?\s*$/;
const SETUP = /^\s*setup:\s*(['"])((?:\\.|(?!\1).)*)\1,?\s*$/;

const target = process.argv[2];
if (!target) {
    console.error('usage: node question-friction.mjs <file.ts|dir>');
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

// Only a, b, c and e reach the screen. d and f are authored but never displayed,
// so they cost the player nothing to read.
const DISPLAYED = ['a', 'b', 'c', 'e'];

let flagged = 0;
let total = 0;

for (const file of filesUnder(target)) {
    const questions = parseQuestions(fs.readFileSync(file, 'utf8'));
    if (!questions.length) continue;

    console.log(`\n${path.basename(file)}`);
    console.log('  #   setup  stem  read  shown');

    const fileFlags = [];
    questions.forEach((q, i) => {
        total++;
        const reasons = [];

        const setupWords = q.setup ? wordsIn(q.setup).length : 0;
        const setupSentences = q.setup ? sentencesOf(q.setup).length : 0;
        const stemWords = wordsIn(q.question).length;
        const combined = setupWords + stemWords;
        const shown = DISPLAYED
            .filter(l => q.options[l] !== undefined)
            .reduce((sum, l) => sum + wordsIn(q.options[l]).length, 0);

        if (!q.setup && stemWords > UNCONVERTED_STEM_WORDS) {
            reasons.push(`no setup, stem carries the scenario (${stemWords}w)`);
        }
        if (setupWords > MAX_SETUP_WORDS) reasons.push(`setup is ${setupWords}w (max ${MAX_SETUP_WORDS})`);
        if (setupSentences > MAX_SETUP_SENTENCES) {
            reasons.push(`setup is ${setupSentences} sentences (max ${MAX_SETUP_SENTENCES})`);
        }
        if (stemWords > MAX_STEM_WORDS) reasons.push(`stem is ${stemWords}w (max ${MAX_STEM_WORDS})`);
        if (combined > MAX_COMBINED_WORDS) {
            reasons.push(`setup plus stem is ${combined}w (max ${MAX_COMBINED_WORDS})`);
        }

        const mark = reasons.length ? '!' : ' ';
        console.log(
            `${mark} ${String(i + 1).padStart(2)} ${String(setupWords).padStart(6)}` +
            `${String(stemWords).padStart(6)}${String(combined).padStart(6)}${String(shown).padStart(7)}`
        );

        if (reasons.length) {
            flagged++;
            fileFlags.push({ index: i + 1, reasons });
        }
    });

    for (const { index, reasons } of fileFlags) {
        console.log(`\n  #${index}`);
        for (const reason of reasons) console.log(`    ${reason}`);
    }
}

console.log(`\n${flagged}/${total} questions flagged`);
process.exit(flagged ? 1 : 0);
