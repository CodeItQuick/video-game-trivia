import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { plannedFiles, readDrafts, withDrafts, withEntries } from '../../scripts/bank-drafts.mjs';
import { readBankFile } from '../../scripts/read-bank.mjs';

const DOMAIN = path.join(import.meta.dirname, '../..');
const TS_NODE = path.join(DOMAIN, 'node_modules/ts-node/dist/bin.js');
const BANK = 'domain/src/area-questions/junior.ts';
const LEDGER = 'docs/research/practice/area.md';
const MAPPING = 'docs/learning-objectives/mappings/area.json';

const wrongAnswer = (optionId, question = 'New?') => ({ optionId, misconception: `Belief ${optionId} on ${question}`, whyPlausible: 'It happens.', whyIncorrect: 'The log denies it.', isInvented: true });
const questionOf = (question, evidenceClaimIds, changes = {}) => ({
    format: 'standard', setup: 'It fails.', question, a: `${question} a`, b: `${question} b`, c: `${question} c`, e: `${question} e`,
    mmr: 100, tags: ['Logs', 'Free'], explanation: 'The log says so.',
    intent: {
        learningObjective: 'Choose a log.', assessmentType: 'diagnosis', intendedAudience: 'a developer', requiredKnowledge: ['logs'],
        essentialContext: ['It fails'], evidenceClaimIds, needsSoftwareKnowledge: true, reasoning: 'apply',
        distractors: [wrongAnswer('a', question), wrongAnswer('b', question), wrongAnswer('e', question)],
    },
    ...changes,
});
const withIntent = (question, changes) => ({ ...question, intent: { ...question.intent, ...changes } });

// The stem has single quotes, as in each bank.
const sourceOf = ({ question, ...rest }) => `    {\n        question: '${question}',\n        ${JSON.stringify(rest).slice(1, -1)}\n    },`;
const bankText = (...questions) => `const list = [\n${questions.map(one => sourceOf(one)).join('\n')}\n];\n\nexport default list;\n`.replaceAll('\n', '\r\n');
const draftSource = ([comment, one]) => `    // position ${comment}\n    ${JSON.stringify(one)},`;
const draftText = (...drafts) => `const questions = [\n${drafts.map(draft => draftSource(draft)).join('\n')}\n];\nexport default questions;\n`;

const LEDGER_TEXT = [
    '# Area', '', '- **Area:** area', '- **Maturity:** L3', '- **Banks:** `domain/src/area-questions/{junior,mid}.ts`', '',
    '## Claims ledger', '', '| ID | Claim | Grade | Boundary | Sources | Questions |', '|---|---|---|---|---|---|',
    '| area-01 | One | moderate | Few | [1] | `mid.ts#1:key`, `junior.ts#1:key`, `junior.ts#2:key` |',
    '| area-02 | Two | strong | Few | [1] | `junior.ts#3:key` |',
    '| area-03 | Three | folklore | Few | [1] | — |', '',
    '## Claim ceilings', '', '- `area-02` — 1 — It holds one fact', '',
].join('\n');

const situation = id => ({ id: `area.read-logs.${id}`, pattern: id, description: id });
const CATALOGUE = { area: 'area', objectives: [{ id: 'area.read-logs', situations: [situation('first'), situation('second'), situation('third')] }] };

describe('npm run drafts-to-bank', { timeout: 30_000 }, () => {
    let root;

    const write = (file, text) => {
        mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
        writeFileSync(path.join(root, file), text);
    };
    const read = file => readFileSync(path.join(root, file), 'utf8');
    const three = () => [BANK, LEDGER, MAPPING].map(file => read(file));

    function run(...given) {
        const command = [TS_NODE, '--transpile-only', '--project', 'scripts/tsconfig.json', 'scripts/drafts-to-bank.ts', path.join(root, BANK), path.join(root, 'draft.ts'), '--root', root, ...given];
        const { status, stdout, stderr } = spawnSync(process.execPath, command, { cwd: DOMAIN, encoding: 'utf8' });
        return { exitCode: status, output: stdout, errors: stderr };
    }

    beforeEach(() => {
        root = mkdtempSync(path.join(tmpdir(), 'drafts-to-bank-'));
        write(BANK, bankText(questionOf('One?', ['area-01']), questionOf('Two?', ['area-01']), questionOf('Three?', ['area-02'])));
        write('domain/src/area-questions/mid.ts', bankText(questionOf('Four?', ['area-01'], { mmr: 200 })));
        write('domain/src/area-questions/area-categories.ts', "export const AREA_CATEGORIES = ['Logs'];\n");
        write(LEDGER, LEDGER_TEXT);
        write('docs/learning-objectives/area.json', JSON.stringify(CATALOGUE));
        write(MAPPING, `${JSON.stringify({ area: 'area', questions: [] }, undefined, 2)}\n`);
    });

    afterEach(() => {
        rmSync(root, { recursive: true, force: true });
    });

    it('replaces one question, and each other question keeps its bytes', () => {
        const [first, , third] = read(BANK).split('\n    {\r\n').slice(1);
        const drafted = questionOf('New?', ['area-02'], { setup: "Run:\n```bash\ngrep 'C:\\dir' \"$HOME\" `ls` ${x}\n    {\n```" });
        const believed = withIntent(drafted, { evidenceClaimIds: [], distractors: [{ ...wrongAnswer('a'), isInvented: undefined, evidenceClaimId: 'area-03' }, wrongAnswer('b'), wrongAnswer('e')] });
        write('draft.ts', draftText(['2 area.read-logs.second', believed]));

        const { exitCode, output, errors } = run('--apply');

        expect(errors).not.toContain('problem(s)');
        expect(output).toContain('replace #2  no claim  area.read-logs.second');
        expect(exitCode).toBe(0);
        expect(readBankFile(path.join(root, BANK)).questions[1].setup).toBe("Run:\n```bash\ngrep 'C:\\dir' \"$HOME\" `ls` ${x}\n    {\n```");
        const parts = read(BANK).split('\n    {\r\n').slice(1);
        expect(parts).toHaveLength(3);
        expect(parts[0]).toBe(first);
        expect(parts[2]).toBe(third);
        expect(read(BANK)).not.toMatch(/[^\r]\n/);
    });

    it('moves the references of the position in the ledger, and changes no other row', () => {
        const believed = withIntent(questionOf('New?', []), { distractors: [{ ...wrongAnswer('a'), isInvented: undefined, evidenceClaimId: 'area-03' }, wrongAnswer('b'), wrongAnswer('e')] });
        write('draft.ts', draftText(['2 area.read-logs.second', believed]));

        run('--apply');

        expect(read(LEDGER)).toBe(LEDGER_TEXT
            .replace(', `junior.ts#2:key`', '')
            .replace('| area-03 | Three | folklore | Few | [1] | — |', '| area-03 | Three | folklore | Few | [1] | `junior.ts#2:distractor` |'));
    });

    it('writes nothing for a draft that is the present question, apart from its missing mapping entry', () => {
        const [bank, ledger] = three();
        write('draft.ts', draftText(['3 area.read-logs.third', questionOf('Three?', ['area-02'])]));

        const { exitCode, output } = run('--apply');

        expect(output).toContain('keep #3');
        expect(exitCode).toBe(0);
        expect(read(BANK)).toBe(bank);
        expect(read(LEDGER)).toBe(ledger);
        expect(JSON.parse(read(MAPPING)).questions).toMatchObject([{ file: 'junior.ts', objectiveId: 'area.read-logs', scenarioId: 'area.read-logs.third' }]);
    });

    it('keeps the situation of a mapped question when the draft names none', () => {
        write('draft.ts', draftText(['1 area.read-logs.first', questionOf('New?', [])]));
        run('--apply');
        write('draft.ts', draftText(['1', questionOf('Newer?', [])]));

        const { exitCode } = run('--apply');

        expect(exitCode).toBe(0);
        expect(JSON.parse(read(MAPPING)).questions).toMatchObject([{ scenarioId: 'area.read-logs.first' }]);
    });

    it('appends after the last question of an area with no catalogue', () => {
        rmSync(path.join(root, 'docs/learning-objectives'), { recursive: true });
        write('draft.ts', draftText(['4', questionOf('New?', ['area-01'])]));

        const { exitCode, output } = run('--apply');

        expect(output).toContain('append #4  area-01  no situation');
        expect(exitCode).toBe(0);
        expect(readBankFile(path.join(root, BANK)).questions.map(one => one.question)).toEqual(['One?', 'Two?', 'Three?', 'New?']);
        expect(read(LEDGER)).toContain('`junior.ts#2:key`, `junior.ts#4:key` |');
    });

    it('writes nothing without --apply', () => {
        const before = three();
        write('draft.ts', draftText(['1 area.read-logs.first', questionOf('New?', [])]));

        const { exitCode, output } = run();

        expect(output).toContain('This is a dry run');
        expect(exitCode).toBe(0);
        expect(three()).toEqual(before);
    });

    const good = questionOf('New?', []);
    it.each([
        ['two drafts for one position', [['1', good], ['1', questionOf('Newer?', [])]], '#1 has two drafts, and a question is never inserted'],
        ['position 0', [['0', good]], '#0 is not a position'],
        ['a question of another bank file', [['1 area.read-logs.first', questionOf('Four?', [])]], 'is also in area-questions/mid.ts'],
        ['a question that is there at another position', [['1 area.read-logs.first', questionOf('Two?', [])]], 'is also in area-questions/junior.ts #2'],
        ['the rating of another tier', [['1 area.read-logs.first', { ...good, mmr: 200 }]], '#1: mmr is 200, and this tier has 100'],
        ['an unknown category', [['1 area.read-logs.first', { ...good, tags: ['Lgos', 'Free'] }]], "#1: the first tag 'Lgos' is no category"],
        ['one tag', [['1 area.read-logs.first', { ...good, tags: ['Logs'] }]], '#1: a question has exactly two tags'],
        ['no explanation', [['1 area.read-logs.first', { ...good, explanation: ' ' }]], '#1: no explanation'],
        ['two claims behind the key', [['1 area.read-logs.first', questionOf('New?', ['area-01', 'area-02'])]], 'a question may have only one keyed claim'],
        ['a claim over its ceiling', [['1 area.read-logs.first', questionOf('New?', ['area-02'])]], 'area-02: 2 questions key this claim, which is too many'],
        ['an unknown situation', [['1 area.read-logs.fourth', good]], '#1: the catalogue has no situation area.read-logs.fourth'],
        ['no situation', [['1', good]], '#1: no situation'],
    ])('finds %s', (_, drafts, problem) => {
        write('draft.ts', draftText(...drafts));

        const { problems } = plannedFiles({ root, bankFile: path.join(root, BANK), drafts: readDrafts([path.join(root, 'draft.ts')]), lessons: [] });

        expect(problems).toContainEqual(expect.stringContaining(problem));
    });

    it.each([
        ['a gap', [['5', good]], '#5 leaves a gap: the bank ends at #3'],
        ['a comment with no question', [['1\n    // position 2', good]], '2 comment(s) "// position <number>" and 1 question(s)'],
        ['a missing answer', [['1 area.read-logs.first', { ...good, e: undefined }]], 'question #1 has no text in the answer e'],
        ['no intent', [['1 area.read-logs.first', { ...good, intent: undefined }]], '#1: no intent'],
        ['an intent with no list', [['1 area.read-logs.first', withIntent(good, { requiredKnowledge: undefined })]], '#1: the requiredKnowledge of the intent is not a list'],
        ['an intent with no rationale for an answer', [['1 area.read-logs.first', withIntent(good, { distractors: [wrongAnswer('a')] })]], 'no rationale for the wrong answer b, e'],
        ['an intent with no audience', [['1 area.read-logs.first', withIntent(good, { intendedAudience: '' })]], 'the intent has no intendedAudience'],
        ['an unknown claim', [['1 area.read-logs.first', questionOf('New?', ['area-99'])]], "the claim 'area-99' is not in the ledger"],
        ['a folklore claim behind the key', [['1 area.read-logs.first', questionOf('New?', ['area-03'])]], "the claim 'area-03' has the grade 'folklore'"],
        ['a block in an unknown language', [['1 area.read-logs.first', { ...good, setup: 'Run:\n```text\nls\n```' }]], '#1: a block of the setup does not close, or it names no known language'],
        ['a block that does not close', [['1 area.read-logs.first', { ...good, setup: 'Run:\n```bash\nls' }]], '#1: a block of the setup does not close, or it names no known language'],
        ['a malformed table', [['1 area.read-logs.first', { ...good, setup: '| Run | Result |\n| 1 | fails |' }]], '#1: a table of the setup is malformed'],
        ['a malformed list', [['1 area.read-logs.first', { ...good, setup: 'Steps:\n1. Build\n3. Ship' }]], '#1: a list of the setup is malformed'],
    ])('refuses %s, and writes no file', (_, drafts, problem) => {
        const before = three();
        write('draft.ts', draftText(...drafts));

        const { exitCode, errors } = run('--apply');

        expect(errors).toContain(problem);
        expect(errors).toContain('Nothing is written.');
        expect(exitCode).toBe(1);
        expect(three()).toEqual(before);
    });

    it('exits 2 for a draft file that does not exist', () => {
        const { exitCode, errors } = run('--apply');

        expect(errors).toContain('usage: npm run drafts-to-bank');
        expect(exitCode).toBe(2);
    });
});

const entryOf = questionKey => ({ questionKey, version: 'v', file: 'junior.ts', objectiveId: 'area.read-logs', scenarioId: 'area.read-logs.first' });

describe('withEntries', () => {
    it('points a lesson at the new question of the position', () => {
        // The ids are the keys of the questions, so the test needs no hash.
        const old = questionOf('Old?', [], { id: 'oldKey' });
        const drafts = [{ position: 1, situation: undefined, raw: questionOf('New?', [], { id: 'newKey' }) }];
        const lessons = [{ lessonId: 'one', questionKey: 'oldKey' }, { lessonId: 'two', questionKey: 'otherKey' }];

        const { mapping, problems } = withEntries({ area: 'area', questions: [entryOf('otherKey'), entryOf('oldKey')], lessons }, { file: 'junior.ts', questions: [old], drafts, catalogue: CATALOGUE });

        expect(problems).toEqual([]);
        expect(mapping.questions.map(one => one.questionKey)).toEqual(['otherKey', 'newKey']);
        expect(mapping.lessons.map(one => one.questionKey)).toEqual(['newKey', 'otherKey']);
    });
});

describe('withDrafts', () => {
    it('adds the comma that the last question does not have', () => {
        const text = bankText(questionOf('One?', [])).replace('},\r\n];', '}\r\n];');

        const next = withDrafts(text, [{ position: 2, raw: questionOf('New?', []) }]);

        expect(next).toContain('    },\r\n    {\r\n        format:');
    });

    it('refuses a bank whose questions it cannot separate', () => {
        const text = bankText(questionOf('One?', [])).replace('    {\r\n', '    { ');

        expect(() => withDrafts(text, [])).toThrow('1 question(s), and 0 start with a brace');
    });
});
