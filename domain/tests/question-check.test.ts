import { describe, expect, it } from 'vitest';
import { changedWithoutDepth, changedWithoutObjective, changedWithoutRationale, idProblems, intentProblems, keyOf } from '../scripts/checks/question-check.js';

const which = { question: 'Which one?', a: 'a', b: 'b', c: 'c', e: 'e' };
const other = { question: 'Other one?', a: 'v', b: 'w', c: 'x', e: 'z' };
// The text hash of `which`, from questionKey before ADR 0006.
const HASH_OF_WHICH = 'OeEdsz2vfPkU';

const intent = {
    learningObjective: 'Name the cause of a test that fails only inside the suite',
    assessmentType: 'diagnosis',
    intendedAudience: 'a junior tester',
    requiredKnowledge: ['what a test suite is'],
    essentialContext: ['the test passes alone'],
    evidenceClaimIds: ['area-1'],
};
const claims = new Map([['area-1', 'moderate'], ['area-2', 'folklore'], ['area-3', 'strong']]);
const folkloreA = {
    optionId: 'a', misconception: 'The runner decides the result', whyPlausible: 'The failure shows only in the suite',
    whyIncorrect: 'The runner runs each test the same way', evidenceClaimId: 'area-2',
};
const inventedB = {
    optionId: 'b', misconception: 'Slow tests fail', whyPlausible: 'A slow test can pass a time limit',
    whyIncorrect: 'The setup names no time limit', isInvented: true,
};
const inventedE = { ...inventedB, optionId: 'e' };
const rationaleE = { ...inventedE, misconception: 'A copied test fails' };
const withRationales = { ...intent, distractors: [folkloreA, inventedB, rationaleE] };

describe('keyOf', () => {
    it('gives the text hash of a question with no id', () => {
        const key = keyOf(which);

        expect(key).toBe('OeEdsz2vfPkU');
    });

    it('gives the text hash of a question with an empty id', () => {
        const key = keyOf({ ...which, id: '' });

        expect(key).toBe('OeEdsz2vfPkU');
    });

    it('gives the id of a question that has one', () => {
        const key = keyOf({ ...other, id: 'OeEdsz2vfPkU-kept' });

        expect(key).toBe('OeEdsz2vfPkU-kept');
    });

    // ADR 0006, the third material example: junior-tester.ts question 3.
    it('keeps the key when only the setup changes, until the author writes a new id', () => {
        const answers = { a: 'Runner bug', b: 'Timing jitter', c: 'Leftover data', e: 'Duplicate coverage' };
        const changed = {
            ...answers,
            setup: 'Your test passes when you run it alone. In the suite it fails after each test that writes to the database.',
            question: 'What is the most likely cause?',
        };

        const keys = [keyOf(changed), keyOf({ ...changed, id: 'Ejt4I3JOPmor-2' })];

        expect(keys).toEqual(['Ejt4I3JOPmor', 'Ejt4I3JOPmor-2']);
    });
});

describe('idProblems', () => {
    it('reports nothing for a bank with no id', () => {
        const problems = idProblems([{ file: 'x-questions/a.ts', questions: [which, other] }]);

        expect(problems).toEqual([]);
    });

    it('reports nothing for two ids that differ', () => {
        const first = { ...which, id: 'AAAAAAAAAAAA' };
        const second = { ...other, id: 'AAAAAAAAAAAA-2' };

        const problems = idProblems([{ file: 'x-questions/a.ts', questions: [first, second] }]);

        expect(problems).toEqual([]);
    });

    it('reports each of two questions that share an id, also across the files of the bank', () => {
        const first = { ...which, id: 'AAAAAAAAAAAA' };
        const second = { ...other, id: 'AAAAAAAAAAAA' };

        const problems = idProblems([
            { file: 'x-questions/a.ts', questions: [first] },
            { file: 'x-questions/b.ts', questions: [which, second] },
        ]);

        expect(problems).toEqual([
            "x-questions/a.ts #1: the id 'AAAAAAAAAAAA' is also the id of x-questions/b.ts #2",
            "x-questions/b.ts #2: the id 'AAAAAAAAAAAA' is also the id of x-questions/a.ts #1",
        ]);
    });

    it('reports each of two questions of one file that share an id', () => {
        const first = { ...which, id: 'AAAAAAAAAAAA' };
        const second = { ...other, id: 'AAAAAAAAAAAA' };

        const problems = idProblems([{ file: 'x-questions/a.ts', questions: [first, second] }]);

        expect(problems).toEqual([
            "x-questions/a.ts #1: the id 'AAAAAAAAAAAA' is also the id of x-questions/a.ts #2",
            "x-questions/a.ts #2: the id 'AAAAAAAAAAAA' is also the id of x-questions/a.ts #1",
        ]);
    });

    it('reports an id that is the text hash of a different question', () => {
        const pinned = { ...other, id: HASH_OF_WHICH };

        const problems = idProblems([{ file: 'x-questions/a.ts', questions: [which, pinned] }]);

        expect(problems).toEqual([
            "x-questions/a.ts #2: the id 'OeEdsz2vfPkU' is the text hash of x-questions/a.ts #1",
        ]);
    });

    it('accepts an id that is the text hash of its own question', () => {
        const stamped = { ...which, id: HASH_OF_WHICH };

        const problems = idProblems([{ file: 'x-questions/a.ts', questions: [stamped, other] }]);

        expect(problems).toEqual([]);
    });

    it.each(['', '  ', 'one', 'Ejt4I3JOPmo', 'Ejt4I3JOPmor-', 'Ejt4I3JOPmor-kept', ' Ejt4I3JOPmor'])('reports the id %j, which has not the shape of a key', id => {
        const problems = idProblems([{ file: 'x-questions/a.ts', questions: [{ ...which, id }] }]);

        expect(problems).toEqual([
            `x-questions/a.ts #1: the id '${id}' has not the shape of a key, such as Ejt4I3JOPmor or Ejt4I3JOPmor-2`,
        ]);
    });
});

describe('intentProblems', () => {
    it('reports nothing for a question with no intent', () => {
        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [which] }], claims);

        expect(problems).toEqual([]);
    });

    it('reports nothing for a complete intent whose claim is in the ledger', () => {
        const question = { ...which, intent };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual([]);
    });

    it('reports an objective and an audience of spaces only', () => {
        const question = { ...which, intent: { ...intent, learningObjective: ' ', intendedAudience: '' } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual([
            'x-questions/a.ts #1: the intent has no learningObjective',
            'x-questions/a.ts #1: the intent has no intendedAudience',
        ]);
    });

    it('reports an assessment type that is not one of the six', () => {
        const question = { ...which, intent: { ...intent, assessmentType: 'essay' } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual([
            "x-questions/a.ts #1: the assessmentType 'essay' is not one of practical-application, diagnosis, " +
            'conceptual-understanding, prediction, evidence-interpretation, research-calibration',
        ]);
    });

    it('reports an empty entry in the list of essential context', () => {
        const question = { ...which, intent: { ...intent, essentialContext: ['the test passes alone', ''] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual(['x-questions/a.ts #1: the intent has an empty entry in a list']);
    });

    it('reports an empty entry in the list of required knowledge', () => {
        const question = { ...which, intent: { ...intent, requiredKnowledge: [' '] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual(['x-questions/a.ts #1: the intent has an empty entry in a list']);
    });

    it('reports a claim that the ledger of the area does not hold', () => {
        const question = { ...which, intent: { ...intent, evidenceClaimIds: ['area-1', 'area-9', 'other-1'] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [other, question] }], claims);

        expect(problems).toEqual([
            "QQ029 x-questions/a.ts #2: the claim 'area-9' is not in the ledger of the area",
            "QQ029 x-questions/a.ts #2: the claim 'other-1' is not in the ledger of the area",
        ]);
    });

    it('reports a folklore claim, when it is the evidence of the key', () => {
        const question = { ...which, intent: { ...intent, evidenceClaimIds: ['area-3', 'area-2'] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual(["QQ029 x-questions/a.ts #1: the claim 'area-2' has the grade 'folklore', and the evidence of the key is strong or moderate"]);
    });

    it('reports a research-calibration question that names no claim', () => {
        const question = { ...which, intent: { ...intent, assessmentType: 'research-calibration', evidenceClaimIds: [] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual(["QQ029 x-questions/a.ts #1: the assessmentType is 'research-calibration', and the intent names no claim"]);
    });

    it('reports nothing for an evidence-interpretation question that names no claim', () => {
        const question = { ...which, intent: { ...intent, assessmentType: 'evidence-interpretation', evidenceClaimIds: [] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual([]);
    });

    it('reports nothing for a question of another type that names no claim', () => {
        const question = { ...which, intent: { ...intent, evidenceClaimIds: [] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual([]);
    });
});

describe('intentProblems of the technical depth, rule QQ037', () => {
    const recall = { ...which, intent: { ...intent, needsSoftwareKnowledge: true, reasoning: 'recall' } };

    it.each([
        ['devops-questions/platform.ts', 'senior tier is Advanced'],
        ['system-design-questions/staff.ts', 'senior tier is Advanced'],
        ['devops-questions/staff.ts', 'staff tier is Expert'],
        ['vibe-coding-questions/senior.ts', 'senior tier is Advanced'],
    ])('fails a recall question in %s', (file, level) => {
        const problems = intentProblems([{ file, questions: [other, recall] }], claims);

        expect(problems).toEqual([`QQ037 ${file} #2: the question asks only for recall, and the ${level}`]);
    });

    it.each(['devops-questions/rookie.ts', 'devops-questions/sre.ts', 'vibe-coding-questions/junior.ts', 'vibe-coding-questions/mid.ts'])('passes a recall question in %s', file => {
        const problems = intentProblems([{ file, questions: [recall] }], claims);

        expect(problems).toEqual([]);
    });

    it('fails a recall question in the staff tier that has an exception', () => {
        const question = { ...recall, intent: { ...recall.intent, depthException: 'The objective is introductory.' } };

        const problems = intentProblems([{ file: 'vibe-coding-questions/staff.ts', questions: [question] }], claims);

        expect(problems).toEqual(['QQ037 vibe-coding-questions/staff.ts #1: the question asks only for recall, and the staff tier is Expert']);
    });

    it('fails a recall question in a file with no known tier', () => {
        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [recall] }], claims);

        expect(problems).toEqual(['QQ037 x-questions/a.ts #1: the question asks only for recall, and TIER_FILES of domain/src/question-intent.ts gives its file no tier']);
    });

    it.each([
        ['an unknown reasoning', { reasoning: 'guess' }, "the reasoning 'guess' is not one of recall, apply, analyze, evaluate"],
        ['software knowledge that nothing names', { needsSoftwareKnowledge: true, requiredKnowledge: [] }, 'the question needs software knowledge, and requiredKnowledge does not name it'],
        ['an exception with no reason', { needsSoftwareKnowledge: false, depthException: ' ' }, 'the depthException gives no reason'],
        ['an exception that it does not need', { needsSoftwareKnowledge: true, reasoning: 'apply', depthException: 'It is new.' }, 'the intent has a depthException, and the question needs none'],
    ])('reports %s', (_name, fields, problem) => {
        const question = { ...which, intent: { ...intent, ...fields } };

        const problems = intentProblems([{ file: 'vibe-coding-questions/senior.ts', questions: [question] }], claims);

        expect(problems).toEqual([`vibe-coding-questions/senior.ts #1: ${problem}`]);
    });

    it.each([
        ['needs no software knowledge', { needsSoftwareKnowledge: false, reasoning: 'apply' }],
        ['asks only for recall', { needsSoftwareKnowledge: true, reasoning: 'recall' }],
    ])('passes an exception of a junior question that %s', (_name, fields) => {
        const question = { ...which, intent: { ...intent, ...fields, depthException: 'The objective is introductory.' } };

        const problems = intentProblems([{ file: 'vibe-coding-questions/junior.ts', questions: [question] }], claims);

        expect(problems).toEqual([]);
    });
});

describe('changedWithoutDepth, rule QQ037', () => {
    const stated = { ...which, intent: { ...intent, needsSoftwareKnowledge: false, reasoning: 'apply' } };

    it('passes an old question that states nothing and did not change', () => {
        const problems = changedWithoutDepth({ file: 'x-questions/a.ts', questions: [which] }, [which]);

        expect(problems).toEqual([]);
    });

    it('fails a new question with no intent, and names the two fields', () => {
        const problems = changedWithoutDepth({ file: 'x-questions/a.ts', questions: [which, other] }, [which]);

        expect(problems).toEqual(['QQ037 x-questions/a.ts #2: the intent does not state needsSoftwareKnowledge and reasoning']);
    });

    it('names only the field that a changed question does not state', () => {
        const changed = { ...which, c: 'changed', intent: { ...intent, needsSoftwareKnowledge: false } };

        const problems = changedWithoutDepth({ file: 'x-questions/a.ts', questions: [changed] }, [which]);

        expect(problems).toEqual(['QQ037 x-questions/a.ts #1: the intent does not state reasoning']);
    });

    it('passes a changed question that states both', () => {
        const problems = changedWithoutDepth({ file: 'x-questions/a.ts', questions: [{ ...stated, c: 'changed' }] }, [which]);

        expect(problems).toEqual([]);
    });

    it('fails a question that lost both fields while its words stayed', () => {
        const problems = changedWithoutDepth({ file: 'x-questions/a.ts', questions: [{ ...which, intent }] }, [stated]);

        expect(problems).toEqual(['QQ037 x-questions/a.ts #1: the intent does not state needsSoftwareKnowledge and reasoning']);
    });
});

describe('changedWithoutObjective, rule QQ027', () => {
    it('passes a question whose words are in the base version', () => {
        const problems = changedWithoutObjective({ file: 'x-questions/a.ts', questions: [which, other] }, [other, which]);

        expect(problems).toEqual([]);
    });

    it('fails an appended question with no intent', () => {
        const problems = changedWithoutObjective({ file: 'x-questions/a.ts', questions: [which, other] }, [which]);

        expect(problems).toEqual(['QQ027 x-questions/a.ts #2: a new or changed question has no learning objective']);
    });

    it('fails a question whose setup alone changed', () => {
        const before = { ...which, setup: 'The test passes alone.' };
        const after = { ...which, setup: 'The test passes when it runs alone.' };

        const problems = changedWithoutObjective({ file: 'x-questions/a.ts', questions: [after] }, [before]);

        expect(problems).toEqual(['QQ027 x-questions/a.ts #1: a new or changed question has no learning objective']);
    });

    it.each(['question', 'a', 'b', 'c', 'e'])('fails a question whose %s alone changed', field => {
        const changed = { ...which, [field]: 'changed' };

        const problems = changedWithoutObjective({ file: 'x-questions/a.ts', questions: [changed] }, [which]);

        expect(problems).toEqual(['QQ027 x-questions/a.ts #1: a new or changed question has no learning objective']);
    });

    it('fails a changed question whose objective is spaces only', () => {
        const changed = { ...which, c: 'changed', intent: { ...intent, learningObjective: '  ' } };

        const problems = changedWithoutObjective({ file: 'x-questions/a.ts', questions: [changed] }, [which]);

        expect(problems).toEqual(['QQ027 x-questions/a.ts #1: a new or changed question has no learning objective']);
    });

    it('passes a changed question that states an objective', () => {
        const changed = { ...which, c: 'changed', intent };

        const problems = changedWithoutObjective({ file: 'x-questions/a.ts', questions: [changed] }, [which]);

        expect(problems).toEqual([]);
    });

    it('fails a question that lost its intent while its words stayed', () => {
        const before = { ...which, intent };

        const problems = changedWithoutObjective({ file: 'x-questions/a.ts', questions: [which] }, [before]);

        expect(problems).toEqual(['QQ027 x-questions/a.ts #1: the learning objective of the question was deleted']);
    });

    it('fails each question of a file that the base does not have', () => {
        const problems = changedWithoutObjective({ file: 'x-questions/new.ts', questions: [which] }, []);

        expect(problems).toEqual(['QQ027 x-questions/new.ts #1: a new or changed question has no learning objective']);
    });
});

describe('intentProblems of the distractors', () => {
    it('reports nothing for a documented belief and two invented ones', () => {
        const question = { ...which, intent: { ...intent, distractors: [folkloreA, inventedB, inventedE] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual([]);
    });

    it.each([
        ['the correct answer', { ...inventedB, optionId: 'c' }, "the rationale of the answer 'c' is not for one of a, b, e"],
        ['an empty misconception', { ...inventedB, misconception: ' ' }, "the rationale of the answer 'b' has no misconception"],
        ['an empty whyPlausible', { ...inventedB, whyPlausible: '' }, "the rationale of the answer 'b' has no whyPlausible"],
        ['an empty whyIncorrect', { ...inventedB, whyIncorrect: '' }, "the rationale of the answer 'b' has no whyIncorrect"],
        ['no source', { ...inventedB, isInvented: false }, "the rationale of the answer 'b' names no claim and is not marked isInvented"],
        ['neither source field', { ...inventedB, isInvented: undefined }, "the rationale of the answer 'b' names no claim and is not marked isInvented"],
        ['two sources', { ...folkloreA, isInvented: true }, "the rationale of the answer 'a' is marked isInvented and names the claim 'area-2'"],
    ])('reports a rationale with %s', (_name, distractor, problem) => {
        const question = { ...which, intent: { ...intent, distractors: [distractor] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual([`x-questions/a.ts #1: ${problem}`]);
    });

    it.each(['area-9', ''])('reports a rationale with the unknown claim %j', evidenceClaimId => {
        const question = { ...which, intent: { ...intent, distractors: [{ ...folkloreA, evidenceClaimId }] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual([
            `QQ029 x-questions/a.ts #1: the rationale of the answer 'a' names the claim '${evidenceClaimId}', which is not in the ledger of the area`,
        ]);
    });

    it('reports a second rationale for one answer', () => {
        const question = { ...which, intent: { ...intent, distractors: [inventedB, { ...inventedB }] } };

        const problems = intentProblems([{ file: 'x-questions/a.ts', questions: [question] }], claims);

        expect(problems).toEqual(["x-questions/a.ts #1: the rationale of the answer 'b' is there two times"]);
    });
});

describe('changedWithoutRationale, rule QQ028', () => {
    it('passes an old question that has no rationale and did not change', () => {
        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [which] }, [which]);

        expect(problems).toEqual([]);
    });

    it('fails a new question with no intent, and names the three wrong answers', () => {
        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [which, other] }, [which]);

        expect(problems).toEqual([
            'QQ028 x-questions/a.ts #2: no rationale for the wrong answer a, b, e. Write it, or replace an answer that has none',
        ]);
    });

    it('fails a changed question whose intent has no distractors field', () => {
        const changed = { ...which, c: 'changed', intent };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [changed] }, [which]);

        expect(problems).toEqual([
            'QQ028 x-questions/a.ts #1: no rationale for the wrong answer a, b, e. Write it, or replace an answer that has none',
        ]);
    });

    it('names only the wrong answer that has no rationale', () => {
        const changed = { ...which, c: 'changed', intent: { ...intent, distractors: [folkloreA, inventedE] } };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [changed] }, [which]);

        expect(problems).toEqual([
            'QQ028 x-questions/a.ts #1: no rationale for the wrong answer b. Write it, or replace an answer that has none',
        ]);
    });

    it('passes a changed question with a rationale for each wrong answer', () => {
        const changed = { ...which, c: 'changed', intent: { ...intent, distractors: [folkloreA, inventedB, inventedE] } };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [changed] }, [which]);

        expect(problems).toEqual([]);
    });

    it('fails a question that lost one rationale while its words stayed', () => {
        const before = { ...which, intent: { ...intent, distractors: [folkloreA, inventedB] } };
        const after = { ...which, intent: { ...intent, distractors: [folkloreA] } };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [after] }, [before]);

        expect(problems).toEqual([
            'QQ028 x-questions/a.ts #1: no rationale for the wrong answer b. Write it, or replace an answer that has none',
        ]);
    });

    it('fails a wrong answer that changed while its rationale kept the same words', () => {
        const before = { ...which, intent: withRationales };
        const after = { ...before, a: 'changed' };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [other, after] }, [other, before]);

        expect(problems).toEqual([
            'QQ028 x-questions/a.ts #2: the wrong answer a changed and its rationale did not. ' +
            'Write the rationale again, or pin the old key in an id if the edit is cosmetic',
        ]);
    });

    it('fails a wrong answer that changed while its rationale got only a space', () => {
        const spacedB = { ...inventedB, misconception: ` ${inventedB.misconception} ` };
        const before = { ...which, intent: withRationales };
        const after = { ...before, b: 'changed', intent: { ...intent, distractors: [folkloreA, spacedB, rationaleE] } };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [after] }, [before]);

        expect(problems).toHaveLength(1);
    });

    it('fails two wrong answers that changed places while their rationales stayed', () => {
        const before = { ...which, intent: withRationales };
        const after = { ...before, a: 'b', b: 'a' };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [after] }, [before]);

        expect(problems).toEqual([
            'QQ028 x-questions/a.ts #1: the wrong answer a, b changed and its rationale did not. ' +
            'Write the rationale again, or pin the old key in an id if the edit is cosmetic',
        ]);
    });

    it('fails two wrong answers that changed places, also with the old key in the id', () => {
        const before = { ...which, intent: withRationales };
        const after = { ...before, id: HASH_OF_WHICH, a: 'b', b: 'a' };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [after] }, [before]);

        expect(problems).toEqual([
            'QQ028 x-questions/a.ts #1: the wrong answer a, b changed and its rationale did not. ' +
            'Write the rationale again, or pin the old key in an id if the edit is cosmetic',
        ]);
    });

    it('passes two wrong answers that changed places with their rationales', () => {
        const before = { ...which, intent: withRationales };
        const swapped = [{ ...inventedB, optionId: 'a' }, { ...folkloreA, optionId: 'b' }, rationaleE];
        const after = { ...which, a: 'b', b: 'a', intent: { ...intent, distractors: swapped } };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [after] }, [before]);

        expect(problems).toEqual([]);
    });

    it('passes a wrong answer that changed with a new rationale', () => {
        const before = { ...which, intent: withRationales };
        const rewritten = { ...folkloreA, misconception: 'The order of the tests decides the result' };
        const after = { ...which, a: 'changed', intent: { ...intent, distractors: [rewritten, inventedB, rationaleE] } };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [after] }, [before]);

        expect(problems).toEqual([]);
    });

    it('passes a typing correction that pins the old key in the id', () => {
        const before = { ...which, intent: withRationales };
        const after = { ...before, id: HASH_OF_WHICH, a: 'corrected' };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [after] }, [before]);

        expect(problems).toEqual([]);
    });

    it('fails a changed wrong answer whose id is not the key of the old question', () => {
        const before = { ...which, intent: withRationales };
        const after = { ...before, id: 'OeEdsz2vfPkU-2', a: 'changed' };

        const problems = changedWithoutRationale({ file: 'x-questions/a.ts', questions: [after] }, [before]);

        expect(problems).toEqual([
            'QQ028 x-questions/a.ts #1: the wrong answer a changed and its rationale did not. ' +
            'Write the rationale again, or pin the old key in an id if the edit is cosmetic',
        ]);
    });
});
