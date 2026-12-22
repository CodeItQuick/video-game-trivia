// QQ001: two answers are the same text. QUIZ-1215.
import { DISPLAYED } from '../../read-bank.mjs';

const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', e: 'An empty list' };

// A symbol such as `+` or `%`, a sign before a number and the point of a decimal change
// the meaning of an answer, so they stay.
const PUNCTUATION = /(?<!\d)[.,]|[.,](?!\d)|[;:!?'"‘’“”`()…–—]|-(?!\d)/g;

const plain = answer => answer.toLowerCase().replaceAll(PUNCTUATION, ' ').trim().replaceAll(/\s+/g, ' ');

function checkQuestion({ options }) {
    return DISPLAYED.flatMap((slot, index) => {
        const same = DISPLAYED.slice(0, index).find(other => plain(options[other]) === plain(options[slot]));
        return same ? { field: slot, message: `the answer '${options[slot]}' is the same as the answer ${same}, '${options[same]}'` } : [];
    });
}

export const rules = [{
    id: 'QQ001',
    title: 'Two answers are the same after capitals and punctuation are removed',
    passes: { ...base, c: 'A new value' },
    fails: { ...base, c: 'An old value.' },
    checkQuestion,
}];
