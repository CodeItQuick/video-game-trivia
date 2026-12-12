import { describe, expect, it } from 'vitest';
import { sentencesOf } from '../src/lessons/lesson-text.js';

describe('sentencesOf', () => {
    it('ends a sentence after four closing marks', () => {
        const sentences = sentencesOf('He said "(yes.)))" Then he left.');

        expect(sentences).toEqual(['He said "(yes.)))"', 'Then he left.']);
    });

    it('does not end a sentence after five closing marks', () => {
        const sentences = sentencesOf('He said "(yes.))))" Then he left.');

        expect(sentences).toEqual(['He said "(yes.))))" Then he left.']);
    });
});
