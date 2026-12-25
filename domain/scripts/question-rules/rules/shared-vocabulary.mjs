// QQ009: the words of the question show which answer is correct. QUIZ-1218.
//
// A rare word is a word that is in no list of the configuration. `commonWords` holds the general
// words of software work that many banks use, such as "test" and "team". The lists are fixed text
// and not a count of the banks, so the result of a question does not depend on other questions.
import { DISPLAYED } from '../../read-bank.mjs';

const WRONG = DISPLAYED.filter(slot => slot !== 'c');
const base = {
    setup: 'You compress an open model to a lower precision, and you plan a check for hidden backdoors.',
    question: 'Which copy must the backdoor check run on?',
    a: 'The original weights',
    b: 'The training dataset',
    e: 'Any available version',
};

/**
The form in which two words are compared: "cache", "cached", "caches" and "caching" give "cach".
It knows endings and not meanings. It misses "failure" against "fail" and "write" against "wrote",
and it joins some different words, such as "string" and "str".
*/
export const stem = word => word.length < 4 ? word : word
    .replace(/ie[sd]$/, 'y')
    .replace(/(?<!s)s$/, '')
    .replace(/(?<=..)(?:ing|ed)$/, '')
    .replace(/e$/, '')
    .replace(/(.)\1$/, '$1');

export const wordsOf = text => text.toLowerCase().replaceAll('’', "'").replaceAll(/'s\b/g, '')
    .match(/(?:[\p{L}\p{N}']|(?<=\d)\.(?=\d))+/gu) ?? [];

// One set for each list, because the runner gives the same list for each of 11,000 questions.
const setOfList = new WeakMap();
function stemsOf(list) {
    if (!setOfList.has(list)) {setOfList.set(list, new Set(list.map(word => stem(word))));}
    return setOfList.get(list);
}

/**
The content words of a text, and each pair of content words that stand together in one part
of a sentence. Both map the compared form to the words of the text, for the message. `last` is
the last word, when it is a content word.
*/
function vocabulary(text, { stopWords }) {
    const stops = stemsOf(stopWords);
    const words = new Map();
    const phrases = new Map();
    let previous;
    for (const part of text.split(/[.,;:?!()"“”]\s|\n/)) {
        previous = undefined; // A phrase does not continue into the next part.
        for (const word of wordsOf(part)) {
            const form = stem(word);
            // A word that keeps its apostrophe is a contraction, such as "don't".
            const isContent = !stops.has(form) && !word.includes("'");
            if (isContent) {words.set(form, word);}
            if (isContent && previous) {phrases.set(`${stem(previous)} ${form}`, `${previous} ${word}`);}
            previous = isContent ? word : undefined;
        }
    }
    return { words, phrases, last: previous };
}

/**
The vocabulary of the setup with the question, and of each answer. `shared` holds the words of
an answer that the question also has, and `percent` is their part of the words of the answer.
*/
function overlapOf({ setup, question, options }, settings) {
    // The language after a fence is not a word that the player reads. QUIZ-1344.
    const shownSetup = setup.replaceAll(/^```.*$/gm, '');
    const asked = vocabulary(`${shownSetup}\n${question}`, settings);
    const answers = Object.fromEntries(DISPLAYED.map(slot => {
        const { words, phrases, last } = vocabulary(options[slot], settings);
        const shared = words.keys().filter(form => asked.words.has(form)).toArray();
        return [slot, { words, phrases, last, shared, percent: Math.round(100 * shared.length / Math.max(words.size, 1)) }];
    }));
    return { asked, answers };
}

// The words that the question shares with the key and with no wrong answer.
const onlyInKey = ({ answers }) => answers.c.shared.filter(form => WRONG.every(slot => !answers[slot].words.has(form)));

function restatement({ answers }, { restatement: limits }) {
    const { words, percent } = answers.c;
    const highest = Math.max(...WRONG.map(slot => answers[slot].percent));
    const isRestated = onlyInKey({ answers }).length > 0 && words.size >= limits.minimumWords && percent >= limits.minimumPercent && percent - highest >= limits.minimumLead;
    return isRestated ? `the key restates the question: ${percent}% of its words are in the setup or the question, and at most ${highest}% of a wrong answer` : undefined;
}

/**
A wrong answer with a word of the question that the key does not have attracts a guess too, so
then the key does not stand out. This is the usual case of a question that names two choices.
A common word such as "team" attracts nobody.
*/
function attractsToWrong({ answers }, { commonWords }) {
    const common = stemsOf(commonWords);
    return WRONG.some(slot => answers[slot].shared.some(form => !answers.c.words.has(form) && !common.has(form)));
}

/**
A word or a phrase that only the question and the key have.
*/
function repetition({ asked, answers }, { commonWords }) {
    const common = stemsOf(commonWords);
    const { words, phrases } = answers.c;
    const sharedPhrases = phrases.keys().filter(form => asked.phrases.has(form) && WRONG.every(slot => !answers[slot].phrases.has(form))).toArray();
    const inPhrase = new Set(sharedPhrases.flatMap(form => form.split(' ')));
    const rare = onlyInKey({ answers }).filter(form => !common.has(form) && !inPhrase.has(form));
    const found = [...sharedPhrases.map(form => phrases.get(form)), ...rare.map(form => words.get(form))];
    return found.length > 0 ? `only the key repeats '${found.join("', '")}' from the setup or the question` : undefined;
}

/**
The three wrong answers end with one word, and the key does not have it. A script cannot know that
two terms name one thing, so a different term in another position gets no issue.
*/
function oddTerm({ answers }) {
    const [word, ...others] = WRONG.map(slot => answers[slot].last);
    const isOdd = word && others.every(other => other && stem(other) === stem(word)) && !answers.c.words.has(stem(word));
    return isOdd ? `the three wrong answers end with '${word}', and the key does not have this word` : undefined;
}

function checkQuestion(question, settings) {
    const overlap = overlapOf(question, settings);
    // A key that restates the question also repeats its words, so one issue is enough for both.
    const echo = attractsToWrong(overlap, settings) ? undefined : restatement(overlap, settings) ?? repetition(overlap, settings);
    const messages = [echo, oddTerm(overlap)];
    return messages.filter(Boolean).map(message => ({ field: 'c', message }));
}

const average = numbers => `${Math.round(numbers.reduce((sum, one) => sum + one, 0) / numbers.length)}%`;

/**
For one question, the shared words of each answer. For more, the average of each bank.
*/
function report(questions, settings) {
    if (questions.length === 1) {
        const { answers } = overlapOf(questions[0], settings);
        return Object.fromEntries(DISPLAYED.map(slot => {
            const { words, shared, percent } = answers[slot];
            const list = shared.map(form => words.get(form)).join(', ') || 'none';
            return [slot === 'c' ? 'c, the key' : slot, `${percent}% of the words are in the setup or the question (${list})`];
        }));
    }
    const banks = Map.groupBy(questions, one => one.bank);
    return Object.fromEntries([...banks].map(([bank, all]) => {
        const overlaps = all.map(one => overlapOf(one, settings).answers);
        const key = average(overlaps.map(answers => answers.c.percent));
        const wrong = average(overlaps.flatMap(answers => WRONG.map(slot => answers[slot].percent)));
        return [bank, `the key shares ${key} of its words with the setup and the question, a wrong answer ${wrong}`];
    }));
}

export const rules = [{
    id: 'QQ009',
    title: 'The key repeats the words of the question, or stands apart from three equal terms',
    passes: { ...base, c: 'The deployed file' },
    fails: { ...base, c: 'The compressed file' },
    checkQuestion,
    report,
}];
