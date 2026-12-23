// QQ005, QQ006 and QQ007: the words or the punctuation of the answers show the key. QUIZ-1217.
//
// Each entry of the two word lists is the source of a regular expression, because a word
// such as "most" is a qualifier in "Most teams" and not in "the most teams".
import { DISPLAYED } from '../../read-bank.mjs';

const WRONG = DISPLAYED.filter(slot => slot !== 'c');
const base = { question: 'What happens to the errors after the change?', a: 'They get worse', b: 'They stop', e: 'They stay the same' };

const matches = (answer, pattern) => answer.match(pattern) ?? [];

export const qualifiersIn = (answer, { qualifiers }) => matches(answer, new RegExp(String.raw`\b(?:${qualifiers.join('|')})(?!\w)`, 'gi'));

// "Almost all" and "not always" are moderate, so a softener removes the absolute sense.
export const absolutesIn = (answer, { absolutes, softeners }) =>
    matches(answer, new RegExp(String.raw`(?<!\b(?:${softeners.join('|')}) )\b(?:${absolutes.join('|')})(?!\w)`, 'gi'));

const quoted = words => words.map(word => `'${word}'`).join(', ');

function onlyQualifiedKey({ options }, settings) {
    const inKey = qualifiersIn(options.c, settings);
    const isOnly = inKey.length > 0 && WRONG.every(slot => qualifiersIn(options[slot], settings).length === 0);
    return isOnly ? [{ field: 'c', message: `the key '${options.c}' is the only answer with a qualifier: ${quoted(inKey)}` }] : [];
}

function onlyModerateKey({ options }, settings) {
    const inWrong = WRONG.map(slot => absolutesIn(options[slot], settings));
    if (absolutesIn(options.c, settings).length > 0 || inWrong.some(words => words.length === 0)) {return [];}
    const words = WRONG.map((slot, index) => `${slot} ${quoted(inWrong[index])}`).join('; ');
    return [{ field: 'c', message: `the key '${options.c}' is the only answer with no absolute word (${words})` }];
}

function onlyPunctuatedKey({ options }, { marks }) {
    const names = Object.keys(marks).filter(name => {
        const mark = new RegExp(marks[name]);
        return mark.test(options.c) && WRONG.every(slot => !mark.test(options[slot]));
    });
    return names.map(name => ({ field: 'c', message: `the key '${options.c}' is the only answer with a ${name}` }));
}

function rate(answers, wordsIn, settings) {
    const count = answers.filter(answer => wordsIn(answer, settings).length > 0).length;
    const percent = answers.length === 0 ? 0 : (100 * count) / answers.length;
    return `${percent.toFixed(1)}% (${count} of ${answers.length})`;
}

const reportOf = (name, wordsIn) => (questions, settings) => ({
    [`keys with ${name}`]: rate(questions.map(({ options }) => options.c), wordsIn, settings),
    [`distractors with ${name}`]: rate(questions.flatMap(({ options }) => WRONG.map(slot => options[slot])), wordsIn, settings),
});

export const rules = [
    {
        id: 'QQ005',
        title: 'The key is the only answer with a qualifier, an exception or a statement of uncertainty',
        passes: { ...base, c: 'They become fewer' },
        fails: { ...base, c: 'They usually become fewer' },
        checkQuestion: onlyQualifiedKey,
        report: reportOf('a qualifier', qualifiersIn),
    },
    {
        id: 'QQ006',
        title: 'Each wrong answer holds an absolute word, and the key holds none',
        passes: { ...base, c: 'They become fewer' },
        fails: { ...base, a: 'All of them stay', b: 'None of them stay', c: 'They become fewer', e: 'They never change' },
        checkQuestion: onlyModerateKey,
        report: reportOf('an absolute word', absolutesIn),
    },
    {
        id: 'QQ007',
        title: 'The key is the only answer with a given punctuation mark',
        passes: { ...base, c: 'They become fewer and smaller' },
        fails: { ...base, c: 'They become fewer; they become smaller' },
        checkQuestion: onlyPunctuatedKey,
    },
];
