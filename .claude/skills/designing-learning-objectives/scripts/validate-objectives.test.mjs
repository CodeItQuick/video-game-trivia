// node --test .claude/skills/designing-learning-objectives/scripts/validate-objectives.test.mjs
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readBankFile } from '../../../../domain/scripts/read-bank.mjs';
import { textKey } from '../../../../domain/src/question-key.ts';
import { catalogueProblems, coverageLines, lessonProblems, mappingProblems } from './validate-objectives.mjs';

const HERE = fileURLToPath(new URL('./', import.meta.url));
const ROOT = fileURLToPath(new URL('../../../../', import.meta.url));
const SCRIPT = join(HERE, 'validate-objectives.mjs');
const VALID = join(HERE, '../examples/valid/vibe_coding.json');
const INVALID = join(HERE, '../examples/invalid/vibe_coding.json');
const scratch = mkdtempSync(join(tmpdir(), 'objectives-'));
after(() => rmSync(scratch, { recursive: true, force: true }));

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
const run = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });

test('a complete catalogue has no problem', () => {
    assert.deepEqual(problemsWith({}), []);
});

for (const field of ['category', 'action', 'principle', 'misconception', 'takeaway']) {
    test(`an objective with an empty ${field} is a problem`, () => {
        assert.deepEqual(problemsWith({ [field]: ' ' }), [`demo.check-it: ${field} is missing or empty`]);
    });
}

for (const field of ['prerequisites', 'limits']) {
    test(`an objective with no entry in ${field} is a problem`, () => {
        assert.deepEqual(problemsWith({ [field]: [] }), [`demo.check-it: ${field} is not a list of one or more texts`]);
    });
}

test('an objective with no id is named by its position', () => {
    const catalogue = catalogueWith({ id: undefined, situations: [] });

    assert.deepEqual(catalogueProblems(catalogue, CONTEXT), [
        'objective 1: id is missing or empty',
        'objective 1: has 0 situation(s), and 2 are necessary',
    ]);
});

test('an objective id of another area is a problem', () => {
    const problems = problemsWith({ id: 'other.check-it', situations: [
        { id: 'other.check-it.first', pattern: 'diagnosis', description: 'One' },
        { id: 'other.check-it.second', pattern: 'diagnosis', description: 'Two' },
    ] });

    assert.deepEqual(problems, ['other.check-it: the id is not demo.<short-kebab-name>']);
});

test('a situation id outside its objective, and a pattern with spaces, are problems', () => {
    const problems = problemsWith({ situations: [
        { id: 'first', pattern: 'diagnosis', description: 'One' },
        { id: 'demo.check-it.second', pattern: 'Release decision', description: 'Two' },
    ] });

    assert.deepEqual(problems, [
        'demo.check-it: situation 1: the id first is not <objective id>.<short-kebab-name>',
        'demo.check-it: situation 2: the pattern "Release decision" is not a kebab-case name',
    ]);
});

test('an evidence link with no note is a problem', () => {
    assert.deepEqual(problemsWith({ evidence: [{ ...LINK, note: '' }] }), ['demo.check-it: evidence 1: note is missing or empty']);
});

test('an objective with no evidence is a problem', () => {
    assert.deepEqual(problemsWith({ evidence: [] }), ['demo.check-it: has no evidence link']);
});

test('an unknown basis is a problem', () => {
    assert.deepEqual(problemsWith({ evidence: [{ ...LINK, basis: 'guessed' }] }), ['demo.check-it: evidence 1: unknown basis guessed']);
});

for (const [claimId, role] of [['demo-02', 'background'], ['demo-02', 'unscored-prediction'], ['demo-03', 'limits']]) {
    test(`${claimId}, which cannot support, can have the role ${role}`, () => {
        assert.deepEqual(problemsWith({ evidence: [LINK, { ...LINK, claimId, role }] }), []);
    });
}

for (const [claimId, problem] of [
    ['demo-04', 'demo-04 is retired, so it can have no role'],
    ['demo-05', 'demo-05 is unsupported, so it can have no role'],
    ['demo-06', 'demo-06 is not graded, so it can have no role'],
]) {
    test(`${claimId} cannot be background`, () => {
        assert.deepEqual(problemsWith({ evidence: [{ ...LINK, claimId, role: 'background' }] }), [`demo.check-it: evidence 1: ${problem}`]);
    });
}

test('an unknown mechanism can be background', () => {
    assert.deepEqual(problemsWith({ evidence: [{ ...LINK, role: 'background', basis: 'unknown-mechanism' }] }), []);
});

test('a catalogue with the wrong area and no list is a problem', () => {
    assert.deepEqual(catalogueProblems({ area: 'other' }, CONTEXT), [
        'area is "other", and the file name gives "demo"',
        'objectives is not a list',
        'has no objective',
    ]);
});

test('coverage counts a category with no objective, and names a finding that two objectives use', () => {
    const catalogue = { objectives: [OBJECTIVE, { ...OBJECTIVE, evidence: [LINK, { ...LINK, role: 'limits' }] }] };

    assert.deepEqual(coverageLines(catalogue, ['Checks', 'Releases']), [
        '  Checks: 2 objective(s)',
        '  Releases: 0 objective(s)',
        '  demo-01: used by 2 objectives',
    ]);
});

test('a mapping with good references has no problem', () => {
    assert.deepEqual(mappingProblems(mappingWith({}), catalogueWith({}), BANK), []);
});

test('a mapping to the situation of another objective is a problem', () => {
    const other = { ...OBJECTIVE, id: 'demo.other', situations: [{ id: 'demo.other.first' }] };
    const catalogue = { area: 'demo', objectives: [OBJECTIVE, other] };

    assert.deepEqual(mappingProblems(mappingWith({ scenarioId: 'demo.other.first' }), catalogue, BANK), [
        'question 1: demo.check-it has no situation demo.other.first',
    ]);
});

const LESSONS = [{ id: 'quiet-faults', findings: [{ claimId: 'demo-01', aside: { heading: 'A Worked Example', text: 'One test passes.' } }, { claimId: 'demo-02' }] }];
const LESSON_LINK = { lessonId: 'quiet-faults', exampleClaimId: 'demo-01', objectiveId: 'demo.check-it', scenarioId: 'demo.check-it.second', questionKey: 'key-1' };
const lessonProblemsWith = changes => lessonProblems({ ...mappingWith({}), lessons: [{ ...LESSON_LINK, ...changes }] }, catalogueWith({}), LESSONS);

test('a lesson example and a question in two situations of one objective have no problem', () => {
    assert.deepEqual(lessonProblemsWith({}), []);
});

test('a mapping with no lessons list has no problem', () => {
    assert.deepEqual(lessonProblems(mappingWith({}), catalogueWith({}), LESSONS), []);
});

test('a lessons value that is not a list is a problem', () => {
    assert.deepEqual(lessonProblems({ ...mappingWith({}), lessons: {} }, catalogueWith({}), LESSONS), ['lessons is not a list']);
});

for (const [name, changes, problem] of [
    ['the situation of its question', { scenarioId: 'demo.check-it.first' }, 'the lesson and the question key-1 use the same situation demo.check-it.first'],
    ['an unknown lesson', { lessonId: 'no-lesson' }, 'the area has no lesson no-lesson'],
    ['a finding with no example', { exampleClaimId: 'demo-02' }, 'quiet-faults has no example in the aside of a finding on demo-02'],
    ['a claim that no finding has', { exampleClaimId: 'demo-09' }, 'quiet-faults has no example in the aside of a finding on demo-09'],
    ['a question that is not mapped', { questionKey: 'key-2' }, 'the mapping has no question key-2'],
    ['an unknown situation', { scenarioId: 'demo.check-it.third' }, 'demo.check-it has no situation demo.check-it.third'],
    ['no question', { questionKey: '' }, 'questionKey is missing or empty'],
]) {
    test(`a lesson link to ${name} is a problem`, () => {
        assert.deepEqual(lessonProblemsWith(changes), [`lesson 1: ${problem}`]);
    });
}

test('a lesson example on a claim that is not evidence of the objective is a problem', () => {
    const lessons = [{ id: 'quiet-faults', findings: [{ claimId: 'demo-02', aside: { heading: 'A Worked Example', text: 'One test passes.' } }] }];
    const mapping = { ...mappingWith({}), lessons: [{ ...LESSON_LINK, exampleClaimId: 'demo-02' }] };

    assert.deepEqual(lessonProblems(mapping, catalogueWith({}), lessons), ['lesson 1: demo-02 is not evidence of demo.check-it']);
});

test('a lesson link to an objective that its question does not have is a problem', () => {
    const other = { ...OBJECTIVE, id: 'demo.other', situations: [{ id: 'demo.other.first' }] };
    const mapping = { ...mappingWith({}), lessons: [{ ...LESSON_LINK, objectiveId: 'demo.other', scenarioId: 'demo.other.first' }] };

    assert.deepEqual(lessonProblems(mapping, { area: 'demo', objectives: [OBJECTIVE, other] }, LESSONS), [
        'lesson 1: the question key-1 has the objective demo.check-it',
    ]);
});

test('the command passes the catalogue of the repository and the valid example', () => {
    const { status, stdout } = run(join(ROOT, 'docs/learning-objectives/vibe_coding.json'), VALID);

    assert.equal(status, 0);
    assert.match(stdout, /\n2 catalogue\(s\) checked, 0 problem\(s\)\n$/);
});

test('the command names each defect of the invalid example and of its mapping', () => {
    const { status, stdout } = run(INVALID);

    const found = stdout.replaceAll('.claude/skills/designing-learning-objectives/examples/invalid/', '').split('\n');
    assert.equal(status, 1);
    assert.deepEqual(found, [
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
    const [first] = readBankFile(join(ROOT, 'domain/src/vibe-coding-questions/mid.ts')).questions;
    const answers = [first.a, first.b, first.c, '', first.e, ''];
    const questionKey = textKey({ message: () => first.question, answer: slot => answers[slot] });
    const question = {
        questionKey,
        version: questionKey,
        file: 'mid.ts',
        objectiveId: 'vibe_coding.check-the-saved-data',
        scenarioId: 'vibe_coding.check-the-saved-data.stock-count',
    };
    mkdirSync(join(scratch, 'mappings'));
    cpSync(VALID, join(scratch, 'vibe_coding.json'));
    writeFileSync(join(scratch, 'mappings/vibe_coding.json'), JSON.stringify({ area: 'vibe_coding', questions: [question] }));

    const { status, stdout } = run(join(scratch, 'vibe_coding.json'));

    assert.equal(status, 0);
    assert.match(stdout, /\n1 catalogue\(s\) checked, 0 problem\(s\)\n$/);
});

test('the command stops with a clear message for a file that is not JSON', () => {
    const file = join(scratch, 'devops.json');
    writeFileSync(file, '{');

    const { status, stderr } = run(file);

    assert.equal(status, 1);
    assert.match(stderr, /cannot read .*devops\.json: /);
});

test('an unreadable file does not hide the problems of the next file', () => {
    const { status, stdout, stderr } = run(join(scratch, 'no_such_area.json'), INVALID);

    assert.equal(status, 1);
    assert.match(stderr, /the area no_such_area has no ledger/);
    assert.match(stdout, /has 1 situation\(s\), and 2 are necessary/);
    assert.match(stdout, /\n2 catalogue\(s\) checked, 23 problem\(s\)\n$/);
});

test('the command stops with a clear message for an area with no ledger', () => {
    const { status, stderr } = run(join(scratch, 'no_such_area.json'));

    assert.equal(status, 1);
    assert.match(stderr, /the area no_such_area has no ledger docs\/research\/practice\/no_such_area\.md/);
});

test('no runtime source names the catalogue folder', () => {
    const paths = ['domain/src', 'server', 'frontend/src'];

    const { status, stdout } = spawnSync('git', ['grep', '--untracked', '-l', 'learning-objectives', '--', ...paths], { cwd: ROOT, encoding: 'utf8' });

    // git grep exits 1 when it finds no line, and 2 or more on an error.
    assert.equal(stdout, '');
    assert.equal(status, 1);
});

test('the catalogue shows several findings behind one objective, and one finding in several objectives', () => {
    const { objectives } = JSON.parse(readFileSync(join(ROOT, 'docs/learning-objectives/vibe_coding.json'), 'utf8'));

    const oneObjective = objectives.find(objective => objective.id === 'vibe_coding.check-the-data-behind-the-screen');
    const support = oneObjective.evidence.filter(link => link.role === 'supports').map(link => link.claimId);
    const users = objectives.filter(objective => objective.evidence.some(link => link.claimId === 'vibe_coding-19')).map(objective => objective.id);

    assert.deepEqual(support, ['vibe_coding-44', 'vibe_coding-37', 'vibe_coding-12']);
    assert.deepEqual(users, [
        'vibe_coding.check-against-a-known-answer',
        'vibe_coding.name-what-a-passed-check-did-not-see',
        'vibe_coding.match-the-release-to-the-cost-of-a-fault',
    ]);
});
