import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CheckQuestionsRepository } from './support/check-questions-repository.js';

const which = { question: 'Which one?', a: 'a', b: 'b', c: 'c', e: 'e', mmr: 100, tags: ['one', 'two'] };
const other = { question: 'Other one?', a: 'v', b: 'w', c: 'x', e: 'z', mmr: 100, tags: ['one', 'two'] };
const intent = {
    learningObjective: 'Name the cause of a test that fails only inside the suite',
    assessmentType: 'diagnosis',
    intendedAudience: 'a junior tester',
    requiredKnowledge: [],
    essentialContext: [],
    evidenceClaimIds: ['area-1'],
    distractors: ['a', 'b', 'e'].map(optionId => ({
        optionId, misconception: 'A belief', whyPlausible: 'A reason', whyIncorrect: 'A fact', isInvented: true,
    })),
    needsSoftwareKnowledge: false,
    reasoning: 'apply',
};

const approvalBy = (promptVersion: string) => JSON.stringify({ results: [{ explanationKey: 'xXzf2KSlhuRL', promptVersion, status: 'approved' }] });

// Each run starts git and ts-node, which take seconds on a busy computer.
describe('npm run check-questions', { timeout: 60_000 }, () => {
    let repository: CheckQuestionsRepository;

    beforeEach(() => {
        repository = new CheckQuestionsRepository();
    }, 60_000);

    afterEach(() => {
        repository.remove();
    });

    it('exits 0 for a bank whose claim is in the ledger of the area', () => {
        repository.writeBank([which, { ...other, intent }]);

        const run = repository.check();

        expect(run.output).toBe('2 questions in 1 banks checked, 0 problem(s)\n');
        expect(run.exitCode).toBe(0);
    });

    it('exits 1 and names the problem for a claim that no ledger holds', () => {
        repository.writeBank([{ ...which, intent: { ...intent, evidenceClaimIds: ['area-9'] } }]);

        const run = repository.check();

        expect(run.errors).toContain("QQ029 area-questions/rookie.ts #1: the claim 'area-9' is not in the ledger of the area");
        expect(run.exitCode).toBe(1);
    });

    it('exits 1 for a claim that the ledger grades as folklore', () => {
        repository.writeBank([{ ...which, intent: { ...intent, evidenceClaimIds: ['area-2'] } }]);

        const run = repository.check();

        expect(run.errors).toBe("QQ029 area-questions/rookie.ts #1: the claim 'area-2' has the grade 'folklore', and the evidence of the key is strong or moderate\n");
        expect(run.exitCode).toBe(1);
    });

    it('exits 1 for a block of code that does not parse', () => {
        repository.writeBank([{ ...which, setup: '```json\n{ "retries": 3, }\n```' }]);

        const run = repository.check();

        expect(run.errors).toContain('area-questions/rookie.ts #1: the json block of the setup has a syntax error');
        expect(run.exitCode).toBe(1);
    });

    it('exits 1 for a malformed table', () => {
        repository.writeBank([{ ...which, setup: '| Plan | Cost |\n| --- | --- |\n| A |' }]);

        const run = repository.check();

        expect(run.errors).toContain('area-questions/rookie.ts #1: a table of the setup is malformed');
        expect(run.exitCode).toBe(1);
    });

    it('compares --since with the commit where the branch left the ref', () => {
        repository.writeBank([which]);
        repository.commit();
        repository.git('switch', '--quiet', '--create', 'topic');
        repository.writeBank([which, { ...other, intent, explanation: 'Because x is true.' }]);
        repository.write('docs/question-quality/reviews/area/explanation-results.json', approvalBy('explanation-brief-2'));
        repository.commit();
        repository.git('switch', '--quiet', 'main');
        repository.writeBank([{ ...which, question: 'Which one of these?' }]);
        repository.commit();
        repository.git('switch', '--quiet', 'topic');

        const run = repository.check('--since', 'main');

        expect(run.output).toBe('2 questions in 1 banks checked, 0 problem(s)\n');
        expect(run.exitCode).toBe(0);
    });

    it('exits 1 with --since for a new question whose explanation only an older brief approved', () => {
        repository.writeBank([which]);
        repository.commit();
        repository.writeBank([which, { ...other, intent, explanation: 'Because x is true.' }]);
        repository.write('docs/question-quality/reviews/area/explanation-results.json', approvalBy('explanation-brief-1'));

        const run = repository.check('--since', 'main');

        expect(run.errors).toBe('QQ031 area-questions/rookie.ts #2: an older brief approved the explanation, and a new or changed question needs the present brief. Run the explanation review of reviewing-question-clarity\n');
        expect(run.exitCode).toBe(1);
    });

    it('exits 1 with --since for a question that the branch added with no intent', () => {
        repository.writeBank([which]);
        repository.commit();
        repository.writeBank([which, other]);

        const run = repository.check('--since', 'main');

        expect(run.errors).toContain('QQ027 area-questions/rookie.ts #2: a new or changed question has no learning objective');
        expect(run.errors).toContain('QQ028 area-questions/rookie.ts #2: no rationale for the wrong answer a, b, e.');
        expect(run.errors).toContain('QQ031 area-questions/rookie.ts #2: a new or changed question has no explanation');
        expect(run.errors).toContain('QQ037 area-questions/rookie.ts #2: the intent does not state needsSoftwareKnowledge and reasoning');
        expect(run.output).toBe('2 questions in 1 banks checked, 4 problem(s)\n');
        expect(run.exitCode).toBe(1);
    });

    it('exits 0 with --since for an old question that moved to another file of the bank', () => {
        repository.writeBank([which, other]);
        repository.writeBank([{ ...which, question: 'Which old one?' }], 'staff');
        repository.commit();
        repository.writeBank([which]);
        repository.writeBank([{ ...which, question: 'Which old one?' }, other], 'staff');

        const run = repository.check('--since', 'main');

        expect(run.output).toBe('3 questions in 1 banks checked, 0 problem(s)\n');
        expect(run.exitCode).toBe(0);
    });

    it('exits 1 with --since for a wrong answer that changed and kept its old rationale', () => {
        repository.writeBank([{ ...which, intent }]);
        repository.commit();
        repository.writeBank([{ ...which, intent, a: 'changed' }]);

        const run = repository.check('--since', 'main');

        expect(run.errors).toContain('QQ028 area-questions/rookie.ts #1: the wrong answer a changed and its rationale did not.');
        expect(run.exitCode).toBe(1);
    });

    it('exits 1 with --since for a ref that git does not know', () => {
        repository.writeBank([which]);
        repository.commit();

        const run = repository.check('--since', 'nowhere');

        expect(run.errors).toContain("--since needs a git ref that shares history with HEAD, and 'nowhere' is not one");
        expect(run.exitCode).toBe(1);
    });

    it('prints the key of each question with --keys', () => {
        repository.writeBank([which, { ...other, id: 'Ejt4I3JOPmor-2' }]);

        const run = repository.check('--keys', 'src/area-questions/rookie.ts');

        expect(run.output).toBe('#1  OeEdsz2vfPkU  Which one?\n#2  Ejt4I3JOPmor-2  Other one?\n');
        expect(run.exitCode).toBe(0);
    });

    it('exits 1 with --keys for a file that is no bank', () => {
        repository.write('domain/src/area-categories.ts', 'export const AREA = 1;\n');

        const run = repository.check('--keys', 'src/area-categories.ts');

        expect(run.errors).toContain('is not a bank');
        expect(run.exitCode).toBe(1);
    });
});
