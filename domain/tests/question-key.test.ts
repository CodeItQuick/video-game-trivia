import { describe, expect, it } from 'vitest';
import { Question } from '../src/question.js';
import { questionKey, textKey } from '../src/question-key.js';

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

    // ADR 0006. A cosmetic edit keeps the key of the old words in an id.
    it('gives the id as the key of a reworded question that carries one', () => {
        const reworded: Answers = [...firstTesterAnswers];
        reworded[2] = 'Ask the requester to name the fields first';
        const question = new Question("What's your first move?", reworded, 100, [], '', [], '', 'hHVSnlBQnwde');

        const key = questionKey(question);

        expect(key).toBe('hHVSnlBQnwde');
    });

    it('gives the key of the text to a question with an empty id', () => {
        const question = new Question("What's your first move?", firstTesterAnswers, 100, [], '', [], '', '');

        const key = questionKey(question);

        expect(key).toBe('hHVSnlBQnwde');
    });

    // A caller in the server can hold a question that came before the id.
    it('gives the key of the text to an object with no id function', () => {
        const answers = ['a', 'b', 'c', '', 'e', ''];
        const plain = { message: () => 'Which one?', answer: (slot: number) => answers[slot] };

        const key = questionKey(plain);

        expect(key).toBe('OeEdsz2vfPkU');
    });
});

describe('textKey', () => {
    it('gives the hash of the text with no regard for an id', () => {
        const question = new Question("What's your first move?", firstTesterAnswers, 100, [], '', [], '', 'pinned');

        const key = textKey(question);

        expect(key).toBe('hHVSnlBQnwde');
    });
});
