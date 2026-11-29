import { describe, expect, it } from 'vitest';
import { bankQuestions, questionerForPlayer } from '../src/questioners/player-questioner.js';
import { questionKey } from '../src/question-key.js';
import type { TieredQuestioner } from '../src/questioners/tiered-questioner.js';
import type { IQuestioner } from '../src/questioners/questioner-interface.js';

// The concurrency bank holds 40 questions: 9 tagged Locks and 6 tagged Race Conditions, none with both.
const keys = bankQuestions('concurrency')!.map(question => questionKey(question));

// How many questions a filtered questioner still holds.
const heldBy = (questioner: IQuestioner) => (questioner as TieredQuestioner).allQuestions().length;

describe('questionerForPlayer', () => {
    it('leaves the whole bank for a player with no history', () => {
        const sitting = questionerForPlayer('concurrency', new Set());

        expect(sitting.remaining).toBe(40);
        expect(sitting.exhausted).toBe(false);
    });

    it('takes out the questions that the player already answered', () => {
        const sitting = questionerForPlayer('concurrency', new Set(keys.slice(0, 5)));

        expect(sitting.remaining).toBe(35);
        expect(heldBy(sitting.questioner)).toBe(35);
    });

    it('brings back at most three wrong answers', () => {
        const sitting = questionerForPlayer('concurrency', new Set(keys), new Set(keys.slice(0, 5)));

        expect(heldBy(sitting.questioner)).toBe(3);
        expect(sitting.remaining).toBe(0);
    });

    it('keeps only the questions of a drafted tag', () => {
        const sitting = questionerForPlayer('concurrency', new Set(), new Set(), ['Locks', 'Race Conditions']);

        expect(sitting.remaining).toBe(15);
    });

    it('marks the bank exhausted when fewer than ten unseen questions are left', () => {
        const sitting = questionerForPlayer('concurrency', new Set(keys.slice(0, 31)));

        expect(sitting.remaining).toBe(9);
        expect(sitting.exhausted).toBe(true);
    });

    it('does not filter a Likert quiz', () => {
        const sitting = questionerForPlayer('leadership', new Set(keys));

        expect(sitting.remaining).toBeUndefined();
        expect(sitting.exhausted).toBe(false);
    });
});
