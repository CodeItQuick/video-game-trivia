// Joins the results of the question checks to one measure for each bank. QUIZ-1242 and QUIZ-1248.
//
// Each value of a measure is a count, so the measure of all banks is the sum of the banks, and a
// comparison with the baseline needs no rounding.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import {
    answerReasons, DISPLAYED, exceptionFor, loadBudgets, proseWords, setupReasons, structuredWords, totalReasons,
} from '../../../.claude/skills/sharpening-quiz-questions/scripts/word-budgets.mjs';
import { gradeOf, plainCounts } from '../question-rules/rules/readability.mjs';

const fromDomain = createRequire(import.meta.url);
const { DIFFICULTY_OF_TIER, tierOf } = fromDomain('../../../server/src/domain/dist/question-intent.js');
const { DIFFICULTY_MIX } = fromDomain('../../../server/src/domain/dist/questioners/tiered-questioner.js');

const budgets = loadBudgets();
const { settings } = JSON.parse(readFileSync(path.join(import.meta.dirname, '../question-rules/rules/readability.json'), 'utf8'));

const countBy = (all, nameOf) => Object.fromEntries([...Map.groupBy(all, one => nameOf(one))].map(([name, own]) => [name, own.length]).toSorted(([one], [two]) => one.localeCompare(two)));
const sum = (all, valueOf) => all.reduce((total, one) => total + valueOf(one), 0);

const LIMITS = { setup: setupReasons, total: totalReasons, answer: answerReasons };

/**
The limits of word-budgets.json that a question passes: `setup`, `total` and `answer`.
*/
export const limitsPassed = question => Object.keys(LIMITS).filter(name => LIMITS[name](question, budgets).some(one => one.pastLimit));

export const hasWrittenReason = question => exceptionFor(question.file, question, budgets) !== undefined;

/**
The questions past a limit of word-budgets.json, and how many of them have a written reason.
*/
function longOf(questions) {
    const long = questions.map(question => ({ question, passed: limitsPassed(question) })).filter(one => one.passed.length > 0);
    return {
        ...Object.fromEntries(Object.keys(LIMITS).map(name => [name, long.filter(one => one.passed.includes(name)).length])),
        withReason: long.filter(one => hasWrittenReason(one.question)).length,
    };
}

const hasDepth = ({ intent }) => intent?.needsSoftwareKnowledge !== undefined && intent.reasoning !== undefined;

/**
The technical depth that the intents state. A question with a written exception is in `withException`
and in no other count. A question that does not state both fields is in no count.
*/
function depthOf(questions) {
    const all = questions.filter(one => hasDepth(one));
    const counted = all.filter(one => one.intent.depthException === undefined);
    return {
        stated: counted.length,
        withException: all.length - counted.length,
        needsSoftwareKnowledge: counted.filter(one => one.intent.needsSoftwareKnowledge).length,
        recall: counted.filter(one => one.intent.reasoning === 'recall').length,
    };
}

/**
The tier of a question, from the name of its file, or undefined for a file with no known tier.
*/
export const tierOfQuestion = ({ bank, file }) => tierOf(`${bank}/${file.split(/[\\/]/).at(-1)}`);

const playerWords = question => proseWords(question.setup) + proseWords(question.question) + sum(DISPLAYED, slot => proseWords(question.options[slot]));

/**
The questions and their words in each tier that has one.
*/
function tiersOf(questions) {
    const own = Map.groupBy(questions.filter(one => tierOfQuestion(one)), one => tierOfQuestion(one));
    return Object.fromEntries([...own].map(([tier, all]) => [tier, { questions: all.length, words: sum(all, one => playerWords(one)) }]));
}

/**
The measure of one bank. `issues`, `rows` and `guesses` are the parts of the three checks that belong
to the bank: the open issues of the rules, the review status of each question, and each strategy.
*/
export function measureOf({ questions, issues, rows, guesses }) {
    return {
        questions: questions.length,
        withoutIntent: questions.filter(one => !one.intent).length,
        withEvidence: rows.filter(one => one.hasEvidence).length,
        withBlindReview: rows.filter(one => one.isReviewed).length,
        statuses: countBy(rows, one => one.status),
        types: countBy(questions, one => one.intent?.assessmentType ?? 'unclassified'),
        rules: countBy(issues, one => `${one.rule} ${one.severity}`),
        words: {
            setup: sum(questions, one => proseWords(one.setup)),
            question: sum(questions, one => proseWords(one.question)),
            answers: sum(questions, one => sum(DISPLAYED, slot => proseWords(one.options[slot]))),
            explanation: sum(questions, one => proseWords(one.explanation)),
            codeAndTables: sum(questions, one => sum([one.setup, one.question, ...DISPLAYED.map(slot => one.options[slot])], text => structuredWords(text))),
        },
        tiers: tiersOf(questions),
        long: longOf(questions),
        depth: depthOf(questions),
        plain: added([{ letters: 0, words: 0, sentences: 0 }, ...questions.map(one => plainCounts(one, settings))]),
        guesses: Object.fromEntries(guesses.map(({ strategy, choices, correct }) => [strategy, { choices, correct }])),
    };
}

/**
Adds measures, value by value. A value that one measure does not have counts as 0.
*/
export function added(measures) {
    const total = {};
    const entries = measures.flatMap(one => Object.entries(one));
    for (const [name, value] of entries) {
        total[name] = typeof value === 'number' ? (total[name] ?? 0) + value : added([total[name] ?? {}, value]);
    }
    return total;
}

function flat(measure, prefix = '') {
    return Object.entries(measure).flatMap(([name, value]) => typeof value === 'number' ? [[`${prefix}${name}`, value]] : flat(value, `${prefix}${name}, `));
}

/**
Each value that differs, with its number before and now.
*/
export function changesBetween(before, now) {
    const old = new Map(flat(before));
    const present = new Map(flat(now));
    return [...new Set([...old.keys(), ...present.keys()])]
        .map(name => ({ name, before: old.get(name) ?? 0, now: present.get(name) ?? 0 }))
        .filter(one => one.before !== one.now);
}

/**
The mean points of each dimension of the rubric. A dimension that no review measured on a question
is left out, because the score gives it 0 points there.
*/
export function dimensionsOf(rows) {
    const all = rows.flatMap(one => one.dimensions ?? []).filter(one => !one.isUnmeasured);
    return [...Map.groupBy(all, one => one.name)].map(([name, own]) => ({ name, questions: own.length, points: sum(own, one => one.points) / own.length, of: own[0].of }));
}

const range = ({ targetMin, targetMax }) => `${targetMin} to ${targetMax}`;
const mean = (part, whole) => whole ? Number((part / whole).toFixed(1)) : undefined;

/**
The reading grade of the setup and the question, with no technical term, or undefined for a question with no other word.
*/
export function gradeOfQuestion(question) {
    const counts = plainCounts(question, settings);
    return counts.words ? mean(gradeOf(counts), 1) : undefined;
}

/**
The words of one quiz, or undefined for a baseline from before the tiers were counted. A quiz draws
DIFFICULTY_MIX, and both lists go from the junior tier to the staff tier. Questions that do not fill
each planned tier, such as those of one file, give a quiz at their mean.
*/
function wordsOfQuiz({ questions, words, tiers }) {
    if (!tiers) {return undefined;}
    const mix = Object.values(DIFFICULTY_MIX);
    const planned = Object.keys(DIFFICULTY_OF_TIER).map((name, at) => ({ count: mix[at], ...tiers[name] })).filter(one => one.count > 0);
    const isFilled = planned.every(one => one.questions);
    return Math.round(isFilled
        ? sum(planned, one => one.count * one.words / one.questions)
        : budgets.quizWords.questions * (words.setup + words.question + words.answers) / questions);
}

/**
The reading effort of a measure: each value of E106 with its target. A measure with no such counts, such
as an old baseline, gives no value.
*/
export function readingOf({ questions = 0, words, tiers, long, plain }) {
    if (!questions || !long || !plain) {return [];}
    const { setupWords, totalWords, quizWords, readingGrade, formats } = budgets;
    const total = words.setup + words.question + words.answers;
    return [
        { name: 'mean words of a question', target: range(totalWords), value: mean(total, questions) },
        { name: 'mean words of a setup', target: range(setupWords), value: mean(words.setup, questions) },
        { name: 'mean words of an answer', target: range(formats.standard.answerWords), value: mean(words.answers, DISPLAYED.length * questions) },
        { name: `words of a quiz of ${quizWords.questions} questions`, target: range(quizWords), value: wordsOfQuiz({ questions, words, tiers }) },
        { name: 'reading grade, with no technical terms', target: range(readingGrade), value: plain.sentences ? mean(gradeOf(plain), 1) : undefined },
        { name: `questions with a setup over ${setupWords.limit} words`, target: 'a reason', value: long.setup },
        { name: `questions over ${totalWords.limit} words`, target: 'a reason', value: long.total },
        { name: `questions with an answer over ${formats.standard.answerWords.limit} words`, target: 'a reason', value: long.answer },
        { name: 'long questions with a written reason', target: '', value: long.withReason },
        { name: 'words of code, logs and tables', target: '', value: words.codeAndTables },
    ];
}

/**
The technical depth of a measure: each share of E106 with its target. A share is a percent of the
questions that state their depth and have no exception, and it has no value when no question does. A
measure with no such counts, such as an old baseline, gives nothing. `isMissed` compares the exact share,
so 69.96% is below 70% also when it prints as 70.
*/
export function depthSharesOf({ questions = 0, depth }) {
    if (!questions || !depth) {return [];}
    const { stated, withException, needsSoftwareKnowledge, recall } = depth;
    const share = part => mean(100 * part, stated);
    return [
        { name: '% that needs software knowledge', target: '70 or more', value: share(needsSoftwareKnowledge), isMissed: 100 * needsSoftwareKnowledge < 70 * stated },
        { name: '% that applies, analyzes or evaluates', target: '60 or more', value: share(stated - recall), isMissed: 100 * (stated - recall) < 60 * stated },
        { name: '% that asks only for recall', target: '20 or less', value: share(recall), isMissed: 100 * recall > 20 * stated },
        { name: 'questions in these shares', target: '', value: stated },
        { name: 'questions with a written exception', target: '', value: withException },
        { name: 'questions that do not state their depth', target: '', value: questions - stated - withException },
    ];
}

/**
One warning for each share that a bank misses. `banks` holds the measure of each bank by its name.
*/
export function shareWarnings(banks) {
    return Object.entries(banks).flatMap(([bank, measure]) => depthSharesOf(measure)
        .filter(one => one.isMissed)
        .map(({ name, target, value }) => ({ bank, name, target, value, questions: measure.depth.stated })));
}
