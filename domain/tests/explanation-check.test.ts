import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { explanationKeyOf, explanationProblems, explanationStatuses } from '../scripts/checks/explanation-check.js';

const FILE = 'x-questions/a.ts';
const plain = { question: 'Which one?', a: 'a', b: 'b', c: 'c', e: 'e' };
const explained = { ...plain, setup: 'It fails.', explanation: 'Because c is true.' };
const INTENT = {
    learningObjective: 'Know that c is true.', assessmentType: 'recall' as const, intendedAudience: 'a developer',
    requiredKnowledge: [], essentialContext: [],
};
const approved = new Map([[explanationKeyOf(explained), 'approved']]);
const NOT_APPROVED = 'QQ031 x-questions/a.ts #1: no review approved the explanation for the present words and evidence claims. Run the explanation review of reviewing-question-clarity';

describe('explanationProblems, rule QQ031', () => {
    it('passes an old question that has no explanation and did not change', () => {
        const problems = explanationProblems({ file: FILE, questions: [plain] }, [plain], new Map());

        expect(problems).toEqual([]);
    });

    it('passes an old question whose explanation has no approval and did not change', () => {
        const problems = explanationProblems({ file: FILE, questions: [explained] }, [explained], new Map());

        expect(problems).toEqual([]);
    });

    it('fails a new question whose explanation is spaces only', () => {
        const added = { ...plain, question: 'Other one?', explanation: '  ' };

        const problems = explanationProblems({ file: FILE, questions: [plain, added] }, [plain], new Map());

        expect(problems).toEqual(['QQ031 x-questions/a.ts #2: a new or changed question has no explanation']);
    });

    it('fails a question that lost its explanation while its words stayed', () => {
        const after = { ...explained, explanation: undefined };

        const problems = explanationProblems({ file: FILE, questions: [after] }, [explained], new Map());

        expect(problems).toEqual(['QQ031 x-questions/a.ts #1: the explanation of the question was deleted']);
    });

    it('passes a new question whose explanation is approved', () => {
        const problems = explanationProblems({ file: FILE, questions: [explained] }, [], approved);

        expect(problems).toEqual([]);
    });

    it.each(['setup', 'question', 'a', 'b', 'c', 'e', 'explanation'])('removes the approval when the %s changes', field => {
        const rewritten = { ...explained, [field]: 'changed' };

        const problems = explanationProblems({ file: FILE, questions: [rewritten] }, [explained], approved);

        expect(problems).toEqual([NOT_APPROVED]);
    });

    it('removes the approval of a cosmetic edit that keeps the id', () => {
        const before = { ...explained, id: 'Ejt4I3JOPmor' };
        const after = { ...before, c: 'c, in full words' };

        const problems = explanationProblems({ file: FILE, questions: [after] }, [before], approved);

        expect(problems).toEqual([NOT_APPROVED]);
    });

    it('removes the approval when only the evidence claims change', () => {
        const before = { ...explained, intent: { ...INTENT, evidenceClaimIds: ['x-1'] } };
        const after = { ...explained, intent: { ...INTENT, evidenceClaimIds: ['x-2'] } };
        const statuses = new Map([[explanationKeyOf(before), 'approved']]);

        const problems = explanationProblems({ file: FILE, questions: [after] }, [before], statuses);

        expect(problems).toEqual([NOT_APPROVED]);
    });

    it('keeps the approval when only the order of the evidence claims changes', () => {
        const before = { ...explained, intent: { ...INTENT, evidenceClaimIds: ['x-1', 'x-2'] } };
        const after = { ...explained, intent: { ...INTENT, evidenceClaimIds: ['x-2', 'x-1'] } };
        const statuses = new Map([[explanationKeyOf(before), 'approved']]);

        const problems = explanationProblems({ file: FILE, questions: [after] }, [], statuses);

        expect(problems).toEqual([]);
    });

    it('passes an old question that no review read when only its evidence claims change', () => {
        const after = { ...explained, intent: { ...INTENT, evidenceClaimIds: ['x-1'] } };

        const problems = explanationProblems({ file: FILE, questions: [after] }, [explained], new Map());

        expect(problems).toEqual([]);
    });

    it('fails a new question whose explanation is blocked', () => {
        const blocked = new Map([[explanationKeyOf(explained), 'blocked']]);

        const problems = explanationProblems({ file: FILE, questions: [explained] }, [], blocked);

        expect(problems).toEqual(["QQ031 x-questions/a.ts #1: the explanation review gave the status 'blocked'. Correct the explanation, and review it again"]);
    });
});

describe('explanationKeyOf', () => {
    it('gives a question with no claim the key that an old review recorded', () => {
        expect(explanationKeyOf(explained)).toBe('WElZYCeEEyhD');
    });
});

describe('explanationStatuses', () => {
    let root: string;

    beforeEach(() => {
        root = mkdtempSync(path.join(tmpdir(), 'explanation-statuses-'));
    });

    afterEach(() => {
        rmSync(root, { recursive: true, force: true });
    });

    function record(folder: string, results: object[]): void {
        mkdirSync(path.join(root, folder), { recursive: true });
        writeFileSync(path.join(root, folder, 'explanation-results.json'), JSON.stringify({ results }));
    }

    it('is empty for a folder that does not exist', () => {
        const statuses = explanationStatuses(path.join(root, 'nowhere'));

        expect([...statuses]).toEqual([]);
    });

    it.each([
        ['is not JSON', '{"results": ['],
        ['has no list of results', '{}'],
    ])('names the file when it %s', (_, text) => {
        writeFileSync(path.join(root, 'explanation-results.json'), text);

        expect(() => explanationStatuses(root)).toThrow(`cannot read ${path.join(root, 'explanation-results.json')}: `);
    });

    it('keeps the status that is not approved when two files disagree, in each order', () => {
        record('bank/1', [{ explanationKey: 'one', status: 'approved' }, { explanationKey: 'two', status: 'blocked' }]);
        record('bank/2', [{ explanationKey: 'one', status: 'revise' }, { explanationKey: 'two', status: 'approved' }]);

        const statuses = explanationStatuses(root);

        expect(Object.fromEntries(statuses)).toEqual({ one: 'revise', two: 'blocked' });
    });

    it('keeps the approval of an older brief for a reader that names no version', () => {
        record('bank/1', [{ explanationKey: 'one', promptVersion: 'explanation-brief-1', status: 'approved' }]);

        const statuses = explanationStatuses(root);

        expect(Object.fromEntries(statuses)).toEqual({ one: 'approved' });
    });

    it.each([
        ['an approval of the present brief', 'explanation-brief-2', 'approved', 'approved'],
        ['a second approval of the older brief', 'explanation-brief-1', 'approved', 'approved by an older brief'],
        ['a rejection', 'explanation-brief-1', 'blocked', 'blocked'],
    ])('joins an approval of an older brief with %s, in each order', (_, promptVersion, status, expected) => {
        const older = { promptVersion: 'explanation-brief-1', status: 'approved' };
        record('bank/1', [{ explanationKey: 'one', ...older }, { explanationKey: 'two', promptVersion, status }]);
        record('bank/2', [{ explanationKey: 'one', promptVersion, status }, { explanationKey: 'two', ...older }]);

        const statuses = explanationStatuses(root, 'explanation-brief-2');

        expect(Object.fromEntries(statuses)).toEqual({ one: expected, two: expected });
    });

    it('takes an approval of an older brief for an unchanged question, and not for a new one', () => {
        record('bank/1', [{ explanationKey: 'WElZYCeEEyhD', promptVersion: 'explanation-brief-1', status: 'approved' }]);
        const statuses = explanationStatuses(root, 'explanation-brief-2');

        const ofUnchanged = explanationProblems({ file: FILE, questions: [explained] }, [explained], statuses);
        const ofNew = explanationProblems({ file: FILE, questions: [explained] }, [], statuses);

        expect(ofUnchanged).toEqual([]);
        expect(ofNew).toEqual(['QQ031 x-questions/a.ts #1: an older brief approved the explanation, and a new or changed question needs the present brief. Run the explanation review of reviewing-question-clarity']);
    });

    it('gives no approval of an older brief to a question that changed', () => {
        record('bank/1', [{ explanationKey: 'WElZYCeEEyhD', promptVersion: 'explanation-brief-1', status: 'approved' }]);
        const changed = { ...explained, setup: 'It fails twice.' };

        const problems = explanationProblems({ file: FILE, questions: [changed] }, [explained], explanationStatuses(root));

        expect(problems).toEqual([NOT_APPROVED]);
    });
});
