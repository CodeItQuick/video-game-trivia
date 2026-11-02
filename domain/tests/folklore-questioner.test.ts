import { describe, it, expect } from 'vitest';
import { FolkloreQuestioner, folkloreQuestions, gradedClaims, areaLabel } from '../src/questioners/folklore-questioner.js';
import { drawTimes } from './support/sittings.js';

/**
 * QUIZ-080. Nothing in this mode is authored: every claim and grade comes from
 * the evidence ledgers, so these tests read the real generated data rather than
 * a fixture. A ledger that loses its folklore claims fails them, which is the
 * point.
 */
const draw = (questioner: FolkloreQuestioner) => questioner.displayQuestionAndAnswers();

describe('the claims behind the folklore hunt', () => {
    it('names each claim once, however many questions cite it', () => {
        const claims = gradedClaims();

        expect(new Set(claims.map(claim => claim.claimId)).size).toBe(claims.length);
    });

    it('builds one question per folklore claim that has supported company', () => {
        const folklore = gradedClaims().filter(claim => claim.grade === 'folklore');

        expect(folkloreQuestions().length).toBeGreaterThan(0);
        expect(folkloreQuestions().length).toBeLessThanOrEqual(folklore.length);
    });

    it('puts the unsupported claim in the answer slot the review reads as correct', () => {
        const folkloreClaims = new Set(
            gradedClaims().filter(claim => claim.grade === 'folklore').map(claim => claim.claim),
        );

        expect(folkloreQuestions().every(question => folkloreClaims.has(question.answer(2)))).toBe(true);
    });

    it('draws the other three claims from the same area, so the subject cannot give it away', () => {
        const areaOf = new Map(gradedClaims().map(claim => [claim.claim, claim.area]));

        const areasPerQuestion = folkloreQuestions().map(question =>
            new Set([0, 1, 2, 4].map(slot => areaOf.get(question.answer(slot)))).size);

        expect(areasPerQuestion).toEqual(areasPerQuestion.map(() => 1));
    });

    it('carries the sources of the supported claims into the reveal', () => {
        const question = folkloreQuestions()[0]!;

        expect(question.citations().filter(citation => citation.sources.length > 0).length)
            .toBeGreaterThan(0);
        expect(question.explanation()).toContain('folklore');
    });

    it('names an area a ledger has no label for by its own key', () => {
        expect(areaLabel('quantum_computing')).toBe('quantum_computing');
    });
});

describe('FolkloreQuestioner', () => {
    it('asks a claim question with four answers', () => {
        const questioner = new FolkloreQuestioner();

        const [stem, ...answers] = draw(questioner);

        expect(stem).toContain('does the research not support');
        expect(answers.slice(0, 4).every(answer => answer.length > 0)).toBe(true);
        expect(questioner.getAnswerCount()).toBe(4);
    });

    it('scores the unsupported claim as the right answer, wherever it landed', () => {
        const questioner = new FolkloreQuestioner();
        draw(questioner);

        const folkloreSlot = questioner.getCurrentAnswerOrdering().indexOf(2);

        expect(questioner.answer(folkloreSlot).isCorrect).toBe(true);
        expect(questioner.answer((folkloreSlot + 1) % 4).isCorrect).toBe(false);
    });

    it('hunts a different folklore claim each time, rather than repeating one', () => {
        const questioner = new FolkloreQuestioner();

        // The claim in slot 2 is the unsupported one. The three beside it are
        // decoys and may well be reused by another area-mate.
        const hunted = Array.from({ length: 10 }, () => {
            draw(questioner);
            return questioner.getCurrentQuestion()!.answer(2);
        });

        expect(new Set(hunted).size).toBe(hunted.length);
    });

    it('does not ask about the same area twice running while another area is left', () => {
        const questioner = new FolkloreQuestioner();

        const areas = Array.from({ length: 10 }, () => {
            draw(questioner);
            return questioner.getCurrentCategory();
        });

        // The stems differ only by area, and a repeated stem reads as the same
        // question asked twice.
        expect(areas.some((area, index) => index > 0 && area === areas[index - 1])).toBe(false);
    });

    it('reports the area as its category, so the statistics break down by area', () => {
        const questioner = new FolkloreQuestioner();
        draw(questioner);

        expect(questioner.getCurrentCategory()).not.toBe('');
        expect(questioner.displayCategory()).toContain(questioner.getCurrentCategory());
    });

    it('climbs nothing: there are no tiers to move between', () => {
        const questioner = new FolkloreQuestioner();

        expect(questioner.onAnswerResult()).toEqual({ resetCorrect: false, resetWrong: false });
    });

    it('reports no personality, because it measures knowledge', () => {
        const questioner = new FolkloreQuestioner();

        expect(questioner.getPersonalityType()).toBeNull();
        expect(questioner.getPersonalityScores()).toBeNull();
    });

    it('answers a blank question once the claims run out, rather than throwing', () => {
        const questioner = new FolkloreQuestioner();
        drawTimes(questioner, folkloreQuestions().length);

        expect(draw(questioner)).toEqual(['', '', '', '', '', '', '']);
    });
});
