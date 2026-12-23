// Plays a strategy on questions, and counts how often it finds the key. QUIZ-1229.
//
// `blinded` gives the four answers in a random order, and it is the only place that knows
// where the key went. `guess` never gets the key, a slot name or any other text.
import { hash } from 'node:crypto';
import { DISPLAYED, wordsOf } from '../read-bank.mjs';

/**
A number from 0 to 1 that depends on its words only. So a question gives the same guess
alone, in its bank and in all banks.
*/
const drawn = (...words) => Number.parseInt(hash('sha256', JSON.stringify(words), 'hex').slice(0, 12), 16) / 2 ** 48;

function blinded(question, seed) {
    const identity = wordsOf(question.raw);
    const order = DISPLAYED.toSorted((one, two) => drawn(seed, identity, one) - drawn(seed, identity, two));
    return { answers: order.map(slot => question.options[slot]), keyAt: order.indexOf('c') };
}

/**
The position that a strategy chooses, or undefined when it makes no choice: it has no score, or
each answer has the same score.
*/
export function guess(strategy, answers, seed) {
    const scores = strategy.scoresOf(answers);
    if (!scores) {return;}
    const highest = Math.max(...scores);
    const tied = scores.keys().filter(at => scores[at] === highest).toArray();
    if (tied.length === answers.length && !strategy.isRandom) {return;}
    return tied[Math.floor(drawn(seed, strategy.name, answers) * tied.length)];
}

/**
The number of questions, of choices and of correct choices of each strategy.
*/
export function play(strategies, questions, seed) {
    const blind = questions.map(question => blinded(question, seed));
    return strategies.map(strategy => {
        const guesses = blind.map(({ answers, keyAt }) => ({ at: guess(strategy, answers, seed), keyAt }));
        const choices = guesses.filter(({ at }) => at !== undefined);
        return { strategy: strategy.name, questions: questions.length, choices: choices.length, correct: choices.filter(({ at, keyAt }) => at === keyAt).length };
    });
}
