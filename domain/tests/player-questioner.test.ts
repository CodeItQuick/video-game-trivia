import { afterEach, describe, expect, it, vi } from 'vitest';
import { bankQuestions, questionerForPlayer } from '../src/questioners/player-questioner.js';
import { questionKey } from '../src/question-key.js';
import type { TieredQuestioner } from '../src/questioners/tiered-questioner.js';
import type { IQuestioner } from '../src/questioners/questioner-interface.js';
import { drawCategories } from './support/tiers.js';
import { byCodeUnit, sortedCopy } from './support/sorting.js';

// The api-design bank holds 400 questions and is not growing: 100 tagged REST Design & Usability and 100 tagged Query Styles, none with both.
const apiDesignBank = bankQuestions('api-design')!;
const keys = apiDesignBank.map(question => questionKey(question));

// How many questions a filtered questioner still holds.
const heldBy = (questioner: IQuestioner) => (questioner as TieredQuestioner).allQuestions().length;

describe('questionerForPlayer', () => {
    afterEach(() => vi.restoreAllMocks());

    it('leaves the whole bank for a player with no history', () => {
        const answered = new Set<string>();
        const sitting = questionerForPlayer('api-design', answered);

        expect(sitting.remaining).toBe(400);
        expect(sitting.exhausted).toBe(false);
    });

    it('takes out the questions that the player already answered', () => {
        const firstFiveKeys = keys.slice(0, 5);
        const answered = new Set(firstFiveKeys);
        const sitting = questionerForPlayer('api-design', answered);
        const held = heldBy(sitting.questioner);

        expect(sitting.remaining).toBe(395);
        expect(held).toBe(395);
    });

    it('brings back at most three wrong answers', () => {
        const answered = new Set(keys);
        const firstFiveKeys = keys.slice(0, 5);
        const answeredWrong = new Set(firstFiveKeys);
        const sitting = questionerForPlayer('api-design', answered, answeredWrong);
        const held = heldBy(sitting.questioner);

        expect(held).toBe(3);
        expect(sitting.remaining).toBe(0);
    });

    it('gives no place to a wrong answer whose question left the bank', () => {
        const answered = new Set(keys);
        const presentKeys = keys.slice(0, 2);
        const answeredWrong = new Set(['removed-1', 'removed-2', 'removed-3', ...presentKeys]);
        const sitting = questionerForPlayer('api-design', answered, answeredWrong);
        const held = heldBy(sitting.questioner);

        expect(held).toBe(2);
    });

    it('gives no place to a wrong answer outside the drafted topic', () => {
        const answered = new Set(keys);
        const keysOfTopic = (topic: string) => apiDesignBank.filter(question => question.tags().includes(topic)).map(question => questionKey(question));
        const outsideKeys = keysOfTopic('REST Design & Usability').slice(0, 3);
        const draftedKeys = keysOfTopic('Query Styles').slice(0, 2);
        const answeredWrong = new Set([...outsideKeys, ...draftedKeys]);
        const sitting = questionerForPlayer('api-design', answered, answeredWrong, ['Query Styles']);
        const held = heldBy(sitting.questioner);

        expect(held).toBe(2);
    });

    it('keeps only the questions of a drafted tag', () => {
        const answered = new Set<string>();
        const answeredWrong = new Set<string>();
        const sitting = questionerForPlayer('api-design', answered, answeredWrong, ['REST Design & Usability', 'Query Styles']);

        expect(sitting.remaining).toBe(200);
    });

    // QUIZ-1350. A category of this bank holds 25 questions of each tier.
    it('draws the planned mix from a drafted topic', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0);
        const noKeys = new Set<string>();
        const sitting = questionerForPlayer('api-design', noKeys, noKeys, ['Query Styles']);
        const questioner = sitting.questioner as TieredQuestioner;
        questioner.drawPlannedMix();

        const categories = drawCategories(questioner, 10);

        const sortedCategories = sortedCopy(categories, byCodeUnit);
        const leftOver = questioner.allQuestions();
        const leftOverTags = new Set(leftOver.map(question => question.tags()[0]));
        expect(sortedCategories).toEqual([
            'easy', 'easy', 'hard', 'hard', 'hard', 'medium', 'medium', 'medium', 'medium', 'medium',
        ]);
        expect(leftOver).toHaveLength(90);
        expect([...leftOverTags]).toEqual(['Query Styles']);
    });

    it('marks the bank exhausted when fewer than ten unseen questions are left', () => {
        const first391Keys = keys.slice(0, 391);
        const answered = new Set(first391Keys);
        const sitting = questionerForPlayer('api-design', answered);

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
