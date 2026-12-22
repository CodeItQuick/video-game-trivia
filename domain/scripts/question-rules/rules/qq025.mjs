// QQ025: an answer names the position of another answer. QUIZ-1215.
//
// The app shuffles the answers, so "the above" points to a different answer for each player.
import { DISPLAYED } from '../../read-bank.mjs';

const base = { question: 'What does the cache return first?', a: 'An old value', b: 'An error', e: 'An empty list' };

function checkQuestion({ options }, { patterns }) {
    const references = patterns.map(pattern => new RegExp(pattern, 'i'));
    const slots = DISPLAYED.filter(slot => references.some(reference => reference.test(options[slot])));
    return slots.map(slot => ({ field: slot, message: `the answer '${options[slot]}' names the position of another answer` }));
}

export const rules = [{
    id: 'QQ025',
    title: 'An answer names the position of another answer',
    passes: { ...base, c: 'A new value' },
    fails: { ...base, c: 'Both of the above' },
    checkQuestion,
}];
