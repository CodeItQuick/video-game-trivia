import { describe, expect, it } from 'vitest';
import { guess, play } from '../../scripts/guessing/harness.mjs';
import { placed } from '../../scripts/read-bank.mjs';

const pick = text => ({ name: `pick ${text}`, scoresOf: answers => answers.map(answer => Number(answer === text)) });
const same = { name: 'same', scoresOf: answers => answers.map(() => 1) };
const none = { name: 'none', scoresOf() {} };
const random = { ...same, name: 'random', isRandom: true };

const bankOf = count => placed('area-questions/rookie.ts', Array.from({ length: count }, (_, index) => ({
    question: `Question ${index}?`, a: 'wrong one', b: 'wrong two', c: 'key', e: 'wrong three',
})));

describe('the guess of a strategy', () => {
    const answers = ['one', 'two', 'three', 'four'];

    it('is the position of the highest score', () => {
        expect(guess(pick('three'), answers, 'seed')).toBe(2);
    });

    it.each([['has no score', none], ['gives each answer the same score', same]])('is no choice when the strategy %s', (_, strategy) => {
        expect(guess(strategy, answers, 'seed')).toBeUndefined();
    });

    it('breaks a tie with the seed, and not by position', () => {
        const twoTied = { name: 'two tied', scoresOf: () => [0, 1, 0, 1] };
        const chosen = Array.from({ length: 40 }, (_, seed) => guess(twoTied, answers, `seed-${seed}`));

        expect(new Set(chosen)).toEqual(new Set([1, 3]));
    });
});

describe('a run on questions', () => {
    it('counts the questions, the choices and the correct choices', () => {
        const results = play([pick('key'), pick('wrong one'), none], bankOf(5), 'seed');

        expect(results).toEqual([
            { strategy: 'pick key', questions: 5, choices: 5, correct: 5 },
            { strategy: 'pick wrong one', questions: 5, choices: 5, correct: 0 },
            { strategy: 'none', questions: 5, choices: 0, correct: 0 },
        ]);
    });

    it('gives a strategy the four texts and nothing else', () => {
        const received = [];
        const spy = { name: 'spy', scoresOf(...given) { received.push(given); } };

        play([spy], placed('area-questions/rookie.ts', [{ setup: 'The setup.', question: 'Which?', a: 'one', b: 'two', c: 'three', e: 'four', explanation: 'Because.' }]), 'seed');

        expect(received.map(given => given.map(answers => answers.toSorted((one, two) => one.localeCompare(two))))).toEqual([[['four', 'one', 'three', 'two']]]);
    });

    it('puts the key in each position about equally', () => {
        const first = { name: 'first position', scoresOf: () => [1, 0, 0, 0] };
        const [{ correct }] = play([first], bankOf(4000), 'seed');

        expect(correct).toBeGreaterThan(900);
        expect(correct).toBeLessThan(1100);
    });

    it('repeats a run with the same seed, and changes it with another seed', () => {
        const questions = bankOf(400);
        const once = play([random], questions, 'seed-1');

        expect(play([random], questions, 'seed-1')).toEqual(once);
        expect(play([random], questions, 'seed-2')).not.toEqual(once);
    });

    it('gives a question the same guess alone and in its bank', () => {
        const questions = bankOf(20);
        const [together] = play([random], questions, 'seed');
        const alone = questions.map(one => play([random], [one], 'seed')[0].correct);

        expect(alone.filter(Boolean)).toHaveLength(together.correct);
    });
});
