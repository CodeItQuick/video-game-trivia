import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, URL } from 'node:url';
import { afterAll, expect, test } from 'vitest';
import { readBankFile } from '../scripts/read-bank.mjs';
import { questionKey, textKey } from '../src/question-key.ts';
import { catalogueProblems, coverageLines, lessonProblems, mappingProblems } from '../scripts/validate-objectives.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const SCRIPT = path.join(ROOT, 'domain/scripts/validate-objectives.mjs');
const VALID = path.join(ROOT, 'domain/tests/fixtures/objectives/valid/vibe_coding.json');
const INVALID = path.join(ROOT, 'domain/tests/fixtures/objectives/invalid/vibe_coding.json');
const scratch = mkdtempSync(path.join(tmpdir(), 'objectives-'));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

const CONTEXT = {
    area: 'demo',
    categories: ['Checks', 'Releases'],
    claims: [
        { id: 'demo-01', grade: 'strong' },
        { id: 'demo-02', grade: 'folklore' },
        { id: 'demo-03', grade: 'contested' },
        { id: 'demo-04', grade: 'retired' },
        { id: 'demo-05', grade: 'unsupported' },
        { id: 'demo-06', grade: '' },
    ],
};
const LINK = { claimId: 'demo-01', role: 'supports', basis: 'observed', note: 'What the row gives' };
const OBJECTIVE = {
    id: 'demo.check-it',
    category: 'Checks',
    action: 'Choose a check',
    principle: 'A check sees what it runs',
    prerequisites: ['What the app does'],
    misconception: 'One check sees everything',
    limits: ['A cheap fault needs no check'],
    takeaway: 'Name the gap',
    situations: [
        { id: 'demo.check-it.first', pattern: 'diagnosis', description: 'A total is wrong' },
        { id: 'demo.check-it.second', pattern: 'release-decision', description: 'A shop opens on Monday' },
    ],
    evidence: [LINK],
};
const QUESTION = { questionKey: 'key-1', version: 'v1', file: 'mid.ts', objectiveId: 'demo.check-it', scenarioId: 'demo.check-it.first' };
const BANK = { area: 'demo', bankKeys: { 'mid.ts': ['key-1', 'key-2'] } };

const catalogueWith = changes => ({ area: 'demo', objectives: [{ ...OBJECTIVE, ...changes }] });
const problemsWith = changes => catalogueProblems(catalogueWith(changes), CONTEXT);
const mappingWith = changes => ({ area: 'demo', questions: [{ ...QUESTION, ...changes }] });
const run = (...arguments_) => spawnSync(process.execPath, [SCRIPT, ...arguments_], { encoding: 'utf8' });

test('a complete catalogue has no problem', () => {
    expect(problemsWith({})).toStrictEqual([]);
});

for (const field of ['category', 'action', 'principle', 'misconception', 'takeaway']) {
    test(`an objective with an empty ${field} is a problem`, () => {
        expect(problemsWith({ [field]: ' ' })).toStrictEqual([`demo.check-it: ${field} is missing or empty`]);
    });
}

for (const field of ['prerequisites', 'limits']) {
    test(`an objective with no entry in ${field} is a problem`, () => {
        expect(problemsWith({ [field]: [] })).toStrictEqual([`demo.check-it: ${field} is not a list of one or more texts`]);
    });
}

test('an objective with no id is named by its position', () => {
    const catalogue = catalogueWith({ id: undefined, situations: [] });

    expect(catalogueProblems(catalogue, CONTEXT)).toStrictEqual([
        'objective 1: id is missing or empty',
        'objective 1: has 0 situation(s), and 2 are necessary',
    ]);
});

test('an objective id of another area is a problem', () => {
    const problems = problemsWith({ id: 'other.check-it', situations: [
        { id: 'other.check-it.first', pattern: 'diagnosis', description: 'One' },
        { id: 'other.check-it.second', pattern: 'diagnosis', description: 'Two' },
    ] });

    expect(problems).toStrictEqual(['other.check-it: the id is not demo.<short-kebab-name>']);
});

test('a situation id outside its objective, and a pattern with spaces, are problems', () => {
    const problems = problemsWith({ situations: [
        { id: 'first', pattern: 'diagnosis', description: 'One' },
        { id: 'demo.check-it.second', pattern: 'Release decision', description: 'Two' },
    ] });

    expect(problems).toStrictEqual([
        'demo.check-it: situation 1: the id first is not <objective id>.<short-kebab-name>',
        'demo.check-it: situation 2: the pattern "Release decision" is not a kebab-case name',
    ]);
});

test('an evidence link with no note is a problem', () => {
    expect(problemsWith({ evidence: [{ ...LINK, note: '' }] })).toStrictEqual(['demo.check-it: evidence 1: note is missing or empty']);
});

test('an objective with no evidence is a problem', () => {
    expect(problemsWith({ evidence: [] })).toStrictEqual(['demo.check-it: has no evidence link']);
});

test('an unknown basis is a problem', () => {
    expect(problemsWith({ evidence: [{ ...LINK, basis: 'guessed' }] })).toStrictEqual(['demo.check-it: evidence 1: unknown basis guessed']);
});

for (const [claimId, role] of [['demo-02', 'background'], ['demo-02', 'unscored-prediction'], ['demo-03', 'limits']]) {
    test(`${claimId}, which cannot support, can have the role ${role}`, () => {
        expect(problemsWith({ evidence: [LINK, { ...LINK, claimId, role }] })).toStrictEqual([]);
    });
}

for (const [claimId, problem] of [
    ['demo-04', 'demo-04 is retired, so it can have no role'],
    ['demo-05', 'demo-05 is unsupported, so it can have no role'],
    ['demo-06', 'demo-06 is not graded, so it can have no role'],
]) {
    test(`${claimId} cannot be background`, () => {
        expect(problemsWith({ evidence: [{ ...LINK, claimId, role: 'background' }] })).toStrictEqual([`demo.check-it: evidence 1: ${problem}`]);
    });
}

test('an unknown mechanism can be background', () => {
    expect(problemsWith({ evidence: [{ ...LINK, role: 'background', basis: 'unknown-mechanism' }] })).toStrictEqual([]);
});

test('a catalogue with the wrong area and no list is a problem', () => {
    expect(catalogueProblems({ area: 'other' }, CONTEXT)).toStrictEqual([
        'area is "other", and the file name gives "demo"',
        'objectives is not a list',
        'has no objective',
    ]);
});

test('coverage counts a category with no objective, and names a finding that two objectives use', () => {
    const catalogue = { objectives: [OBJECTIVE, { ...OBJECTIVE, evidence: [LINK, { ...LINK, role: 'limits' }] }] };

    expect(coverageLines(catalogue, ['Checks', 'Releases'])).toStrictEqual([
        '  Checks: 2 objective(s)',
        '  Releases: 0 objective(s)',
        '  demo-01: used by 2 objectives',
    ]);
});

test('a mapping with good references has no problem', () => {
    expect(mappingProblems(mappingWith({}), catalogueWith({}), BANK)).toStrictEqual([]);
});

test('a mapping to the situation of another objective is a problem', () => {
    const other = { ...OBJECTIVE, id: 'demo.other', situations: [{ id: 'demo.other.first' }] };
    const catalogue = { area: 'demo', objectives: [OBJECTIVE, other] };

    expect(mappingProblems(mappingWith({ scenarioId: 'demo.other.first' }), catalogue, BANK)).toStrictEqual([
        'question 1: demo.check-it has no situation demo.other.first',
    ]);
});

const LESSONS = [{ id: 'quiet-faults', findings: [{ claimId: 'demo-01', aside: { heading: 'A Worked Example', text: 'One test passes.' } }, { claimId: 'demo-02' }] }, { id: 'played-faults' }];
const LESSON_LINK = { lessonId: 'quiet-faults', exampleClaimId: 'demo-01', objectiveId: 'demo.check-it', scenarioId: 'demo.check-it.second', questionKey: 'key-1' };
const lessonProblemsWith = changes => lessonProblems({ ...mappingWith({}), lessons: [{ ...LESSON_LINK, ...changes }] }, catalogueWith({}), LESSONS);

test('a lesson example and a question in two situations of one objective have no problem', () => {
    expect(lessonProblemsWith({})).toStrictEqual([]);
});

test('a mapping with no lessons list has no problem', () => {
    expect(lessonProblems(mappingWith({}), catalogueWith({}), LESSONS)).toStrictEqual([]);
});

test('a lessons value that is not a list is a problem', () => {
    expect(lessonProblems({ ...mappingWith({}), lessons: {} }, catalogueWith({}), LESSONS)).toStrictEqual(['lessons is not a list']);
});

for (const [name, changes, problem] of [
    ['the situation of its question', { scenarioId: 'demo.check-it.first' }, 'the lesson and the question key-1 use the same situation demo.check-it.first'],
    ['an unknown lesson', { lessonId: 'no-lesson' }, 'the area has no lesson no-lesson'],
    ['a lesson to play, which has no findings', { lessonId: 'played-faults' }, 'played-faults has no example in the aside of a finding on demo-01'],
    ['a finding with no example', { exampleClaimId: 'demo-02' }, 'quiet-faults has no example in the aside of a finding on demo-02'],
    ['a claim that no finding has', { exampleClaimId: 'demo-09' }, 'quiet-faults has no example in the aside of a finding on demo-09'],
    ['a question that is not mapped', { questionKey: 'key-2' }, 'the mapping has no question key-2'],
    ['an unknown situation', { scenarioId: 'demo.check-it.third' }, 'demo.check-it has no situation demo.check-it.third'],
    ['no question', { questionKey: '' }, 'questionKey is missing or empty'],
]) {
    test(`a lesson link to ${name} is a problem`, () => {
        expect(lessonProblemsWith(changes)).toStrictEqual([`lesson 1: ${problem}`]);
    });
}

test('a lesson example on a claim that is not evidence of the objective is a problem', () => {
    const lessons = [{ id: 'quiet-faults', findings: [{ claimId: 'demo-02', aside: { heading: 'A Worked Example', text: 'One test passes.' } }] }];
    const mapping = { ...mappingWith({}), lessons: [{ ...LESSON_LINK, exampleClaimId: 'demo-02' }] };

    expect(lessonProblems(mapping, catalogueWith({}), lessons)).toStrictEqual(['lesson 1: demo-02 is not evidence of demo.check-it']);
});

test('a lesson link to an objective that its question does not have is a problem', () => {
    const other = { ...OBJECTIVE, id: 'demo.other', situations: [{ id: 'demo.other.first' }] };
    const mapping = { ...mappingWith({}), lessons: [{ ...LESSON_LINK, objectiveId: 'demo.other', scenarioId: 'demo.other.first' }] };

    expect(lessonProblems(mapping, { area: 'demo', objectives: [OBJECTIVE, other] }, LESSONS)).toStrictEqual([
        'lesson 1: the question key-1 has the objective demo.check-it',
    ]);
});

test('the command passes the catalogue of the repository and the valid example', () => {
    const { status, stdout } = run(path.join(ROOT, 'docs/learning-objectives/vibe_coding.json'), VALID);

    expect(status).toBe(0);
    expect(stdout).toMatch(/\n2 catalogue\(s\) checked, 0 problem\(s\)\n$/);
});

test('the command names each defect of the invalid example and of its mapping', () => {
    const { status, stdout } = run(INVALID);

    const found = stdout.replaceAll('domain/tests/fixtures/objectives/invalid/', '').split('\n');
    expect(status).toBe(1);
    expect(found).toStrictEqual([
        'vibe_coding.json: the objective id vibe_coding.remember-who-won is there more than one time',
        'vibe_coding.json: the situation id vibe_coding.remember-who-won.the-study is there more than one time',
        'vibe_coding.json: vibe_coding.remember-who-won: principle is missing or empty',
        'vibe_coding.json: vibe_coding.remember-who-won: prerequisites is not a list of one or more texts',
        'vibe_coding.json: vibe_coding.remember-who-won: limits is not a list of one or more texts',
        'vibe_coding.json: vibe_coding.remember-who-won: the bank has no category "Prompt Rankings"',
        'vibe_coding.json: vibe_coding.remember-who-won: has 1 situation(s), and 2 are necessary',
        'vibe_coding.json: vibe_coding.remember-who-won: evidence 1: vibe_coding-30 is folklore, and only a strong or moderate claim supports',
        'vibe_coding.json: vibe_coding.remember-who-won: evidence 2: vibe_coding-32 is contested, and only a strong or moderate claim supports',
        'vibe_coding.json: vibe_coding.remember-who-won: evidence 3: a link with the basis unknown-mechanism cannot have the role supports',
        'vibe_coding.json: vibe_coding.remember-who-won: evidence 4: vibe_coding-48 is retired, so it can have no role',
        'vibe_coding.json: vibe_coding.remember-who-won: evidence 5: the ledger has no claim vibe_coding-999',
        'vibe_coding.json: vibe_coding.remember-who-won: two situations have the same description',
        'vibe_coding.json: vibe_coding.remember-who-won: evidence 1: unknown role proves',
        'mappings/vibe_coding.json: the question not-a-question is there more than one time',
        'mappings/vibe_coding.json: question 1: the catalogue has no objective vibe_coding.no-such-objective',
        'mappings/vibe_coding.json: question 1: mid.ts has no question not-a-question',
        'mappings/vibe_coding.json: question 2: version is missing or empty',
        'mappings/vibe_coding.json: question 2: vibe_coding.remember-who-won has no situation vibe_coding.remember-who-won.no-such-situation',
        'mappings/vibe_coding.json: question 2: the bank has no file expert.ts',
        'mappings/vibe_coding.json: lesson 1: silent-failures has no example in the aside of a finding on vibe_coding-19',
        'mappings/vibe_coding.json: lesson 1: the question not-a-question has the objective vibe_coding.no-such-objective',
        '',
        '1 catalogue(s) checked, 22 problem(s)',
        '',
    ]);
});

test('the command finds a mapped question in the real bank', () => {
    const [first] = readBankFile(path.join(ROOT, 'domain/src/vibe-coding-questions/mid.ts')).questions;
    const answers = [first.a, first.b, first.c, '', first.e, ''];
    const asked = { message: () => first.question, answer: slot => answers[slot], id: () => first.id };
    const question = {
        questionKey: questionKey(asked),
        version: textKey(asked),
        file: 'mid.ts',
        objectiveId: 'vibe_coding.check-the-saved-data',
        scenarioId: 'vibe_coding.check-the-saved-data.stock-count',
    };
    mkdirSync(path.join(scratch, 'mappings'));
    cpSync(VALID, path.join(scratch, 'vibe_coding.json'));
    writeFileSync(path.join(scratch, 'mappings/vibe_coding.json'), JSON.stringify({ area: 'vibe_coding', questions: [question] }));

    const { status, stdout } = run(path.join(scratch, 'vibe_coding.json'));

    expect(status).toBe(0);
    expect(stdout).toMatch(/\n1 catalogue\(s\) checked, 0 problem\(s\)\n$/);
});

test('the command stops with a clear message for a file that is not JSON', () => {
    const file = path.join(scratch, 'devops.json');
    writeFileSync(file, '{');

    const { status, stderr } = run(file);

    expect(status).toBe(1);
    expect(stderr).toMatch(/cannot read .*devops\.json: /);
});

test('an unreadable file does not hide the problems of the next file', () => {
    const { status, stdout, stderr } = run(path.join(scratch, 'no_such_area.json'), INVALID);

    expect(status).toBe(1);
    expect(stderr).toMatch(/the area no_such_area has no ledger/);
    expect(stdout).toMatch(/has 1 situation\(s\), and 2 are necessary/);
    expect(stdout).toMatch(/\n2 catalogue\(s\) checked, 23 problem\(s\)\n$/);
});

test('the command stops with a clear message for an area with no ledger', () => {
    const { status, stderr } = run(path.join(scratch, 'no_such_area.json'));

    expect(status).toBe(1);
    expect(stderr).toMatch(/the area no_such_area has no ledger docs\/research\/practice\/no_such_area\.md/);
});

test('no runtime source names the catalogue folder', () => {
    const paths = ['domain/src', 'server', 'frontend/src'];

    // eslint-disable-next-line sonarjs/no-os-command-from-path
    const { status, stdout } = spawnSync('git', ['grep', '--untracked', '-l', 'learning-objectives', '--', ...paths], { cwd: ROOT, encoding: 'utf8' });

    // git grep exits 1 when it finds no line, and 2 or more on an error.
    expect(stdout).toBe('');
    expect(status).toBe(1);
});

test('the catalogue shows several findings behind one objective, and one finding in several objectives', () => {
    const { objectives } = JSON.parse(readFileSync(path.join(ROOT, 'docs/learning-objectives/vibe_coding.json'), 'utf8'));

    const oneObjective = objectives.find(objective => objective.id === 'vibe_coding.check-the-data-behind-the-screen');
    const support = oneObjective.evidence.filter(link => link.role === 'supports').map(link => link.claimId);
    const users = objectives.filter(objective => objective.evidence.some(link => link.claimId === 'vibe_coding-19')).map(objective => objective.id);

    expect(support).toStrictEqual(['vibe_coding-44', 'vibe_coding-37', 'vibe_coding-12']);
    expect(users).toStrictEqual([
        'vibe_coding.check-against-a-known-answer',
        'vibe_coding.name-what-a-passed-check-did-not-see',
        'vibe_coding.match-the-release-to-the-cost-of-a-fault',
    ]);
});
