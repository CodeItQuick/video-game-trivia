// QQ032: an explanation points to an answer that the player cannot find. QUIZ-1278.
//
// The app shuffles the answers and shows no letter, so "option b" points to a different answer
// for each player. "The near miss" was the name of the answer in the slot `d`, and the app
// removed the slots `d` and `f`.
import { sentencesOf } from '../../../../.claude/skills/sharpening-quiz-questions/scripts/stem-stats.mjs';
import { DISPLAYED } from '../../read-bank.mjs';

const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', c: 'A new value', e: 'An empty list' };

const END = String.raw`(?![\w'’-])`;
// "It answers a question" and "the choice a team makes" hold an article and no letter.
const LETTER = new RegExp([
    String.raw`(?:\boptions? \(?[a-f]|\b(?:answers?|choices?) \(?(?:[b-f]|a(?=\)|[.,;:]|$| (?:and|or) [b-f]\b| (?:is|was|does|has)\b)))${END}`,
    String.raw`(?:(?:, [a-f]${END})*,? (?:and|or) [a-f]${END})?\)?`,
    // A call such as `f(b)` has a letter before the bracket.
    String.raw`|(?<!\w)\([a-f]\)`,
].join(''), 'gi');
// "(a) it reads and (b) it writes" is a list, and "(a) and (b) are old" is not.
const LIST = /(?<!\w)\(a\) (?!(?:and|or|is|was|does|has)\b)\w.*(?<!\w)\(b\) (?!(?:is|are|was|were|does|do|has|have)\b)\w/i;
// The term of security and retrieval is "a near miss", "near misses" or "near-miss clones".
const REMOVED = /\bthe near miss\b/gi;

const lettersOf = phrase => phrase.toLowerCase().match(/\b[a-f]\b/g) ?? [];

function letterMessage(phrase) {
    const removed = lettersOf(phrase).filter(letter => !DISPLAYED.includes(letter));
    const missing = removed.length > 0 ? `, and the question has no answer ${removed.join(' or ')}` : '';
    return `'${phrase}' names an answer by its letter${missing}`;
}

/**
A phrase that the question or an answer also holds is a term of the question, such as the
option b of a command.
*/
function checkQuestion({ setup, question, options, explanation }) {
    const shown = [setup, question, ...DISPLAYED.map(slot => options[slot])].join('\n');
    const isShown = phrase => new RegExp(String.raw`(?<!\w)${RegExp.escape(phrase)}(?!\w)`, 'i').test(shown);
    const messagesOf = (sentence, pattern, messageOf) => (sentence.match(pattern) ?? [])
        .filter(phrase => !isShown(phrase) && !(LIST.test(sentence) && /^\([a-f]\)$/i.test(phrase)))
        .map(phrase => ({ field: 'explanation', message: `${messageOf(phrase)} in '${sentence}'` }));
    return sentencesOf(explanation).flatMap(sentence => [
        ...messagesOf(sentence, LETTER, letterMessage),
        ...messagesOf(sentence, REMOVED, phrase => `'${phrase}' speaks of an answer that the question does not have`),
    ]);
}

export const rules = [{
    id: 'QQ032',
    title: 'An explanation names an answer by its letter, or speaks of an answer that the question does not have',
    passes: { ...base, explanation: 'The cache is new. The error is the answer of an old version.' },
    fails: { ...base, explanation: 'The cache is new. Option b is the answer of an old version.' },
    checkQuestion,
}];
