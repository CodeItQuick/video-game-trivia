import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { explanationStatuses } from '../../scripts/checks/explanation-check.ts';
import { readReviews, statusesOf } from '../../scripts/question-reviews/status.mjs';
import { placed, readBankFile } from '../../scripts/read-bank.mjs';

// The complete reviews of one question: the original, which got `replace`, and an accepted draft.
const REVIEWS = path.join(import.meta.dirname, '../../../docs/question-quality/reviews/llm-apis-questions');
const DRAFT = path.join(REVIEWS, 'senior-90-loop/draft-1');

describe('statusesOf', () => {
    let folder;
    let question;
    let claims;

    beforeEach(() => {
        folder = mkdtempSync(path.join(tmpdir(), 'review-status-'));
        cpSync(DRAFT, path.join(folder, 'draft'), { recursive: true });
        [question] = readBankFile(`${DRAFT}.ts`).questions;
        claims = JSON.parse(readFileSync(path.join(DRAFT, 'scope/scope.json'), 'utf8')).questions[0].claims;
    });

    afterEach(() => {
        rmSync(folder, { recursive: true, force: true });
    });

    const statusOf = async (raw, ledger = claims, studies = ['1']) => {
        const sources = { reviews: await readReviews(folder), claimsOf: () => ledger.map(one => ({ ...one, sources: studies, questions: [] })), explanations: explanationStatuses(folder) };
        const [{ status, why, unfinished, critical }] = statusesOf(placed('llm-apis-questions/senior.ts', [raw]), sources);
        return { status, why, unfinished, critical };
    };

    it('approves the question that each review kept', async () => {
        expect(await statusOf(question)).toMatchObject({ status: 'approved', unfinished: undefined });
    });

    it.each([
        ['an answer', { c: 'Another key' }, 'no blind review of it is finished'],
        ['an answer, when an id pins the key', { id: 'pinned', c: 'Another key' }, 'no blind review of it is finished'],
        ['the explanation', { explanation: 'Another reason.' }, 'no review read the present explanation'],
    ])('removes the approval after a change to %s', async (_, change, why) => {
        expect(await statusOf({ ...question, ...change })).toMatchObject({ status: 'pending', why });
    });

    it('removes the approval when the boundary of the claim changed', async () => {
        const changed = claims.map(one => ({ ...one, boundary: 'One small study' }));

        expect(await statusOf(question, changed)).toMatchObject({ status: 'pending', why: 'the claims changed after the evidence scope review' });
    });

    it('removes the approval when the claim leaves the ledger', async () => {
        expect(await statusOf(question, [])).toMatchObject({ status: 'pending', why: "the claim 'llm_apis-117' is not in a ledger" });
    });

    it('removes the approval when the claim loses its sources', async () => {
        expect(await statusOf(question, claims, [])).toMatchObject({ status: 'pending', why: "the claim 'llm_apis-117' names no source" });
    });

    it.each([
        ['learningObjective', 'Name the author of a paper'],
        ['assessmentType', 'diagnosis'],
    ])('removes the approval after a change to the %s of the intent', async (field, value) => {
        const changed = { ...question, intent: { ...question.intent, [field]: value } };

        expect(await statusOf(changed)).toMatchObject({ status: 'pending', why: 'the objective or the type changed after the review' });
    });

    it('waits for a new review after the author corrected a defect of the explanation', async () => {
        const file = path.join(folder, 'draft/explanation-results.json');
        const record = JSON.parse(readFileSync(file, 'utf8'));
        record.results[0] = { ...record.results[0], status: 'failed', failures: [{ check: 'agrees-with-key', reason: 'It supports B.', suggestedFix: 'Correct it.' }] };
        writeFileSync(file, JSON.stringify(record));

        expect(await statusOf(question)).toMatchObject({ status: 'revision' });
        expect(await statusOf({ ...question, explanation: 'Another reason.' })).toMatchObject({ status: 'pending', why: 'the explanation changed after the review that found its defect' });
    });

    it.each([
        ['the evidence scope review', 'scope', 'the evidence scope review did not run'],
        ['the comparison of the objectives', 'objective-results.json', 'the comparison of the objectives did not run'],
        ['the explanation review', 'explanation-results.json', 'no review read the present explanation'],
        ['the stored verdict', 'verdicts.json', expect.stringMatching(/^its verdict is not stored/)],
    ])('leaves the question pending without %s', async (_, absent, why) => {
        rmSync(path.join(folder, 'draft', absent), { recursive: true });

        expect(await statusOf(question)).toMatchObject({ status: 'pending', why });
    });

    it('names the folder of a review that did not finish', async () => {
        rmSync(path.join(folder, 'draft/results.json'));

        expect(await statusOf(question)).toEqual({ status: 'pending', why: 'no blind review of it is finished', unfinished: { folder: path.join(folder, 'draft'), position: 1 } });
    });

    it('gives the replacement of a question with the verdict replace', async () => {
        cpSync(path.join(REVIEWS, 'senior-90'), path.join(folder, 'original'), { recursive: true });
        const { setup, question: stem, answers } = JSON.parse(readFileSync(path.join(REVIEWS, 'senior-90/blind.json'), 'utf8')).questions[0];
        const { slots } = JSON.parse(readFileSync(path.join(REVIEWS, 'senior-90/key.json'), 'utf8')).questions[0];
        const original = { setup, question: stem, ...Object.fromEntries(answers.map(({ label, text }) => [slots[label], text])) };

        expect(await statusOf(original)).toMatchObject({ status: 'replacement', critical: ['context-missing'] });
    });
});
