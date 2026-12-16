import { describe, expect, it } from 'vitest';
import { Question } from '../src/question.js';
import { questionKey } from '../src/question-key.js';

type Answers = [string, string, string, string, string, string];

const firstTesterAnswers: Answers = [
    'Add filters for every field in the data model to be safe',
    'Skip the ticket and pick a different one until it is clarified',
    'Ask the requester to name the fields before writing the logic',
    '',
    'Copy the filter setup from whichever page most resembles this one',
    '',
];

describe('questionKey', () => {
    // The key that server/src/question-key.js gave this question before QUIZ-883 moved it.
    it('gives the same key as the server function did for the same question', () => {
        const question = new Question("What's your first move?", firstTesterAnswers);

        const key = questionKey(question);

        expect(key).toBe('hHVSnlBQnwde');
    });

    it('gives a new key when one answer changes', () => {
        const changed: Answers = [...firstTesterAnswers];
        changed[2] = 'Ask the requester to name the fields first';

        const changedQuestion = new Question("What's your first move?", changed);

        const key = questionKey(changedQuestion);

        expect(key).not.toBe('hHVSnlBQnwde');
    });

    it('gives two keys to two questions that share a stem', () => {
        const first = new Question('Which one?', ['a', 'b', 'c', '', 'e', '']);
        const second = new Question('Which one?', ['v', 'w', 'x', '', 'z', '']);

        const firstKey = questionKey(first);
        const secondKey = questionKey(second);

        expect(firstKey).not.toBe(secondKey);
    });
});
