// The reading budgets of a question, read from word-budgets.json.
// QUIZ-1203. question-friction.mjs and short-form-stats.mjs both read the budgets
// through this module, so that neither script holds a word budget of its own.
//
// A reason has a level. A `flag` fails a command, and a `warning` does not. A length is
// always a warning. One with `pastLimit` needs a written reason, and an exception in
// word-budgets.json is that reason. QUIZ-1338.

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { banksForGate } from '../../../../domain/scripts/read-bank.mjs';

const CONFIG = fileURLToPath(new URL('./word-budgets.json', import.meta.url));

export const DISPLAYED = ['a', 'b', 'c', 'e'];

const REVIEW = 'cut what changes no reasoning and keep each necessary fact, or write the reason in word-budgets.json';

// A block between two lines of ```, or lines that start with `|`.
export const STRUCTURED = /```[^]*?```|(?:^[ \t]*\|.*(?:\n|$))+/gm;

// A step of an ordered list. Its words are prose, and its number is not a word. QUIZ-1345.
export const STEP = /^\d+\. (.+)$/gm;

const isFilled = text => typeof text === 'string' && text.trim() !== '';

/** Reads the budgets. An exception with an empty field is an error, because it excuses a length and does not say why. */
export function loadBudgets(path = CONFIG) {
    const budgets = JSON.parse(readFileSync(path, 'utf8'));
    for (const { file, question, reason } of budgets.exceptions) {
        const missing = Object.entries({ file, question, reason }).filter(([, text]) => !isFilled(text)).map(([name]) => name);
        if (missing.length) throw new Error(`${path}: the exception for '${question}' in ${file} has no ${missing.join(', ')}`);
        // A bare `junior.ts` excuses the same question in each bank.
        if (!/^[\w-]+-questions\/[\w-]+\.ts$/.test(file)) throw new Error(`${path}: the exception for '${question}' names ${file}, and it must name <bank folder>/<file>.ts`);
    }
    return budgets;
}

/**
The banks and the budgets of a gate command. A bank or a budget file that the
command cannot read stops it with exit code 2 and one line, as `banksForGate` does.
*/
export function readGateInput(target, budgetsPath) {
    const banks = banksForGate(target);
    try {
        for (const { file, questions } of banks) {
            const unreadable = questions.find(question => typeof question.setup !== 'string');
            if (unreadable) throw new Error(`cannot read ${file}: question #${unreadable.index} has a setup that is not a text`);
        }
        return { banks, budgets: loadBudgets(budgetsPath) };
    } catch (error) {
        console.error(error.message);
        return process.exit(2);
    }
}

export function wordCount(text) {
    return text.split(/\s+/).filter(Boolean).length;
}

/** The words of the sentences and of the steps. Code, logs and tables are left out, so a block is never a reason to use prose. */
export const proseWords = (text = '') => wordCount(text.replace(STRUCTURED, ' ').replace(STEP, '$1'));

/** The words of the code, the logs and the tables. A bracket, a pipe and the name of the language are no words. */
export function structuredWords(text = '') {
    const blocks = text.match(STRUCTURED) ?? [];
    const contents = blocks.map(block => block.replace(/^```.*$/gm, '').replaceAll('|', ' '));
    return contents.join(' ').split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length;
}

function displayedAnswers(question) {
    return DISPLAYED.filter(letter => question.options[letter] !== undefined);
}

// `constructor` is a property of each object, so a plain lookup finds it.
function isKnownFormat(format, budgets) {
    return Object.hasOwn(budgets.formats, format);
}

/**
The format that a question is measured as.

A stated format wins. With none, a question is short form when each displayed
answer has few words, and standard if not. An unknown stated format is measured
as if none was stated, and `formatReasons` flags it.
*/
export function formatOf(question, budgets) {
    if (isKnownFormat(question.format, budgets)) return question.format;
    const limit = budgets.undeclared.shortFormMaxAnswerWords;
    const isShort = displayedAnswers(question).every(letter => wordCount(question.options[letter]) <= limit);
    return isShort ? 'short' : 'standard';
}

export function formatReasons(question, budgets) {
    if (question.format === undefined || isKnownFormat(question.format, budgets)) return [];
    const known = Object.keys(budgets.formats).join(', ');
    return [{ level: 'flag', text: `unknown format '${question.format}' (use one of ${known})` }];
}

/** One length against its target and its limit. A text is never too short. */
function overBudget(label, value, budget) {
    if (value > budget.limit) {
        return [{ level: 'warning', pastLimit: true, text: `${label} is ${value}w (limit ${budget.limit}): ${REVIEW}` }];
    }
    if (value > budget.targetMax) {
        return [{ level: 'warning', text: `${label} is ${value}w (target ${budget.targetMin} to ${budget.targetMax})` }];
    }
    return [];
}

export function setupReasons(question, budgets) {
    return overBudget('setup', proseWords(question.setup), budgets.setupWords);
}

/** The prose of the setup, the question and the four displayed answers. Nothing else is counted. */
export function totalWords(question) {
    const answers = displayedAnswers(question).reduce((sum, letter) => sum + proseWords(question.options[letter]), 0);
    return proseWords(question.setup) + proseWords(question.question) + answers;
}

export function totalReasons(question, budgets) {
    return overBudget('setup, question and answers together', totalWords(question), budgets.totalWords);
}

export function answerReasons(question, budgets) {
    const { targetMin, targetMax, limit } = budgets.formats[formatOf(question, budgets)].answerWords;
    const counted = displayedAnswers(question).map(letter => ({ letter, words: proseWords(question.options[letter]) }));
    const listOf = answers => answers.map(answer => `${answer.letter} (${answer.words}w)`).join(', ');

    const reasons = [];
    const pastLimit = counted.filter(answer => answer.words > limit);
    if (pastLimit.length) {
        reasons.push({ level: 'warning', pastLimit: true, text: `answer over the limit of ${limit} words: ${listOf(pastLimit)}: ${REVIEW}` });
    }
    const pastTarget = counted.filter(answer => answer.words > targetMax && answer.words <= limit);
    if (pastTarget.length) {
        reasons.push({ level: 'warning', text: `answer over the target of ${targetMin} to ${targetMax} words: ${listOf(pastTarget)}` });
    }
    return reasons;
}

/** The recorded reason, when word-budgets.json holds an exception for this question. */
export function exceptionFor(file, question, budgets) {
    // The `/` keeps `security-questions/junior.ts` apart from `ai-security-questions/junior.ts`.
    const path = resolve(file).replaceAll('\\', '/');
    const entry = budgets.exceptions.find(one => path.endsWith(`/${one.file}`) && one.question === question.question);
    return entry?.reason;
}

/**
Splits the reasons of one question into flags, warnings and excepted lengths.

An exception covers a length past its limit, and nothing else. A question with two
answers that mean the same thing is still flagged.
*/
export function sortReasons(reasons, exception) {
    const isExcepted = reason => reason.pastLimit === true && exception !== undefined;
    return {
        flags: reasons.filter(reason => reason.level === 'flag'),
        warnings: reasons.filter(reason => reason.level === 'warning' && !isExcepted(reason)),
        excepted: reasons.filter(isExcepted),
    };
}
