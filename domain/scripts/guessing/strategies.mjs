// The fifteen strategies of a person who guesses from the answers alone. QUIZ-1229 and QUIZ-1343.
//
// A strategy gets the texts of the four answers, and nothing else. It gives one score for
// each answer, and the guess is the answer with the highest score. It gives no score when the
// answers do not show the form that it looks for, and then it makes no choice. The harness
// breaks a tie, so no strategy knows a position.
//
// A script decides each strategy but one: fresh agents decide "most careful", and careful.mjs says how.
// Each measure of a script reads the form of a text and not its meaning. "Technical" is a word that is in
// no list of common words, and "complete" is a subject, a finite verb and a connector.
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import { quantitiesOf } from '../question-rules/rules/numeric-answers.mjs';
import { absolutesIn, qualifiersIn } from '../question-rules/rules/qualified-key.mjs';
import { stem, wordsOf } from '../question-rules/rules/shared-vocabulary.mjs';
import { carefulStrategy } from './careful.mjs';

const settingsAt = place => JSON.parse(readFileSync(new URL(place, import.meta.url), 'utf8'));
const settingsOfRule = name => settingsAt(`../question-rules/rules/${name}.json`).settings;

const lists = settingsAt('strategies.json');
const vocabulary = settingsOfRule('shared-vocabulary');
const qualified = settingsOfRule('qualified-key');
const numeric = settingsOfRule('numeric-answers');

const generalWords = new Set([...vocabulary.stopWords, ...vocabulary.commonWords].map(word => stem(word)));
const exception = new RegExp(String.raw`\b(?:${lists.exceptions.join('|')})\b`, 'i');

const anyOf = words => String.raw`\b(?:${words.join('|')})\b`;
const { checks, checked, actions, controls, asks, people, reviewers, reviews, refusals } = lists.advice;
// "Review it", "add more tests", "ask a senior engineer" and "a manual review". A topic, such as "Test names", is no advice.
const advice = new RegExp([
    String.raw`(?:^|[,.;:]\s+|\b(?:and|then|first)\s+)${anyOf(checks)}\s+${anyOf(checked)}`,
    String.raw`${anyOf(actions)}(?:\s+[^\s,.;]+){0,3}?\s+${anyOf(controls)}`,
    String.raw`${anyOf(asks)}(?:\s+[^\s,.;]+){0,3}?\s+${anyOf(people)}`,
    String.raw`${anyOf(reviewers)}\s+${anyOf(reviews)}`,
].join('|'), 'i');
const refusal = new RegExp(anyOf(refusals), 'i');

const lengthOf = answer => answer.trim().length;
const sum = numbers => numbers.reduce((total, one) => total + one, 0);
const countOf = (answer, pattern) => (answer.match(pattern) ?? []).length;

const technicalTerms = answer => new Set(wordsOf(answer).map(word => stem(word)).filter(form => !generalWords.has(form))).size;

function completeness(answer) {
    const words = answer.toLowerCase().match(/[\p{L}'’]+/gu)?.map(word => word.replace('’', "'")) ?? [];
    const parts = [
        lists.subjects.includes(words[0]),
        words.some(word => lists.finiteVerbs.includes(word)),
        words.slice(1).some(word => lists.connectors.includes(word)),
    ];
    return parts.filter(Boolean).length;
}

// A number, a name such as "Redis" after the first word, an abbreviation, and a piece of code.
const details = answer => countOf(answer, /\d+(?:[.,]\d+)*/g) + countOf(answer, /(?<=\s)\p{Lu}[\p{L}\d]*/gu) + countOf(answer, /^\p{Lu}{2,}\b/gu) + countOf(answer, /`[^`]+`/g);

/**
The scores for the number in the middle. The two middle numbers of four are a tie. It needs
one number in each answer, in one unit.
*/
function moderateNumbers(answers) {
    const all = answers.map(answer => quantitiesOf(answer, numeric));
    const isOneScale = all.every(one => one.length === 1 && one[0].unit === all[0][0]?.unit);
    if (!isOneScale) {return;}
    const middles = all.map(([{ low, high }]) => {
        const ends = [low, high].filter(end => Number.isFinite(end));
        return sum(ends) / ends.length;
    });
    return middles.map(number => -Math.abs(middles.filter(one => one < number).length - middles.filter(one => one > number).length));
}

/**
The mean part of the words that an answer shares with each other answer.
*/
function similarities(answers) {
    const words = answers.map(answer => new Set(wordsOf(answer).map(word => stem(word))));
    return words.map(mine => sum(words.filter(other => other !== mine).map(other => mine.intersection(other).size / Math.max(mine.union(other).size, 1))));
}

const each = measure => answers => answers.map(answer => measure(answer));
const negative = scoresOf => answers => scoresOf(answers).map(score => 0 - score);

function uniqueException(answers) {
    const scores = answers.map(answer => Number(exception.test(answer)));
    return sum(scores) === 1 ? scores : undefined;
}

export const strategies = [
    { name: 'longest', scoresOf: each(lengthOf) },
    { name: 'shortest', scoresOf: negative(each(lengthOf)) },
    { name: 'most qualified', scoresOf: each(answer => qualifiersIn(answer, qualified).length) },
    { name: 'least absolute', scoresOf: negative(each(answer => absolutesIn(answer, qualified).length)) },
    { name: 'most complete grammar', scoresOf: each(completeness) },
    { name: 'most technical terms', scoresOf: each(technicalTerms) },
    { name: 'most punctuation', scoresOf: each(answer => countOf(answer, /(?<![\p{L}\d])[^\p{L}\d\s]|[^\p{L}\d\s](?![\p{L}\d])/gu)) },
    { name: 'unique exception', scoresOf: uniqueException },
    { name: 'most specific', scoresOf: each(details) },
    { name: 'most moderate number', scoresOf: moderateNumbers },
    { name: 'most similar', scoresOf: similarities },
    { name: 'most different', scoresOf: negative(similarities) },
    { name: 'generic advice', scoresOf: each(answer => Number(advice.test(answer) && !refusal.test(answer))) },
    carefulStrategy(settingsAt('careful-choices.json')),
    { name: 'random', scoresOf: answers => answers.map(() => 0), isRandom: true },
];
