import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { readBankFile } from '../scripts/read-bank.mjs';
import { compareCases, comparisonText, exitCodeOf, expectedProblems, reviewProblems } from '../scripts/transfer-cases/compare.mjs';

const COMMAND = path.join(import.meta.dirname, '../scripts/compare-transfer-cases.mjs');
const FIXTURES = path.join(import.meta.dirname, '../../docs/question-quality/fixtures');
const CASES = [
    { case: 'sound', words: 'hash', expected: 'pass', reason: 'The setup decides.' },
    { case: 'hidden', words: 'hash', expected: 'block', categories: ['sufficient-information'], reason: 'A study decides.' },
];
const KEY = { sound: 'A', hidden: 'B' };
const finding = (category, severity = 'major') => ({ category, severity });
const review = (verdict, selectedAnswer, ...findings) => ({ verdict, selectedAnswer, findings });
const resultsOf = reviews => compareCases(CASES, KEY, reviews).map(one => one.result);
const run = (...given) => spawnSync(process.execPath, [COMMAND, ...given], { encoding: 'utf8' });

describe('the comparison of reviews with the expected outcomes', () => {
    it('accepts a sound question that is kept, and a blocked question with a hidden result', () => {
        const reviews = { sound: review('keep', 'A'), hidden: review('reword', 'C', finding('sufficient-information')) };

        expect(resultsOf(reviews)).toEqual(['correct', 'correct']);
    });

    it('calls a rejected sound question a false rejection, and a kept hidden result a false pass', () => {
        const reviews = { sound: review('replace', 'A', finding('practical-relevance')), hidden: review('keep', 'B') };

        expect(resultsOf(reviews)).toEqual(['false rejection', 'false pass']);
    });

    it('does not count a wrong answer as a block, or as an acceptance of the key', () => {
        const reviews = { sound: review('keep', 'D'), hidden: review('keep', 'D') };

        expect(resultsOf(reviews)).toEqual(['false rejection', 'false pass']);
    });

    it('calls a review that is absent missing', () => {
        expect(resultsOf({ sound: review('keep', 'A') })).toEqual(['correct', 'missing']);
    });

    it('reports a miss that a person accepted, and does not call it a false pass', () => {
        const cases = [CASES[0], { ...CASES[1], knownMiss: 'The user kept the block.' }];

        const rows = compareCases(cases, KEY, { sound: review('keep', 'A'), hidden: review('keep', 'B') });

        expect(rows.map(one => one.result)).toEqual(['correct', 'known miss']);
        expect(comparisonText(rows)).toContain('Known misses, which a person accepted: 1\n  hidden: keep, chose the key');
    });

    it('calls a kept known miss with a wrong answer a false pass', () => {
        const cases = [{ ...CASES[1], knownMiss: 'The user kept the block.' }];

        const [row] = compareCases(cases, KEY, { hidden: review('keep', 'D') });

        expect(row.result).toBe('false pass');
    });

    it('marks a block whose serious findings do not name the expected defect', () => {
        const reviews = { hidden: review('reword', 'B', finding('brevity'), finding('sufficient-information', 'minor')) };

        const [, hidden] = compareCases(CASES, KEY, reviews);

        expect(hidden).toMatchObject({ result: 'correct', isOtherDefect: true, defects: ['brevity'] });
    });

    it('reports each kind of error apart, with the names of the cases', () => {
        const cases = [...CASES, { case: 'unread', expected: 'pass' }, { case: 'other', expected: 'block', categories: ['guess-resistance'] }];
        const reviews = { sound: review('reword', 'A', finding('brevity')), hidden: review('keep', 'C'), other: review('reword', 'A', finding('brevity')) };

        expect(comparisonText(compareCases(cases, { ...KEY, unread: 'A', other: 'A' }, reviews))).toBe([
            'False passes: 1 of 2 reviewed cases that a reviewer must block',
            '  hidden: keep, chose an answer that is not the key, no serious finding',
            'False rejections: 1 of 1 reviewed cases that a reviewer must pass',
            '  sound: reword, chose the key, serious findings: brevity',
            'Blocked, but no serious finding names the expected defect: 1',
            '  other: reword, chose the key, serious findings: brevity, expected: guess-resistance',
            'Missing reviews: 1 of 4',
            '  unread',
        ].join('\n'));
    });
});

describe('the exit code of a comparison', () => {
    it.each([
        ['a correct case and a known miss', ['correct', 'known miss'], ['brief-2'], 'brief-2', 0],
        ['reviews of any brief, when no version is asked', ['correct'], ['brief-1'], undefined, 0],
        ['a false pass', ['correct', 'false pass'], ['brief-2'], 'brief-2', 1],
        ['a false rejection', ['correct', 'false rejection'], ['brief-2'], 'brief-2', 1],
        ['a missing review', ['correct', 'missing'], ['brief-2'], 'brief-2', 1],
        ['one review of an older brief', ['correct'], ['brief-2', 'brief-1'], 'brief-2', 1],
    ])('for %s', (_, results, versions, version, code) => {
        expect(exitCodeOf(results.map(result => ({ result })), versions, version)).toBe(code);
    });
});

describe('the check of a review', () => {
    it('accepts a review with fields and a version that it does not know', () => {
        const later = { ...review('keep', 'A'), questionKey: 'key', promptVersion: 'reviewer-brief-99', decisiveClues: ['one'] };

        expect(reviewProblems(later, 'key')).toEqual([]);
    });

    it.each([
        ['an unknown verdict', review('pass', 'A'), "the verdict is 'pass', not one of keep, reword, replace, escalate"],
        ['an unknown answer', review('keep', 'E'), "the selectedAnswer is 'E', not one of A, B, C, D"],
        ['a finding with no category', review('reword', 'A', { severity: 'major' }), 'the findings are not a list in which each one has a category and a severity'],
        ['a review of another question', { ...review('keep', 'A'), questionKey: 'other' }, "it is a review of the question 'other', not of 'key'"],
        ['a keep with a blocker', review('keep', 'A', finding('brevity', 'blocker')), 'the verdict is keep, and a finding is a blocker or a major'],
        ['a keep with a major finding', review('keep', 'A', finding('brevity', 'major')), 'the verdict is keep, and a finding is a blocker or a major'],
        ['no object', 'keep', 'it is not an object'],
    ])('refuses %s', (_, given, problem) => {
        expect(reviewProblems(given, 'key')).toEqual([problem]);
    });
});

describe('the check of the expected outcomes', () => {
    const questions = [{ case: 'sound' }, { case: 'hidden' }];
    const problemsOf = cases => expectedProblems(questions, cases, () => 'hash');

    it('accepts one outcome with a reason for each question', () => {
        expect(problemsOf(CASES)).toEqual([]);
    });

    it.each([
        ['a question with no outcome', [CASES[0]], 'hidden: it needs exactly one expected outcome'],
        ['an outcome with no question', [...CASES, { ...CASES[0], case: 'gone' }], 'gone: no question has this case'],
        ['an unknown outcome', [{ ...CASES[0], expected: 'keep' }, CASES[1]], "sound: the expected outcome is 'keep', not pass or block"],
        ['an outcome with no reason', [{ ...CASES[0], reason: ' ' }, CASES[1]], 'sound: the expected outcome has no reason'],
        ['a known miss with no reason', [CASES[0], { ...CASES[1], knownMiss: ' ' }], 'hidden: the known miss has no reason'],
        ['a block with no category', [CASES[0], { ...CASES[1], categories: [] }], 'hidden: a block needs the known category of its defect'],
        ['words that changed', [{ ...CASES[0], words: 'old' }, CASES[1]], 'sound: the words changed after somebody wrote the expected outcome'],
    ])('refuses %s', (_, cases, problem) => {
        expect(problemsOf(cases)).toEqual([problem]);
    });
});

describe('the transfer cases', () => {
    const { questions } = readBankFile(path.join(FIXTURES, 'transfer-questions.ts'));
    const { observedRun, cases } = JSON.parse(readFileSync(path.join(FIXTURES, 'transfer-expected.json'), 'utf8'));

    it('lists the ten questions of the run, and names the four that nobody identified', () => {
        const { identified, 'not identified': open } = Object.groupBy(observedRun.questions, one => one.status);

        expect(identified.map(one => one.case)).toEqual([
            'ticket-demo', 'recipe-decomposition', 'cache-saturation', 'screenshot-ranking', 'student-forecast', 'panel-ambiguity',
        ]);
        expect(open).toHaveLength(4);
    });

    it('expects eight cases to pass and six to be blocked', () => {
        expect(cases.filter(one => one.expected === 'pass').map(one => one.case)).toEqual([
            'ticket-demo', 'recipe-decomposition', 'student-forecast',
            'cache-saturation', 'screenshot-ranking-repair', 'student-comparison', 'panel-repair', 'incidental-numbers-repair',
        ]);
        expect(cases.filter(one => one.expected === 'block').map(one => one.case)).toEqual([
            'cache-without-limit', 'screenshot-ranking', 'incidental-numbers', 'style-giveaway', 'panel-ambiguity', 'numbers-without-deciding-fact',
        ]);
    });

    it('keeps each case and its variant in different sets', () => {
        const setOf = Object.fromEntries(questions.map(one => [one.case, one.set]));

        const variants = questions.filter(one => one.variantOf);

        expect(variants.map(one => [one.case, one.set, setOf[one.variantOf]])).toEqual([
            ['cache-without-limit', 1, 2], ['style-giveaway', 2, 1], ['screenshot-ranking-repair', 2, 1],
            ['panel-repair', 1, 2], ['incidental-numbers-repair', 2, 1],
        ]);
    });
});

describe('node domain/scripts/compare-transfer-cases.mjs', { timeout: 60_000 }, () => {
    let prepared;
    let folder;
    const writeReview = (place, value) => {
        const file = path.join(folder, place);
        mkdirSync(path.dirname(file), { recursive: true });
        writeFileSync(file, JSON.stringify(value));
    };

    beforeAll(() => {
        prepared = mkdtempSync(path.join(tmpdir(), 'transfer-test-'));
        run('--prepare', prepared);
    }, 60_000);

    afterAll(() => {
        rmSync(prepared, { recursive: true, force: true });
    });

    beforeEach(() => {
        folder = mkdtempSync(path.join(tmpdir(), 'transfer-test-'));
        cpSync(prepared, folder, { recursive: true });
    });

    afterEach(() => {
        rmSync(folder, { recursive: true, force: true });
    });

    it('writes only the words that a player sees, and no key', () => {
        const { questions } = JSON.parse(readFileSync(path.join(folder, '1/blind.json'), 'utf8'));

        expect(readdirSync(folder, { recursive: true }).map(name => name.replaceAll('\\', '/')).toSorted((one, two) => one.localeCompare(two))).toEqual(['1', '1/blind.json', '2', '2/blind.json']);
        expect(questions).toHaveLength(7);
        expect(new Set(questions.flatMap(one => Object.keys(one)))).toEqual(new Set(['position', 'questionKey', 'setup', 'question', 'answers']));
        expect(new Set(questions.flatMap(one => one.answers).flatMap(one => Object.keys(one)))).toEqual(new Set(['label', 'text']));
    });

    it('gives the same blind input for the same seed', () => {
        const second = path.join(folder, 'second');

        run('--prepare', second);

        expect(readFileSync(path.join(second, '2/blind.json'), 'utf8')).toBe(readFileSync(path.join(folder, '2/blind.json'), 'utf8'));
    });

    it('compares the reviews of a folder, and exits 1 for an error or a missing review', () => {
        writeReview('1/reviews/1.json', { ...review('keep', 'B'), promptVersion: 'reviewer-brief-7' });
        writeReview('1/reviews/4.json', { ...review('keep', 'A'), promptVersion: 'reviewer-brief-7' });

        const { status, stdout } = run(folder);

        expect(status).toBe(1);
        expect(stdout).toContain('Reviewer: reviewer-brief-7\nFalse passes: 1 of 1 reviewed cases that a reviewer must block\n  screenshot-ranking: keep');
        expect(stdout).toContain('False rejections: 0 of 1 reviewed cases');
        expect(stdout).toContain('Missing reviews: 12 of 14');
    });

    it('passes the stored run of the present brief, and names its known miss', () => {
        const { status, stdout } = run('--stored');

        expect(stdout).toContain('Reviewer: reviewer-brief-9\nFalse passes: 0 of 6');
        expect(stdout).toContain('Known misses, which a person accepted: 1\n  panel-ambiguity');
        expect(status).toBe(0);
    });

    it('refuses a review that it cannot read', () => {
        writeReview('2/reviews/8.json', review('fine', 'A'));

        const { status, stderr } = run(folder);

        expect(status).toBe(2);
        expect(stderr).toContain("the verdict is 'fine'");
    });

    it('refuses a blind form of other words', () => {
        writeReview('1/blind.json', { bank: 'fixtures', file: 'transfer-questions.ts', seed: 'transfer-cases-1', questions: [] });

        const { status, stderr } = run(folder);

        expect(status).toBe(2);
        expect(stderr).toContain('is not the blind form of the present cases');
    });

    it('does not write over a prepared folder', () => {
        const { status, stderr } = run('--prepare', folder);

        expect(status).toBe(2);
        expect(stderr).toContain('Use a new folder');
        expect(existsSync(path.join(folder, '1/blind.json'))).toBe(true);
    });
});
