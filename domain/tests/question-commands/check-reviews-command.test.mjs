import { cpSync, rmSync } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setupReasons } from '../../../.claude/skills/sharpening-quiz-questions/scripts/word-budgets.mjs';
import { readBankFile } from '../../scripts/read-bank.mjs';
import { changeJson, DRAFT, questionOfReview, REVIEWS, reviewWithPresentBrief } from './present-review.mjs';
import { Repository } from './repository.mjs';

const COMMAND = path.join(import.meta.dirname, '../../scripts/check-reviews.mjs');
const BANK = 'domain/src/llm-apis-questions/senior.ts';
const CATALOGUE = 'docs/learning-objectives/llm_apis.json';
const old = { question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four' };
// The key of a player and the hash of the words are the same text for a question with no `id`.
const mapped = version => ({ questions: [{ questionKey: 'OJWbrPK/VrZ/', version, file: 'senior.ts', objectiveId: 'llm_apis.tune', scenarioId: 'new-mix' }] });

describe('node domain/scripts/check-reviews.mjs', { timeout: 60_000 }, () => {
    let repository;
    let review;
    let approved;

    beforeEach(() => {
        repository = new Repository();
        review = path.join(repository.root, 'docs/question-quality/reviews/llm-apis-questions/draft');
        cpSync(DRAFT, review, { recursive: true });
        [approved] = readBankFile(`${DRAFT}.ts`).questions;
        repository.writeBank([old], BANK);
        repository.commit();
    });

    afterEach(() => {
        repository.remove();
    });

    const check = () => repository.run(COMMAND, '--root', repository.root, '--since', 'main');

    it('exits 0 for a branch with no change, also when nobody reviewed the old questions', () => {
        const { status, stdout } = check();

        expect(stdout).toBe('No question has new words, a new objective or new claims\n');
        expect(status).toBe(0);
    });

    it('exits 0 for a new reasoning question that the present reviews approved', () => {
        reviewWithPresentBrief(review);
        repository.writeBank([old, approved], BANK);

        const { status, stdout } = check();

        expect(stdout).toBe('1 changed question(s) checked against reviewer-brief-9 and rubric-3, 0 finding(s)\n');
        expect(status).toBe(0);
    });

    it('exits 1 for a new question that an older brief approved', () => {
        repository.writeBank([old, approved], BANK);

        const { status, stdout } = check();

        expect(stdout).toContain('QQ035 llm-apis-questions/senior.ts #2: reviewer-brief-7 and rubric-1 approved it, and a changed question needs reviewer-brief-9 and rubric-3');
        expect(status).toBe(1);
    });

    it('exits 1 when the words changed after the review', () => {
        reviewWithPresentBrief(review);
        repository.writeBank([old, { ...approved, c: 'Another key' }], BANK);

        const { status, stdout } = check();

        expect(stdout).toContain('QQ035 llm-apis-questions/senior.ts #2: no finished review approves the present question: no blind review of it is finished');
        expect(status).toBe(1);
    });

    // QUIZ-1338. A length warning is gone when a fact is gone, so the approval must be gone too.
    it('exits 1 when an author deletes a fact of the setup to remove a length warning', () => {
        reviewWithPresentBrief(review);
        const facts = approved.setup.split(/(?<=\.) /);
        const shorter = { ...approved, setup: facts.slice(1).join(' ') };
        const budgets = { setupWords: { targetMin: 1, targetMax: 1, limit: approved.setup.split(/\s+/).length - 1 } };
        repository.writeBank([old, shorter], BANK);

        const { status, stdout } = check();

        expect(setupReasons(approved, budgets)[0].pastLimit).toBe(true);
        expect(setupReasons(shorter, budgets)[0].pastLimit).toBeUndefined();
        expect(stdout).toContain('QQ035 llm-apis-questions/senior.ts #2: no finished review approves the present question');
        expect(status).toBe(1);
    });

    it('exits 1 when the evidence review did not run', () => {
        reviewWithPresentBrief(review);
        rmSync(path.join(review, 'scope'), { recursive: true });
        repository.writeBank([old, approved], BANK);

        const { status, stdout } = check();

        expect(stdout).toContain('QQ035 llm-apis-questions/senior.ts #2: no finished review approves the present question: the evidence scope review did not run');
        expect(status).toBe(1);
    });

    it('exits 1 for a new question that a present review rejected', () => {
        const flag = { aspect: 'population', standing: 'wider', explanation: 'Only one model.', suggestedFix: 'Name the model.' };
        changeJson(path.join(review, 'scope/scope-results.json'), record => ({ ...record, results: record.results.map(one => ({ ...one, passes: false, flags: [flag] })) }));
        reviewWithPresentBrief(review);
        repository.writeBank([old, approved], BANK);

        const { status, stdout } = check();

        expect(stdout).toContain('QQ036 llm-apis-questions/senior.ts #2: The review asks for a revision.');
        expect(status).toBe(1);
    });

    it('asks for a new review of a new question that an older brief rejected', () => {
        cpSync(path.join(REVIEWS, 'senior-90'), path.join(path.dirname(review), 'original'), { recursive: true });
        repository.writeBank([old, questionOfReview(path.join(REVIEWS, 'senior-90'))], BANK);

        const { status, stdout } = check();

        expect(stdout).toContain('QQ035 llm-apis-questions/senior.ts #2: reviewer-brief-7 and rubric-1 rejected it, and a changed question needs reviewer-brief-9 and rubric-3');
        expect(status).toBe(1);
    });

    // E105, finding H5. The words stay the same, and the review read the old objective and the old claims.
    it.each([
        ['another objective', { learningObjective: 'Name a setting that the vendor fixed.' }, 'the objective or the type changed after the review'],
        ['another claim', { evidenceClaimIds: ['llm_apis-01'] }, 'the claims changed after the evidence scope review'],
    ])('exits 1 for a reviewed question with the same words and %s', (_, changed, why) => {
        reviewWithPresentBrief(review);
        repository.writeBank([old, approved], BANK);
        repository.commit();
        repository.writeBank([old, { ...approved, intent: { ...approved.intent, ...changed } }], BANK);

        const { status, stdout } = check();

        expect(stdout).toBe(`QQ035 llm-apis-questions/senior.ts #2: no finished review approves the present question: ${why}\n1 changed question(s) checked against reviewer-brief-9 and rubric-3, 1 finding(s)\n`);
        expect(status).toBe(1);
    });

    it.each([
        ['no entry in the mapping', { questions: [] }, 'the mapping of the area gives the question no objective'],
        ['a mapping of older words', mapped('OldOldOldOld'), 'the mapping holds the version OldOldOldOld, and the present words have the version OJWbrPK/VrZ/'],
    ])('exits 1 for an approved question with %s, when its area has a catalogue', (_, mapping, message) => {
        reviewWithPresentBrief(review);
        repository.write(CATALOGUE, JSON.stringify({ objectives: [{ id: 'llm_apis.tune', situations: [{ id: 'new-mix', pattern: 'A new load' }] }] }));
        repository.write('docs/learning-objectives/mappings/llm_apis.json', JSON.stringify(mapping));
        repository.writeBank([old, approved], BANK);

        const { status, stdout } = check();

        expect(stdout).toContain(`QQ034 llm-apis-questions/senior.ts #2: ${message}\n1 changed question(s)`);
        expect(status).toBe(1);
    });

    it.each([
        ['no ref', [], 'usage: node domain/scripts/check-reviews.mjs --since'],
        ['a ref that git does not know', ['--since', 'no-ref'], "'no-ref' is not one"],
    ])('exits 2 for %s', (_, given, message) => {
        const { status, stderr } = repository.run(COMMAND, '--root', repository.root, ...given);

        expect(stderr).toContain(message);
        expect(status).toBe(2);
    });
});
