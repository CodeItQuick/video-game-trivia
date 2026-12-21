import { describe, expect, it } from 'vitest';
import { bankQuestions, questionerForPlayer } from '../src/questioners/player-questioner.js';
import { questionKey } from '../src/question-key.js';
import type { TieredQuestioner } from '../src/questioners/tiered-questioner.js';
import type { IQuestioner } from '../src/questioners/questioner-interface.js';

// The concurrency bank holds 40 questions: 10 tagged Locks & Deadlock and 7 tagged Races & Atomicity, none with both.
const concurrencyBank = bankQuestions('concurrency')!;
const keys = concurrencyBank.map(question => questionKey(question));

// How many questions a filtered questioner still holds.
const heldBy = (questioner: IQuestioner) => (questioner as TieredQuestioner).allQuestions().length;

describe('questionerForPlayer', () => {
    it('leaves the whole bank for a player with no history', () => {
        const answered = new Set<string>();
        const sitting = questionerForPlayer('concurrency', answered);

        expect(sitting.remaining).toBe(40);
        expect(sitting.exhausted).toBe(false);
    });

    it('takes out the questions that the player already answered', () => {
        const firstFiveKeys = keys.slice(0, 5);
        const answered = new Set(firstFiveKeys);
        const sitting = questionerForPlayer('concurrency', answered);
        const held = heldBy(sitting.questioner);

        expect(sitting.remaining).toBe(35);
        expect(held).toBe(35);
    });

    it('brings back at most three wrong answers', () => {
        const answered = new Set(keys);
        const firstFiveKeys = keys.slice(0, 5);
        const answeredWrong = new Set(firstFiveKeys);
        const sitting = questionerForPlayer('concurrency', answered, answeredWrong);
        const held = heldBy(sitting.questioner);

        expect(held).toBe(3);
        expect(sitting.remaining).toBe(0);
    });

    it('keeps only the questions of a drafted tag', () => {
        const answered = new Set<string>();
        const answeredWrong = new Set<string>();
        const sitting = questionerForPlayer('concurrency', answered, answeredWrong, ['Locks & Deadlock', 'Races & Atomicity']);

        expect(sitting.remaining).toBe(17);
    });

    it('marks the bank exhausted when fewer than ten unseen questions are left', () => {
        const first31Keys = keys.slice(0, 31);
        const answered = new Set(first31Keys);
        const sitting = questionerForPlayer('concurrency', answered);

        expect(sitting.remaining).toBe(9);
        expect(sitting.exhausted).toBe(true);
    });

    it('does not filter a Likert quiz', () => {
        const answered = new Set(keys);
        const sitting = questionerForPlayer('leadership', answered);

        expect(sitting.remaining).toBeUndefined();
        expect(sitting.exhausted).toBe(false);
    });
});
