import { describe, it, expect } from 'vitest';
import { workStyleBank } from '../src/work-style-questions/index.js';
import {
    QUESTIONS_PER_FACTOR,
} from '../src/work-style-questions/work-style-question.js';
import {
    everyFactorHolding,
    factorsWithTooFewReverseScored,
    questionsPerFactor,
    unknownFactorTags,
} from './support/work-style-bank.js';

describe('Work Style question bank', () => {
    it('holds exactly 99 questions', () => {
        expect(workStyleBank).toHaveLength(99);
    });

    it('holds exactly QUESTIONS_PER_FACTOR questions in every factor', () => {
        expect(questionsPerFactor()).toEqual(everyFactorHolding(QUESTIONS_PER_FACTOR));
    });

    it('tags every question with a known factor', () => {
        expect(unknownFactorTags()).toEqual([]);
    });

    it('has no duplicate question text', () => {
        const texts = workStyleBank.map(q => q.question);
        expect(new Set(texts).size).toBe(texts.length);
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
        expect(factorsWithTooFewReverseScored()).toEqual([]);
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