import { describe, expect, it } from 'vitest';
import { firstTries } from '../src/answer-history';
import { answer } from './support/answers';

describe('firstTries', () => {
    it('keeps the first answer to each question, and leaves out a repeat', () => {
        const events = [
            answer({ sessionId: 'first', questionKey: 'a' }),
            answer({ sessionId: 'second', questionKey: 'b' }),
            answer({ sessionId: 'third', questionKey: 'a', source: 'practice' }),
        ];

        const tries = firstTries(events);
        expect(tries.map(event => event.sessionId)).toEqual(['first', 'second']);
    });

    it('finds no first try of a question that was answered before the history began', () => {
        const events = [answer({ source: 'earlier' }), answer({ sessionId: 'later' })];

        const tries = firstTries(events);
        expect(tries).toEqual([]);
    });
});
