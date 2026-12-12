import { describe, it, expect } from 'vitest';
import { workStyleBank } from '../src/work-style-questions/index.js';
import {
    factorsWithTooFewReverseScored,
    questionsPerFactor,
    unknownFactorTags,
} from './support/work-style-bank.js';

describe('Work Style question bank', () => {
    it('holds exactly 99 questions', () => {
        expect(workStyleBank).toHaveLength(99);
    });

    it('holds exactly QUESTIONS_PER_FACTOR questions in every factor', () => {
        const perFactor = questionsPerFactor();
        expect(perFactor).toEqual({
            patience: 11,
            communication: 11,
            cooperation: 11,
            'do-it-now': 11,
            ownership: 11,
            perseverance: 11,
            'attention-to-detail': 11,
            'openness-to-change': 11,
            'locus-of-control': 11,
        });
    });

    it('tags every question with a known factor', () => {
        const unknownTags = unknownFactorTags();
        expect(unknownTags).toEqual([]);
    });

    it('has no duplicate question text', () => {
        const texts = workStyleBank.map(q => q.question);
        const distinctTexts = new Set(texts);
        expect(distinctTexts.size).toBe(texts.length);
    });

    it('keeps every factor either single-direction or reverse-balanced', () => {
        // A factor may hold no reverse-scored questions at all, or at least
        // three of them — but not one or two.
        //
        // Three reverse questions balance acquiescence bias: a candidate who
        // agrees with everything cannot score high without contradicting
        // themselves. Zero is the other valid answer — reverse wording is what
        // introduces the method factor in the first place, so a factor worded
        // entirely in one direction has nothing to balance.
        //
        // One or two is the failure this guards: enough reverse questions to
        // pay the method-factor cost, too few to cancel any acquiescence.
        // See docs/research/work-style/locus-of-control.md.
        const tooFew = factorsWithTooFewReverseScored();
        expect(tooFew).toEqual([]);
    });

    it('words the locus-of-control factor in a single direction', () => {
        // Converted first because it is the only factor with a research note
        // behind its wording. The remaining eight convert as their notes land,
        // and reverseScored comes out of WorkStyleRawQuestion once they have.
        const locusOfControl = workStyleBank.filter(q => q.factor === 'locus-of-control');
        const reversed = locusOfControl.filter(q => q.reverseScored);
        expect(reversed).toHaveLength(0);
    });
});