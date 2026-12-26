// QQ008: the length of the key shows which answer is correct. QUIZ-1215.
//
// It does not measure the short form, because one word more is a large part of an answer of
// two words. So the configuration names the formats to measure.
import { wordCount } from '../../question-text.mjs';
import { DISPLAYED } from '../../read-bank.mjs';

const FORMATS = new Set(['short', 'standard', 'scenario']);
const WRONG = DISPLAYED.filter(slot => slot !== 'c');

const base = {
    question: 'Why does the test fail only in the suite?',
    a: 'The runner starts the tests in a random order',
    b: 'The build server has less memory than your computer',
    e: 'The test framework has a defect in this version',
};

/**
The stated format. With none, a question is short form when each answer has few words, and standard if not.
*/
function formatOf({ format, options }, shortFormMaxAnswerWords) {
    if (FORMATS.has(format)) {return format;}
    return DISPLAYED.every(slot => wordCount(options[slot]) <= shortFormMaxAnswerWords) ? 'short' : 'standard';
}

/**
The length of the key against the average of the three wrong answers. The difference is a ratio, so it gets
harsh for short answers: two words more than an average of 7.7 is already 26%. Below `shortCutoff` the limit is wider.
*/
function keyLength(options, { threshold, shortThreshold, shortCutoff }) {
    const wrongAvg = WRONG.reduce((sum, slot) => sum + wordCount(options[slot]), 0) / WRONG.length;
    const keyWords = wordCount(options.c);
    const difference = wrongAvg === 0 ? 0 : (keyWords - wrongAvg) / wrongAvg;
    const limit = wrongAvg < shortCutoff ? shortThreshold : threshold;
    return { keyWords, wrongAvg, difference, limit, isOutlier: Math.abs(difference) >= limit };
}

function checkQuestion(question, { formats, shortFormMaxAnswerWords, ...limits }) {
    if (!formats.includes(formatOf(question, shortFormMaxAnswerWords))) {return [];}
    const { keyWords, wrongAvg, difference, limit, isOutlier } = keyLength(question.options, limits);
    const percent = Math.round(Math.abs(difference) * 100);
    const message = `the key has ${keyWords} words and the wrong answers have ${wrongAvg.toFixed(1)} on average, ${percent}% ${difference > 0 ? 'more' : 'less'} (limit ${Math.round(limit * 100)}%)`;
    return isOutlier ? [{ field: 'c', message }] : [];
}

export const rules = [{
    id: 'QQ008',
    title: 'The key is much longer or much shorter than the wrong answers',
    passes: { ...base, c: 'An earlier test left a row in the database' },
    fails: { ...base, c: 'An earlier test left a row in the database, and the query of this test then reads that row too' },
    checkQuestion,
}];
