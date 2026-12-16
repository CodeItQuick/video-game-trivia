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

        const distinctClaimIds = new Set(claimIds).size;
        expect(distinctClaimIds).toBe(claims.length);
    });

    it('builds one question per folklore claim that has supported company', () => {
        // Company is three strong or moderate claims from the same area:
        // SUPPORTED and SUPPORTED_PER_QUESTION in folklore-questioner.ts.
        const supportedGrades = new Set(['strong', 'moderate']);
        const supportedIn = (area: string) => {
            const claimsForArea = gradedClaims();
            const inArea = claimsForArea.filter(claim => claim.area === area);
            const supported = inArea.filter(claim => {
                const isSupported = supportedGrades.has(claim.grade);
                return isSupported;
            });
            return supported.length;
        };
        const claims = gradedClaims();
        const folklore = claims.filter(claim => claim.grade === 'folklore');
        const withCompany = folklore.filter(claim => {
            const supportedCount = supportedIn(claim.area);
            return supportedCount >= 3;
        });

        const questions = folkloreQuestions();
        const answers = questions.map(question => {
            const answer = question.answer(2);
            return answer;
        });

        const companyClaims = withCompany.map(claim => claim.claim);
        expect(answers).toEqual(companyClaims);
    });

    it('puts the unsupported claim in the answer slot the review reads as correct', () => {
        const claims = gradedClaims();
        const folklore = claims.filter(claim => claim.grade === 'folklore');
        const folkloreTexts = folklore.map(claim => claim.claim);
        const folkloreClaims = new Set(folkloreTexts);

        const questions = folkloreQuestions();
        const answers = questions.map(question => {
            const answer = question.answer(2);
            return answer;
        });
        const notFolklore = answers.filter(claim => {
            const isFolklore = folkloreClaims.has(claim);
            return !isFolklore;
        });

        expect(notFolklore).toEqual([]);
    });

    it('draws the other three claims from the same area, so the subject cannot give it away', () => {
        const claims = gradedClaims();
        const claimAreaPairs = claims.map(claim => [claim.claim, claim.area] as const);
        const areaOf = new Map(claimAreaPairs);
        const shownSlots = [0, 1, 2, 4];

        const questions = folkloreQuestions();
        const areasPerQuestion = questions.map(question => {
            const answers = shownSlots.map(slot => question.answer(slot));
            const areas = answers.map(answer => areaOf.get(answer));
            const distinctAreas = new Set(areas);
            return distinctAreas.size;
        });

        const oneAreaEach = areasPerQuestion.map(() => 1);
        expect(areasPerQuestion).toEqual(oneAreaEach);
    });

    it('carries the sources of the supported claims into the reveal', () => {
        const question = folkloreQuestions()[0]!;
        const [, ...supported] = question.citations();

        expect(supported).toHaveLength(3);
        const unsourced = supported.filter(citation => citation.sources.length === 0);
        expect(unsourced).toEqual([]);
        const explanation = question.explanation();
        expect(explanation).toContain('folklore');
    });

    it('names an area a ledger has no label for by its own key', () => {
        const label = areaLabel('quantum_computing');
        expect(label).toBe('quantum_computing');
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
        const unused = answers.slice(4);
        expect(unused).toEqual(['', '']);
        const answerCount = questioner.getAnswerCount();
        expect(answerCount).toBe(4);
    });

    it('scores the unsupported claim as the right answer, wherever it landed', () => {
        const questioner = new FolkloreQuestioner();
        questioner.displayQuestionAndAnswers();

        const ordering = questioner.getCurrentAnswerOrdering();
        const folkloreSlot = ordering.indexOf(2);

        const folkloreIsCorrect = questioner.answer(folkloreSlot).isCorrect;
        expect(folkloreIsCorrect).toBe(true);
        const nextSlot = (folkloreSlot + 1) % 4;
        const nextIsCorrect = questioner.answer(nextSlot).isCorrect;
        expect(nextIsCorrect).toBe(false);
    });

    it('hunts a different folklore claim each time, rather than repeating one', () => {
        const questioner = new FolkloreQuestioner();

        // The claim in slot 2 is the unsupported one. The three beside it are
        // decoys and may well be reused by another area-mate.
        const hunted = Array.from({ length: 10 }, () => {
            questioner.displayQuestionAndAnswers();
            const current = questioner.getCurrentQuestion()!;
            const answer = current.answer(2);
            return answer;
        });

        const distinctHunted = new Set(hunted).size;
        expect(distinctHunted).toBe(hunted.length);
    });

    it('does not ask about the same area twice running while another area is left', () => {
        const questioner = new FolkloreQuestioner();

        const areas = Array.from({ length: 10 }, () => {
            questioner.displayQuestionAndAnswers();
            const area = questioner.getCurrentCategory();
            return area;
        });

        // The stems differ only by area, and a repeated stem reads as the same
        // question asked twice.
        const repeats = areas.filter((area, index) => area === areas[index - 1]);
        expect(repeats).toEqual([]);
    });

    it('reports the area as its category, so the statistics break down by area', () => {
        const questioner = new FolkloreQuestioner();
        questioner.displayQuestionAndAnswers();

        const category = questioner.getCurrentCategory();
        expect(category).not.toBe('');
        const displayed = questioner.displayCategory();
        expect(displayed).toContain(category);
    });

    it('climbs nothing: there are no tiers to move between', () => {
        const questioner = new FolkloreQuestioner();

        const result = questioner.onAnswerResult();
        expect(result).toEqual({ resetCorrect: false, resetWrong: false });
    });

    it('reports no personality, because it measures knowledge', () => {
        const questioner = new FolkloreQuestioner();

        const personalityType = questioner.getPersonalityType();
        expect(personalityType).toBeUndefined();
        const personalityScores = questioner.getPersonalityScores();
        expect(personalityScores).toBeUndefined();
    });

    it('answers a blank question once the claims run out, rather than throwing', () => {
        const questioner = new FolkloreQuestioner();
        const questionCount = folkloreQuestions().length;
        drawTimes(questioner, questionCount);

        const blank = questioner.displayQuestionAndAnswers();
        expect(blank).toEqual(['', '', '', '', '', '', '']);
    });
});
