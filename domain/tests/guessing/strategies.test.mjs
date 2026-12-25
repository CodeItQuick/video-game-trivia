import { describe, expect, it } from 'vitest';
import { strategies } from '../../scripts/guessing/strategies.mjs';

const scoresOf = (name, answers) => strategies.find(one => one.name === name).scoresOf(answers);

describe('the fifteen strategies', () => {
    it('has the strategies of the two tickets', () => {
        expect(strategies.map(one => one.name)).toEqual([
            'longest', 'shortest', 'most qualified', 'least absolute', 'most complete grammar', 'most technical terms', 'most punctuation',
            'unique exception', 'most specific', 'most moderate number', 'most similar', 'most different', 'generic advice', 'most careful', 'random',
        ]);
    });

    it.each([
        ['longest', ['one', 'three', 'four', 'to'], [3, 5, 4, 2]],
        ['shortest', ['one', 'three', 'four', 'to'], [-3, -5, -4, -2]],
        ['most qualified', ['It stops', 'It usually stops', 'It often stops, but slowly', 'It fails'], [0, 1, 2, 0]],
        ['least absolute', ['It never stops', 'It stops', 'All of them always stop', 'It fails'], [-1, 0, -2, 0]],
        ['most complete grammar', ['Fast retries', 'The retries are fast', 'The retries are fast because the queue is short', 'Retries'], [0, 2, 3, 0]],
        ['most technical terms', ['The team', 'A mutex', 'A mutex and a semaphore', 'The code'], [0, 1, 2, 0]],
        ['most punctuation', ['One, two; three', 'Well-known v1.2 names', 'Yes.', 'No'], [2, 0, 1, 0]],
        ['most specific', ['A cache', 'A Redis cache', 'A Redis cache of 512 pages', 'The `ttl` value'], [0, 1, 2, 1]],
    ])('scores "%s"', (name, answers, expected) => {
        expect(scoresOf(name, answers)).toEqual(expected);
    });
});

describe('generic advice', () => {
    it.each([
        ['a test', 'Add more tests before the release'],
        ['a check of a thing', 'Read the photo, and confirm that all amounts are correct'],
        ['an expert', 'Ask a senior engineer'],
        ['a review', 'A manual review'],
    ])('chooses the answer with %s', (_, answer) => {
        expect(scoresOf('generic advice', ['Restart the server', answer, 'Drop the table', 'Raise the limit'])).toEqual([0, 1, 0, 0]);
    });

    it.each([
        ['only names a test', 'Test names'],
        ['advises against a test', 'Run fewer tests'],
        ['asks no person', 'Ask the server for the address'],
    ])('gives no score to an answer that %s', (_, answer) => {
        expect(scoresOf('generic advice', ['Restart the server', answer, 'Drop the table', 'Raise the limit'])).toEqual([0, 0, 0, 0]);
    });
});

describe('unique exception', () => {
    it('scores the only answer with an exception', () => {
        expect(scoresOf('unique exception', ['Yes', 'Yes, unless it is full', 'No', 'Later'])).toEqual([0, 1, 0, 0]);
    });

    it.each([
        ['no answer has one', ['Yes', 'Maybe', 'No', 'Later']],
        ['two answers have one', ['Yes, unless it is full', 'Only if it is empty', 'No', 'Later']],
    ])('gives no score when %s', (_, answers) => {
        expect(scoresOf('unique exception', answers)).toBeUndefined();
    });
});

describe('most moderate number', () => {
    it('gives the two middle numbers the highest score', () => {
        expect(scoresOf('most moderate number', ['90 percent', '10 percent', '50 percent', '30 percent'])).toEqual([-3, -3, -1, -1]);
    });

    it.each([
        ['an answer holds no number', ['90 percent', '10 percent', '50 percent', 'None of them']],
        ['the units differ', ['90 percent', '10 percent', '50 percent', '30 minutes']],
    ])('gives no score when %s', (_, answers) => {
        expect(scoresOf('most moderate number', answers)).toBeUndefined();
    });
});

describe('the words that the answers share', () => {
    const answers = ['restart server', 'restart client', 'restart server client', 'drop table'];

    it('gives the highest score of "most similar" to the answer that shares the most', () => {
        const scores = scoresOf('most similar', answers);

        expect(scores.indexOf(Math.max(...scores))).toBe(2);
    });

    it('gives the highest score of "most different" to the answer that shares nothing', () => {
        const scores = scoresOf('most different', answers);

        expect(scores.indexOf(Math.max(...scores))).toBe(3);
    });
});
