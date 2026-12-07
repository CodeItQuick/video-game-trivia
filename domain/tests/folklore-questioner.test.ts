import { describe, it, expect } from 'vitest';
import { FolkloreQuestioner, folkloreQuestions, gradedClaims, areaLabel } from '../src/questioners/folklore-questioner.js';
import { drawTimes } from './support/sittings.js';

/**
QUIZ-080. Nothing in this mode is authored: every claim and grade comes from
the evidence ledgers, so these tests read the real generated data rather than
a fixture. A ledger that loses its folklore claims fails them, which is the
point.
*/
describe('the claims behind the folklore hunt', () => {
    it('names each claim once, however many questions cite it', () => {
        const claims = gradedClaims();

        const claimIds = claims.map(claim => claim.claimId);

        expect(new Set(claimIds).size).toBe(claims.length);
    });

    it('builds one question per folklore claim that has supported company', () => {
        // Company is three strong or moderate claims from the same area:
        // SUPPORTED and SUPPORTED_PER_QUESTION in folklore-questioner.ts.
        const supportedIn = (area: string) => {
            const inArea = gradedClaims().filter(claim => claim.area === area);
            return inArea.filter(claim => ['strong', 'moderate'].includes(claim.grade)).length;
        };
        const folklore = gradedClaims().filter(claim => claim.grade === 'folklore');
        const withCompany = folklore.filter(claim => supportedIn(claim.area) >= 3);

        const answers = folkloreQuestions().map(question => question.answer(2));

        expect(answers).toEqual(withCompany.map(claim => claim.claim));
    });

    it('puts the unsupported claim in the answer slot the review reads as correct', () => {
        const folklore = gradedClaims().filter(claim => claim.grade === 'folklore');
        const folkloreClaims = new Set(folklore.map(claim => claim.claim));

        const answers = folkloreQuestions().map(question => question.answer(2));
        const notFolklore = answers.filter(claim => !folkloreClaims.has(claim));

        expect(notFolklore).toEqual([]);
    });

    it('draws the other three claims from the same area, so the subject cannot give it away', () => {
        const areaOf = new Map(gradedClaims().map(claim => [claim.claim, claim.area]));

        const areasPerQuestion = folkloreQuestions().map(question => {
            const answers = [0, 1, 2, 4].map(slot => question.answer(slot));
            const areas = answers.map(answer => areaOf.get(answer));
            return new Set(areas).size;
        });

        expect(areasPerQuestion).toEqual(areasPerQuestion.map(() => 1));
    });

    it('carries the sources of the supported claims into the reveal', () => {
        const question = folkloreQuestions()[0]!;
        const [, ...supported] = question.citations();

        expect(supported).toHaveLength(3);
        const unsourced = supported.filter(citation => citation.sources.length === 0);
        expect(unsourced).toEqual([]);
        expect(question.explanation()).toContain('folklore');
    });

    it('names an area a ledger has no label for by its own key', () => {
        expect(areaLabel('quantum_computing')).toBe('quantum_computing');
    });
});

describe('FolkloreQuestioner', () => {
    it('asks a claim question with four answers', () => {
        const questioner = new FolkloreQuestioner();

        const [stem, ...answers] = questioner.displayQuestionAndAnswers();

        expect(stem).toContain('does the research not support');
        const shown = answers.slice(0, 4);
        const blanks = shown.filter(answer => answer === '');
        expect(blanks).toEqual([]);
        expect(answers.slice(4)).toEqual(['', '']);
        expect(questioner.getAnswerCount()).toBe(4);
    });

    it('scores the unsupported claim as the right answer, wherever it landed', () => {
        const questioner = new FolkloreQuestioner();
        questioner.displayQuestionAndAnswers();

        const folkloreSlot = questioner.getCurrentAnswerOrdering().indexOf(2);

        expect(questioner.answer(folkloreSlot).isCorrect).toBe(true);
        expect(questioner.answer((folkloreSlot + 1) % 4).isCorrect).toBe(false);
    });

    it('hunts a different folklore claim each time, rather than repeating one', () => {
        const questioner = new FolkloreQuestioner();

        // The claim in slot 2 is the unsupported one. The three beside it are
        // decoys and may well be reused by another area-mate.
        const hunted = Array.from({ length: 10 }, () => {
            questioner.displayQuestionAndAnswers();
            return questioner.getCurrentQuestion()!.answer(2);
        });

        expect(new Set(hunted).size).toBe(hunted.length);
    });

    it('does not ask about the same area twice running while another area is left', () => {
        const questioner = new FolkloreQuestioner();

        const areas = Array.from({ length: 10 }, () => {
            questioner.displayQuestionAndAnswers();
            return questioner.getCurrentCategory();
        });

        // The stems differ only by area, and a repeated stem reads as the same
        // question asked twice.
        const repeats = areas.filter((area, index) => area === areas[index - 1]);
        expect(repeats).toEqual([]);
    });

    it('reports the area as its category, so the statistics break down by area', () => {
        const questioner = new FolkloreQuestioner();
        questioner.displayQuestionAndAnswers();

        expect(questioner.getCurrentCategory()).not.toBe('');
        expect(questioner.displayCategory()).toContain(questioner.getCurrentCategory());
    });

    it('climbs nothing: there are no tiers to move between', () => {
        const questioner = new FolkloreQuestioner();

        expect(questioner.onAnswerResult()).toEqual({ resetCorrect: false, resetWrong: false });
    });

    it('reports no personality, because it measures knowledge', () => {
        const questioner = new FolkloreQuestioner();

        expect(questioner.getPersonalityType()).toBeUndefined();
        expect(questioner.getPersonalityScores()).toBeUndefined();
    });

    it('answers a blank question once the claims run out, rather than throwing', () => {
        const questioner = new FolkloreQuestioner();
        drawTimes(questioner, folkloreQuestions().length);

        expect(questioner.displayQuestionAndAnswers()).toEqual(['', '', '', '', '', '', '']);
    });
});
