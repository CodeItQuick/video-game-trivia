import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { explanationStatuses } from '../../scripts/checks/explanation-check.ts';
import { readReviews, statusesOf } from '../../scripts/question-reviews/status.mjs';
import { placed, readBankFile } from '../../scripts/read-bank.mjs';

// The complete reviews of one question: the original, which got `replace`, and an accepted draft. Both are
// historical reviews of `reviewer-brief-7` and `rubric-1`.
const REVIEWS = path.join(import.meta.dirname, '../../../docs/question-quality/reviews/llm-apis-questions');
const DRAFT = path.join(REVIEWS, 'senior-90-loop/draft-1');
const SCRIPTS = path.join(import.meta.dirname, '../../../.claude/skills/reviewing-question-clarity/scripts');

/**
Writes the review of a copied folder again with the fields of the present brief, and gives its verdict.
*/
function reviewWithPresentBrief(folder) {
    const file = path.join(folder, 'reviews/1.json');
    const present = { answerableWithoutKnowledge: undefined, promptVersion: 'reviewer-brief-8', inferredConcept: 'Fixed settings fit one workload.', solutionMethod: 'stated-facts', decisiveClues: ['a different mix'], assumedKnowledge: [], giveaways: [] };
    changeJson(file, review => ({ ...review, ...present }));
    execFileSync(process.execPath, [path.join(SCRIPTS, 'reveal-reviews.mjs'), folder], { stdio: 'ignore' });
    execFileSync(process.execPath, [path.join(SCRIPTS, 'verdict-reviews.mjs'), folder], { stdio: 'ignore' });
}

function changeJson(file, change) {
    const value = JSON.parse(readFileSync(file, 'utf8'));
    writeFileSync(file, JSON.stringify(change(value)));
}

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
        reviewWithPresentBrief(path.join(folder, 'draft'));

        expect(await statusOf(question)).toEqual({ status: 'approved', why: 'The score is 93 of 100, and that gives keep. The blind reviewer said reword.', unfinished: undefined, critical: undefined });
    });

    it('keeps the approval of an unchanged question under an older brief, and names the old versions', async () => {
        expect(await statusOf(question)).toMatchObject({ status: 'approved', why: expect.stringMatching(/reviewer-brief-7 and rubric-1 approved it, and they are not the present versions\.$/) });
    });

    it('reads a historical folder and leaves its files as they are', async () => {
        const files = ['results.json', 'verdicts.json', 'reviews/1.json'].map(name => path.join(folder, 'draft', name));
        const before = files.map(file => readFileSync(file, 'utf8'));

        const [review] = await readReviews(folder);

        expect(review).toMatchObject({ promptVersion: 'reviewer-brief-7', rubricVersion: 'rubric-1', isFinished: true, verdict: { verdict: 'keep' } });
        expect(files.map(file => readFileSync(file, 'utf8'))).toEqual(before);
    });

    it('does not approve a present review with the stored verdict of an older rubric', async () => {
        reviewWithPresentBrief(path.join(folder, 'draft'));
        changeJson(path.join(folder, 'draft/verdicts.json'), record => ({ ...record, rubricVersion: 'rubric-1' }));

        expect(await statusOf(question)).toMatchObject({ status: 'pending', why: expect.stringMatching(/^its verdict is not stored/) });
    });

    it('does not approve with an older verdict after the evidence review of new claims failed', async () => {
        changeJson(path.join(folder, 'draft/scope/scope-results.json'), record => ({ ...record, results: record.results.map(one => ({ ...one, passes: false })) }));

        expect(await statusOf(question)).toMatchObject({ status: 'pending', why: 'the evidence scope review is newer than the stored verdict of reviewer-brief-7. Review it again with --again' });
    });

    it('does not ask for a revision with an older verdict that did not read the evidence review', async () => {
        const unread = { verdict: 'reword', score: 79, notReviewed: ['evidence'] };
        changeJson(path.join(folder, 'draft/verdicts.json'), record => ({ ...record, verdicts: record.verdicts.map(one => ({ ...one, ...unread })) }));

        expect(await statusOf(question)).toMatchObject({ status: 'pending', why: 'the evidence scope review is newer than the stored verdict of reviewer-brief-7. Review it again with --again' });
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
        reviewWithPresentBrief(path.join(folder, 'draft'));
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
        reviewWithPresentBrief(path.join(folder, 'draft'));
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
