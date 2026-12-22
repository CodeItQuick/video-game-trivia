// The word budgets of the three question formats, read from word-budgets.json.
// QUIZ-1203. question-friction.mjs and short-form-stats.mjs both read the budgets
// through this module, so that neither script holds a number of its own.
//
// A reason has a level. A `warning` is a value past a recommended budget, and it
// does not fail a command. A `flag` is a value past a maximum. A flag fails the
// command unless word-budgets.json records an exception for the question.

import { readFileSync } from 'node:fs';

const CONFIG = new URL('./word-budgets.json', import.meta.url);

export const DISPLAYED = ['a', 'b', 'c', 'e'];

const FORMAT_NAMES = { short: 'short form', standard: 'standard', scenario: 'scenario' };
const REVIEW = 'review it, or record an exception in word-budgets.json';

export function loadBudgets(path = CONFIG) {
    return JSON.parse(readFileSync(path, 'utf8'));
}

export function wordCount(text) {
    return text.split(/\s+/).filter(Boolean).length;
}

function displayedAnswers(question) {
    return DISPLAYED.filter(letter => question.options[letter] !== undefined);
}

/**
The format that a question is measured as.

A stated format wins. With none, a question is short form when each displayed
answer has few words, and standard if not. An unknown stated format is measured
as if none was stated, and `formatReasons` flags it.
*/
export function formatOf(question, budgets) {
    if (budgets.formats[question.format]) return question.format;
    const limit = budgets.undeclared.shortFormMaxAnswerWords;
    const isShort = displayedAnswers(question).every(letter => wordCount(question.options[letter]) <= limit);
    return isShort ? 'short' : 'standard';
}

export function formatReasons(question, budgets) {
    if (!question.format || budgets.formats[question.format]) return [];
    const known = Object.keys(budgets.formats).join(', ');
    return [{ level: 'flag', text: `unknown format '${question.format}' (use one of ${known})` }];
}

/** One value against a recommended budget and a maximum. */
function overBudget(label, value, budget, format) {
    const name = FORMAT_NAMES[format];
    if (value > budget.max) {
        return [{ level: 'flag', budget: true, text: `${label} is ${value}w (maximum ${budget.max} for ${name}): ${REVIEW}` }];
    }
    if (value > budget.recommended) {
        return [{ level: 'warning', budget: true, text: `${label} is ${value}w (recommended ${budget.recommended} for ${name})` }];
    }
    return [];
}

export function setupReasons(question, budgets) {
    const format = formatOf(question, budgets);
    return overBudget('setup', wordCount(question.setup ?? ''), budgets.formats[format].setupWords, format);
}

/** The setup, the question and the four displayed answers. Nothing else is counted. */
export function totalWords(question) {
    const answers = displayedAnswers(question).reduce((sum, letter) => sum + wordCount(question.options[letter]), 0);
    return wordCount(question.setup ?? '') + wordCount(question.question) + answers;
}

export function totalReasons(question, budgets) {
    const format = formatOf(question, budgets);
    return overBudget('setup, question and answers together', totalWords(question), budgets.formats[format].totalWords, format);
}

export function answerReasons(question, budgets) {
    const format = formatOf(question, budgets);
    const budget = budgets.formats[format].answerWords;
    const name = FORMAT_NAMES[format];
    const counted = displayedAnswers(question).map(letter => ({ letter, words: wordCount(question.options[letter]) }));

    const reasons = [];
    const tooLong = counted.filter(answer => answer.words > budget.max);
    if (tooLong.length) {
        const list = tooLong.map(answer => `${answer.letter} (${answer.words}w)`).join(', ');
        reasons.push({ level: 'flag', budget: true, text: `over ${budget.max} words for ${name}: ${list}: ${REVIEW}` });
    }
    const outside = counted.filter(answer =>
        answer.words <= budget.max && (answer.words > budget.recommendedMax || answer.words < budget.recommendedMin));
    if (outside.length) {
        const list = outside.map(answer => `${answer.letter} (${answer.words}w)`).join(', ');
        reasons.push({
            level: 'warning',
            budget: true,
            text: `outside the recommended ${budget.recommendedMin} to ${budget.recommendedMax} words for ${name}: ${list}`,
        });
    }
    return reasons;
}

/** The recorded reason, when word-budgets.json holds an exception for this question. */
export function exceptionFor(file, question, budgets) {
    const path = file.replaceAll('\\', '/');
    const entry = budgets.exceptions.find(one => path.endsWith(one.file) && one.question === question.question);
    return entry?.reason;
}

/**
Splits the reasons of one question into flags, warnings and excepted flags.

An exception covers a flag past a maximum, and no other flag. A question with two
answers that mean the same thing is still flagged.
*/
export function sortReasons(reasons, exception) {
    const isExcepted = reason => reason.level === 'flag' && reason.budget === true && exception !== undefined;
    return {
        flags: reasons.filter(reason => reason.level === 'flag' && !isExcepted(reason)),
        warnings: reasons.filter(reason => reason.level === 'warning'),
        excepted: reasons.filter(isExcepted),
    };
}
