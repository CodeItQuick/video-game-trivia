import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readBankFile } from '../../scripts/read-bank.mjs';
import { DRAFT } from './present-review.mjs';
import { Repository } from './repository.mjs';

const COMMAND = path.join(import.meta.dirname, '../../scripts/rank-questions.mjs');
const BANK = path.join(import.meta.dirname, '../../src/vibe-coding-questions');
const clean = { question: 'Which one?', a: 'one', b: 'two', c: 'three', e: 'four', id: 'clean-one' };
// 104 words, and the intent asks only for recall.
const disguised = {
    ...clean, id: 'long-one', question: 'Which one of them?', setup: 'word '.repeat(96),
    intent: { learningObjective: 'Name the pattern.', needsSoftwareKnowledge: true, reasoning: 'recall', requiredKnowledge: ['Patterns'] },
};
const twice = { question: 'Which other one?', a: 'one', b: 'One.', c: 'three', e: 'four' };

describe('node domain/scripts/rank-questions.mjs', { timeout: 60_000 }, () => {
    let repository;

    beforeEach(() => {
        repository = new Repository();
        repository.writeBank([clean, twice]);
    });

    afterEach(() => {
        repository.remove();
    });

    it('lists the questions of one file with the findings, and names a question with no known defect apart', () => {
        const { status, stdout } = repository.run(COMMAND, 'domain/src/area-questions/rookie.ts');

        expect(stdout).toMatch(/^1\. \S+rookie\.ts #2 {2}critical {2}\d+ words, depth unknown\n {5}blocking {2}QQ001 /m);
        expect(stdout).toContain('Unproven: 1. No check found a defect');
        expect(stdout).toMatch(/^Unproven.+\n {2}\S+rookie\.ts #1$/m);
        expect(stdout).toContain('Keep: 0. ');
        expect(stdout).toContain('No --usage file');
        expect(status).toBe(0);
    });

    it('reads the displays and the reports by the key of a question', () => {
        repository.write('usage.json', JSON.stringify({ displays: { 'clean-one': 7 }, reports: { 'clean-one': 1 } }));

        const { stdout } = repository.run(COMMAND, 'domain/src/area-questions', '--usage', 'usage.json', '--json');

        const [file] = JSON.parse(stdout).files;
        expect(file).toMatchObject({ critical: 1, defect: 1, unproven: 0, displays: 7, reports: 1 });
    });

    it('puts a long question with a low depth after a critical one, and gives null for an unknown metric', () => {
        repository.writeBank([clean, disguised, twice]);

        const { effort, questions } = JSON.parse(repository.run(COMMAND, 'domain/src/area-questions', '--json').stdout);

        expect(questions.map(one => [one.questionKey, one.level])).toEqual([['k3akvYqWKHl0', 'critical'], ['long-one', 'disguised'], ['clean-one', 'unproven']]);
        expect(questions[1].measured).toMatchObject({ setupWords: 96, totalWords: 104, limitsPassed: ['setup', 'total'] });
        expect(JSON.stringify(questions[1].judged)).toBe('{"defensibleAnswers":null,"distractorsArePlausible":null,"difficulty":null,"readingEffort":null,"developerFindsAnswer":null,"outsiderFindsAnswer":null,"assumedKnowledge":null,"answerLeaks":null,"unnecessaryContext":null}');
        expect(effort.high).toEqual({ low: 1, enough: 0, unknown: 0 });
    });

    it('gives the lessons that teach the claim behind a key', () => {
        const { questions } = JSON.parse(repository.run(COMMAND, path.join(import.meta.dirname, '../../src/llm-apis-questions/junior.ts'), '--json').stdout);

        expect(questions.find(one => one.questionKey === 'LKV2xRQ2z88A').lessons).toEqual(['reason-first-format-second']);
    });

    it('reads the judgment of the review that read the present words', () => {
        const [reviewed] = readBankFile(`${DRAFT}.ts`).questions;
        repository.writeBank([reviewed], 'domain/src/llm-apis-questions/senior.ts');

        const { questions } = JSON.parse(repository.run(COMMAND, 'domain/src/llm-apis-questions', '--json').stdout);

        expect(questions).toMatchObject([{ judged: { defensibleAnswers: 1, distractorsArePlausible: false }, depth: { level: 'unknown' } }]);
    });

    it('knows the file with which a first role test starts', () => {
        const { stdout } = repository.run(COMMAND, BANK, '--json');

        const first = JSON.parse(stdout).files.filter(one => one.isFirst).map(one => one.file);
        expect(first).toEqual(['domain/src/vibe-coding-questions/junior.ts']);
    });

    it('exits 2 for a usage file that does not exist', () => {
        const { status, stderr } = repository.run(COMMAND, 'domain/src/area-questions', '--usage', 'absent.json');

        expect(stderr).toContain('absent.json');
        expect(status).toBe(2);
    });
});
