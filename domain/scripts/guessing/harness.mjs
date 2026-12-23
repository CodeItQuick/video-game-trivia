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
What each strategy did on each question, in the order of the questions: true when it found the key, false
when it chose a wrong answer, and undefined when it made no choice.
*/
export function outcomesOf(strategies, questions, seed) {
    const blind = questions.map(question => blinded(question, seed));
    return strategies.map(strategy => ({
        strategy: strategy.name,
        outcomes: blind.map(({ answers, keyAt }) => {
            const at = guess(strategy, answers, seed);
            return at === undefined ? undefined : at === keyAt;
        }),
    }));
}

/**
The number of questions, of choices and of correct choices of each strategy. `positions` names the
questions to count.
*/
export function counted(all, positions) {
    return all.map(({ strategy, outcomes }) => {
        const chosen = positions.map(at => outcomes[at]).filter(one => one !== undefined);
        return { strategy, questions: positions.length, choices: chosen.length, correct: chosen.filter(Boolean).length };
    });
}

export const play = (strategies, questions, seed) => counted(outcomesOf(strategies, questions, seed), questions.keys().toArray());
