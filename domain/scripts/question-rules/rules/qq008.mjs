// QQ008: the length of the key shows which answer is correct. QUIZ-1215.
//
// The measure is the one of answer-length-stats.mjs. The skill does not apply it to the
// short form, because one word more is a large part of an answer of two words. So the
// configuration names the formats to measure.
import { keyLength } from '../../../../.claude/skills/sharpening-quiz-questions/scripts/answer-length-stats.mjs';
import { formatOf, loadBudgets } from '../../../../.claude/skills/sharpening-quiz-questions/scripts/word-budgets.mjs';

const budgets = loadBudgets();
const base = {
    question: 'Why does the test fail only in the suite?',
    a: 'The runner starts the tests in a random order',
    b: 'The build server has less memory than your computer',
    e: 'The test framework has a defect in this version',
};

function checkQuestion(question, { formats, ...limits }) {
    if (!formats.includes(formatOf(question, budgets))) {return [];}
    const { len, wrongAvg, dev, limit, isOutlier } = keyLength(question.options, limits);
    const percent = Math.round(Math.abs(dev) * 100);
    const message = `the key has ${len} words and the wrong answers have ${wrongAvg.toFixed(1)} on average, ${percent}% ${dev > 0 ? 'more' : 'less'} (limit ${Math.round(limit * 100)}%)`;
    return isOutlier ? [{ field: 'c', message }] : [];
}

export const rules = [{
    id: 'QQ008',
    title: 'The key is much longer or much shorter than the wrong answers',
    passes: { ...base, c: 'An earlier test left a row in the database' },
    fails: { ...base, c: 'An earlier test left a row in the database, and the query of this test then reads that row too' },
    checkQuestion,
}];
