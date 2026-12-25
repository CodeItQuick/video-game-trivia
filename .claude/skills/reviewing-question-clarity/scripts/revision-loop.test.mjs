import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { explanationKeyOf } from '../../../../domain/scripts/checks/explanation-check.ts';
import { questionKey } from '../../../../domain/src/question-key.ts';
import { VALID } from './review.fixture.mjs';
import { changedIntent, contextProblems, defectChanges, failuresOf, findingsOf, responseProblems, statusOf } from './revision-loop.mjs';

const script = name => fileURLToPath(new URL(`./${name}`, import.meta.url));

test('each defect of the verdict gets an id for the author', () => {
    const findings = findingsOf({ critical: [{ kind: 'context-missing', reason: 'No date.' }], improvements: ['Question clarity: minor: setup: Long.'] });

    assert.deepEqual(findings, [{ id: 'F1', finding: 'Critical, context-missing: No date.' }, { id: 'F2', finding: 'Question clarity: minor: setup: Long.' }]);
});

test('the author has to answer each finding one time', () => {
    const answer = finding => ({ finding, action: 'changed', explanation: 'Done.' });

    assert.deepEqual(responseProblems({ context: [], responses: [answer('F1'), answer('F3')] }, [{ id: 'F1' }, { id: 'F2' }]), [
        'the finding F2 does not have exactly one response',
        "a response names 'F3', which is no finding",
    ]);
    assert.deepEqual(responseProblems({ context: [], responses: [answer('F1'), answer('F2')] }, [{ id: 'F1' }, { id: 'F2' }]), []);
});

test('the author has to quote the draft for each necessary fact', () => {
    const draft = { setup: 'Your test passes alone.', question: 'Why does it fail later?' };

    assert.deepEqual(contextProblems({ context: [{ fact: 'alone', words: 'passes alone' }] }, ['alone'], draft), []);
    assert.deepEqual(contextProblems({ context: [{ fact: 'alone', words: 'passes on CI' }] }, ['alone', 'later'], draft), [
        "context does not say where the draft states 'later'",
        "context quotes 'passes on CI', and the draft does not say that",
    ]);
});

test('a draft keeps the objective and the necessary context, and can change its wrong answers', () => {
    const intent = { learningObjective: 'Predict it.', assessmentType: 'prediction', requiredKnowledge: [], essentialContext: ['fixed'], evidenceClaimIds: [], distractors: [] };

    assert.deepEqual(changedIntent({ intent }, { intent: { ...intent, distractors: [{ optionId: 'a' }] } }), []);
    assert.deepEqual(changedIntent({ intent }, { intent: { ...intent, learningObjective: 'Name it.', essentialContext: [] } }), ['learningObjective', 'essentialContext']);
});

test('a draft keeps the technical depth that the original states, and can add it to an old question', () => {
    const old = { learningObjective: 'Predict it.' };
    const stated = { ...old, needsSoftwareKnowledge: true, reasoning: 'analyze' };

    assert.deepEqual(changedIntent({ intent: old }, { intent: stated }), []);
    assert.deepEqual(changedIntent({ intent: stated }, { intent: { ...stated, needsSoftwareKnowledge: false, reasoning: 'recall' } }), ['needsSoftwareKnowledge', 'reasoning']);
});

const side = (critical, lost) => ({
    verdict: { critical: critical.map(kind => ({ kind, reason: 'It is.' })) },
    score: { dimensions: lost.map(name => ({ name, points: 4, of: 10, reasons: ['major: It is.'] })) },
});

test('a draft names what it resolved, kept and introduced', () => {
    const { resolved, kept, introduced } = defectChanges(side(['context-missing'], ['Distractor quality']), side([], ['Distractor quality', 'Natural language']));

    assert.deepEqual(resolved, [{ defect: 'context-missing', reason: 'It is.' }]);
    assert.deepEqual(kept, [{ defect: 'Distractor quality', reason: 'major: It is.', reasonBefore: 'major: It is.' }]);
    assert.deepEqual(introduced.map(one => one.defect), ['Natural language']);
});

test('a dimension that loses more points than before is an introduced defect', () => {
    const worse = side([], ['Distractor quality']);
    worse.score.dimensions[0].points = 0;
    const { kept, introduced } = defectChanges(side([], ['Distractor quality']), worse);

    assert.deepEqual([kept.length, introduced.map(one => one.defect)], [0, ['Distractor quality']]);
});

const GOOD = { intent: [], errors: [], verdict: { verdict: 'keep', why: '' }, scores: { before: 88, after: 88, of: 100 }, explanation: { status: 'approved', failures: [] } };

for (const [name, change, failure] of [
    ['a lower score', { scores: { before: 88, after: 86, of: 100 } }, 'the score fell from 88 to 86 of 100'],
    ['a verdict that is not keep', { verdict: { verdict: 'reword', why: 'Low.' } }, 'the verdict is reword: Low.'],
    ['a changed objective', { intent: ['learningObjective'] }, 'the draft changed learningObjective of the intent'],
    ['an Error of a rule', { errors: [{ rule: 'QQ001', field: 'a', message: 'the same answer' }] }, 'QQ001 a: the same answer'],
    ['an explanation with a defect', { explanation: { status: 'revise', failures: [{ check: 'states-limits', reason: 'No limit.', suggestedFix: 'Name it.' }] } }, 'the explanation fails states-limits: No limit. Fix: Name it.'],
]) {
    test(`a draft with ${name} is not accepted`, () => {
        assert.deepEqual(failuresOf({ ...GOOD, ...change }), [failure]);
    });
}

test('a draft with the same score and no failure is accepted', () => {
    assert.deepEqual(failuresOf(GOOD), []);
});

test('the loop goes to the user after three failed drafts, and at once after an escalate', () => {
    const failed = { verdict: 'reword', failures: ['Low.'] };

    assert.equal(statusOf([failed, failed]), 'try-again');
    assert.equal(statusOf([failed, failed, failed]), 'for-the-user');
    assert.equal(statusOf([{ ...failed, verdict: 'escalate' }]), 'for-the-user');
    assert.equal(statusOf([failed, failed, { verdict: 'keep', failures: [] }]), 'accepted');
});

const ORIGINAL = {
    setup: 'Your test passes alone. It fails after one other test.', question: 'What is the most likely cause?',
    a: 'Runner bug', b: 'Timing jitter', c: 'Leftover data', e: 'Slow disk', tags: ['Tests', 'Causes'], explanation: 'One test leaves data.',
    intent: { learningObjective: 'Diagnose shared state.', assessmentType: 'diagnosis', requiredKnowledge: [], essentialContext: ['it passes alone'], evidenceClaimIds: ['demo-1'] },
};
const DRAFT = { ...ORIGINAL, e: 'Wrong assertion' };
const major = { part: 'answer A', category: 'distractor-quality', severity: 'major', explanation: 'Nobody picks it.', recommendation: 'Change it.' };
const unclear = { ...major, category: 'comprehension', part: 'setup' };
const comparisons = [{ word: 'most likely', decidedBy: 'The facts.', isStated: true, changesAnswer: false, resolvedBy: '' }];
const keyOf = raw => questionKey({ message: () => raw.question, answer: slot => [raw.a, raw.b, raw.c, '', raw.e, ''][slot] });
const run = (name, ...given) => spawnSync(process.execPath, [script(name), ...given], { encoding: 'utf8' });
const save = (file, value) => writeFileSync(file, JSON.stringify(value));
const saveBank = (file, raw) => writeFileSync(file, `const bank = [${JSON.stringify(raw)}];\nexport default bank;\n`);

let root;

beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'revision-loop-'));
});

afterEach(() => rmSync(root, { recursive: true, force: true }));

/** A review folder of one question, with each later review present and clean. */
function reviewed(folder, raw, findings, verdict) {
    for (const name of ['reviews', 'scope']) mkdirSync(join(folder, name), { recursive: true });
    const key = keyOf(raw);
    const answers = [raw.e, raw.b, raw.a, raw.c].map((text, index) => ({ label: 'ABCD'[index], text }));
    save(join(folder, 'blind.json'), { bank: 'demo-questions', file: 'junior.ts', seed: '7', questions: [{ position: 1, questionKey: key, setup: raw.setup, question: raw.question, answers }] });
    save(join(folder, 'key.json'), { questions: [{ position: 1, questionKey: key, slots: { A: 'e', B: 'b', C: 'a', D: 'c' }, correct: 'D', tags: [] }] });
    save(join(folder, 'reviews', '1.json'), { ...VALID, questionKey: key, comparisons, findings, verdict });
    run('reveal-reviews.mjs', folder);
    save(join(folder, 'scope', 'scope-results.json'), { results: [{ questionKey: key, flags: [], overstated: [], notes: [] }] });
    save(join(folder, 'objective-results.json'), { results: [{ questionKey: key, flags: [] }] });
    save(join(folder, 'explanation-results.json'), { results: [{ questionKey: key, explanationKey: explanationKeyOf(raw), status: 'approved', failures: [] }] });
}

function startLoop(original = ORIGINAL) {
    const bank = join(root, 'junior.ts');
    const loop = join(root, 'loop');
    saveBank(bank, original);
    reviewed(join(root, 'original-review'), ORIGINAL, [major, unclear, { ...major, category: 'practical-relevance' }], 'reword');
    const started = run('revision-loop.mjs', '--start', join(root, 'original-review'), '--position', '1', '--bank', bank, '--out', loop);
    return { bank, loop, started };
}

function addDraft(loop, number, raw, findings, verdict) {
    saveBank(join(loop, `draft-${number}.ts`), raw);
    const asked = JSON.parse(readFileSync(join(loop, `findings-${number}.json`), 'utf8'));
    save(join(loop, `responses-${number}.json`), { context: [{ fact: 'it passes alone', words: 'Your test passes alone.' }], responses: asked.map(({ id }) => ({ finding: id, action: 'changed', explanation: 'Done.' })) });
    reviewed(join(loop, `draft-${number}`), raw, findings, verdict);
}

test('the command keeps the original, asks for a second draft, and accepts it', () => {
    const { bank, loop, started } = startLoop();
    const before = readFileSync(bank, 'utf8');
    addDraft(loop, 1, DRAFT, [major, unclear, { ...major, category: 'consistent-style' }], 'reword');
    const first = run('revision-loop.mjs', loop);
    const asked = existsSync(join(loop, 'findings-2.json'));
    addDraft(loop, 2, { ...DRAFT, a: 'Old browser' }, [], 'keep');
    const second = run('revision-loop.mjs', loop);

    assert.equal(started.status, 0, started.stderr);
    assert.match(readFileSync(join(loop, 'original.ts'), 'utf8'), /Slow disk/);
    assert.match(first.stdout, /\ntry-again\n/);
    assert.equal(asked, true);
    assert.match(second.stdout, /\naccepted\n/);
    const { status, drafts } = JSON.parse(readFileSync(join(loop, 'loop-results.json'), 'utf8'));
    assert.equal(status, 'accepted');
    assert.deepEqual(drafts.map(one => [one.before, one.after, one.resolved.length, one.introduced.map(defect => defect.defect)]), [
        [76, 79, 1, ['Natural language']],
        [76, 100, 3, []],
    ]);
    assert.equal(readFileSync(bank, 'utf8'), before);
});

test('the command stops after three failed drafts, and refuses a fourth', () => {
    const { loop } = startLoop();
    for (const number of [1, 2, 3]) {
        addDraft(loop, number, { ...DRAFT, a: `Bug ${number} of the runner` }, [major, unclear, { ...major, category: 'practical-relevance' }], 'reword');
        run('revision-loop.mjs', loop);
    }
    const third = run('revision-loop.mjs', loop);
    saveBank(join(loop, 'draft-4.ts'), DRAFT);
    const fourth = run('revision-loop.mjs', loop);

    assert.match(third.stdout, /\nfor-the-user\n/);
    assert.equal(existsSync(join(loop, 'findings-4.json')), false);
    assert.equal(fourth.status, 1);
    assert.match(fourth.stderr, /holds more than 3 drafts/);
});

for (const [name, change, message] of [
    ['setup', { setup: 'Your test passes alone. It never fails.' }, /blind\.json: holds other words than the question/],
    ['explanation', { explanation: 'Another text.' }, /has no review of the present explanation/],
]) {
    test(`a draft whose ${name} changed after the review is not accepted`, () => {
        const { loop } = startLoop();
        addDraft(loop, 1, DRAFT, [], 'keep');
        saveBank(join(loop, 'draft-1.ts'), { ...DRAFT, ...change });
        const checked = run('revision-loop.mjs', loop);

        assert.equal(checked.status, 1);
        assert.match(checked.stderr, message);
    });
}

test('a question whose intent names no claim does not start a loop', () => {
    const { started } = startLoop({ ...ORIGINAL, intent: { ...ORIGINAL.intent, evidenceClaimIds: [] } });

    assert.equal(started.status, 1);
    assert.match(started.stderr, /names no claim in its intent/);
});

test('a draft with no review of its explanation is not a failed draft', () => {
    const { loop } = startLoop();
    addDraft(loop, 1, DRAFT, [], 'keep');
    rmSync(join(loop, 'draft-1', 'explanation-results.json'));
    const checked = run('revision-loop.mjs', loop);

    assert.equal(checked.status, 1);
    assert.match(checked.stderr, /has no review of the explanation/);
    assert.equal(existsSync(join(loop, 'loop-results.json')), false);
});
