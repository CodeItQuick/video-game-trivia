import { Question } from '../../src/question.js';
import { textKey } from '../../src/question-key.js';
import { ASSESSMENT_TYPES, DIFFICULTY_OF_TIER, REASONING_KINDS, tierOf } from '../../src/question-intent.js';
import type { DistractorIntent, QuestionIntent } from '../../src/question-intent.js';
import { wordsOf } from '../read-bank.mjs';
import type { RawQuestion } from '../../src/questioners/tiered-questioner.js';

export type BankFile = { file: string; questions: RawQuestion[] };

type Placed = { where: string; raw: RawQuestion; hash: string };

function hashOf(raw: RawQuestion): string {
    // The same six slots that TieredQuestioner.loadQuestions gives a Question.
    const question = new Question(raw.question, [raw.a, raw.b, raw.c, '', raw.e, '']);
    const hash = textKey(question);
    return hash;
}

/**
The key that a player record holds for this question: its id, or the hash of its text.
*/
export function keyOf(raw: RawQuestion): string {
    const key = raw.id || hashOf(raw);
    return key;
}

function placed(files: BankFile[]): Placed[] {
    const all = files.flatMap(({ file, questions }) =>
        questions.map((raw, index) => ({ where: `${file} #${index + 1}`, raw, hash: hashOf(raw) })));
    return all;
}

// A key of textKey, and the number that a material edit of the setup alone adds.
const ID_SHAPE = /^[A-Za-z0-9+/]{12}(-\d+)?$/;

/**
The three id rules of ADR 0006, for the files of one bank. An `id` has the shape
of a key, it is unique in its bank, and it is never the text hash of a different
question of that bank.
*/
export function idProblems(files: BankFile[]): string[] {
    const all = placed(files);
    const withId = all.filter(one => one.raw.id);
    const problems = all
        .filter(({ raw }) => raw.id !== undefined && !ID_SHAPE.test(raw.id))
        .map(({ where, raw }) => `${where}: the id '${raw.id}' has not the shape of a key, such as Ejt4I3JOPmor or Ejt4I3JOPmor-2`);
    for (const one of withId) {
        const sameId = withId.find(other => other !== one && other.raw.id === one.raw.id);
        if (sameId) {problems.push(`${one.where}: the id '${one.raw.id}' is also the id of ${sameId.where}`);}
        const sameHash = all.find(other => other !== one && other.hash === one.raw.id);
        if (sameHash) {problems.push(`${one.where}: the id '${one.raw.id}' is the text hash of ${sameHash.where}`);}
    }
    return problems;
}

const isBlank = (text: string | undefined): boolean => !text || text.trim() === '';

/**
The schema of an intent, past what the type checks. QUIZ-1207. `claims` holds
the claims of the ledger of the area, with the grade of each one.
*/
export function intentProblems(files: BankFile[], claims: ReadonlyMap<string, string>): string[] {
    const problems = placed(files).flatMap(one => [...problemsOfIntent(one), ...evidenceProblems(one, claims)]);
    const ofLevels = files.flatMap(file => recallProblems(file));
    return [...problems, ...ofLevels];
}

/**
Rule QQ037, part 1. A question that asks only for recall is not Advanced or Expert. QUIZ-1340.
No exception accepts it: the question belongs to a lower tier.
*/
function recallProblems(one: BankFile): string[] {
    const recalls = placed([one]).filter(({ raw }) => raw.intent?.reasoning === 'recall');
    const tier = tierOf(one.file);
    if (tier === 'junior' || tier === 'mid') {return [];}
    const reason = tier
        ? `the question asks only for recall, and the ${tier} tier is ${DIFFICULTY_OF_TIER[tier]}`
        : 'the question asks only for recall, and TIER_FILES of domain/src/question-intent.ts gives its file no tier';
    return recalls.map(({ where }) => `QQ037 ${where}: ${reason}`);
}

// Many folklore claims cite the source that refutes them, so a source does not make a claim evidence.
const EVIDENCE_GRADES = new Set(['strong', 'moderate']);

/**
Rule QQ029. Each claim that a question names is in the ledger, and the evidence of
the key has the grade strong or moderate. QUIZ-1225. A folklore claim can document a
wrong answer and not the key. This rule does not show that the question agrees with
the claim: `evidence-scope.mjs` of the clarity skill prepares that review.
*/
function evidenceProblems({ where, raw }: Placed, claims: ReadonlyMap<string, string>): string[] {
    if (!raw.intent) {return [];}
    const { assessmentType, evidenceClaimIds, distractors = [] } = raw.intent;
    const problems: string[] = [];
    // An evidence-interpretation question can show a log or a test of the setup, and then no study is behind it.
    if (assessmentType === 'research-calibration' && evidenceClaimIds.length === 0) {
        problems.push(`the assessmentType is 'research-calibration', and the intent names no claim`);
    }
    for (const claimId of evidenceClaimIds) {
        const grade = claims.get(claimId);
        if (grade === undefined) {
            problems.push(`the claim '${claimId}' is not in the ledger of the area`);
        } else if (!EVIDENCE_GRADES.has(grade)) {
            problems.push(`the claim '${claimId}' has the grade '${grade}', and the evidence of the key is strong or moderate`);
        }
    }
    for (const { optionId, evidenceClaimId } of distractors) {
        if (evidenceClaimId === undefined || claims.has(evidenceClaimId)) {continue;}
        problems.push(`the rationale of the answer '${optionId}' names the claim '${evidenceClaimId}', which is not in the ledger of the area`);
    }
    return problems.map(problem => `QQ029 ${where}: ${problem}`);
}

function problemsOfIntent({ where, raw }: Placed): string[] {
    const intent = raw.intent;
    if (!intent) {return [];}
    const lists = [...intent.requiredKnowledge, ...intent.essentialContext];
    const checks: [boolean, string][] = [
        [isBlank(intent.learningObjective), 'the intent has no learningObjective'],
        [!ASSESSMENT_TYPES.includes(intent.assessmentType), `the assessmentType '${intent.assessmentType}' is not one of ${ASSESSMENT_TYPES.join(', ')}`],
        [isBlank(intent.intendedAudience), 'the intent has no intendedAudience'],
        [lists.some(entry => isBlank(entry)), 'the intent has an empty entry in a list'],
        ...depthChecks(intent),
    ];
    const problems = checks.filter(([failed]) => failed).map(([, text]) => `${where}: ${text}`);
    const distractors = intent.distractors ?? [];
    const ofDistractors = distractors.flatMap(one => problemsOfDistractor(one, distractors));
    return [...problems, ...ofDistractors.map(text => `${where}: ${text}`)];
}

function depthChecks({ needsSoftwareKnowledge, reasoning, depthException, requiredKnowledge }: QuestionIntent): [boolean, string][] {
    const isShallow = needsSoftwareKnowledge === false || reasoning === 'recall';
    return [
        [reasoning !== undefined && !REASONING_KINDS.includes(reasoning), `the reasoning '${reasoning}' is not one of ${REASONING_KINDS.join(', ')}`],
        [needsSoftwareKnowledge === true && requiredKnowledge.length === 0, 'the question needs software knowledge, and requiredKnowledge does not name it'],
        [depthException !== undefined && isBlank(depthException), 'the depthException gives no reason'],
        [depthException !== undefined && !isShallow, 'the intent has a depthException, and the question needs none'],
    ];
}

const WRONG_ANSWERS = ['a', 'b', 'e'] as const;

function problemsOfDistractor(one: DistractorIntent, all: DistractorIntent[]): string[] {
    const name = `the rationale of the answer '${one.optionId}'`;
    const isWrongAnswer = WRONG_ANSWERS.some(slot => slot === one.optionId);
    const isRepeated = all.find(other => other.optionId === one.optionId) !== one;
    const claimId = one.evidenceClaimId;
    const checks: [boolean, string][] = [
        [!isWrongAnswer, `${name} is not for one of ${WRONG_ANSWERS.join(', ')}`],
        [isRepeated, `${name} is there two times`],
        [isBlank(one.misconception), `${name} has no misconception`],
        [isBlank(one.whyPlausible), `${name} has no whyPlausible`],
        [isBlank(one.whyIncorrect), `${name} has no whyIncorrect`],
        [claimId === undefined && one.isInvented !== true, `${name} names no claim and is not marked isInvented`],
        [claimId !== undefined && one.isInvented === true, `${name} is marked isInvented and names the claim '${claimId}'`],
    ];
    const problems = checks.filter(([failed]) => failed).map(([, text]) => text);
    return problems;
}

/**
Rule QQ027. A question whose words are not in the base version of its file is
new or changed, and it must state a learning objective. QUIZ-1207. A question
with the same words keeps the objective that it had in the base. QUIZ-1267.
*/
export function changedWithoutObjective(current: BankFile, base: RawQuestion[]): string[] {
    const baseWords = new Set(base.map(raw => wordsOf(raw)));
    const wordsWithObjective = new Set(base.filter(raw => !isBlank(raw.intent?.learningObjective)).map(raw => wordsOf(raw)));
    const withoutObjective = placed([current]).filter(({ raw }) => isBlank(raw.intent?.learningObjective));
    const problems: string[] = [];
    for (const { where, raw } of withoutObjective) {
        const words = wordsOf(raw);
        if (!baseWords.has(words)) {problems.push(`QQ027 ${where}: a new or changed question has no learning objective`);}
        if (wordsWithObjective.has(words)) {problems.push(`QQ027 ${where}: the learning objective of the question was deleted`);}
    }
    return problems;
}

const slotsWithRationale = (raw: RawQuestion): Set<string> => new Set(raw.intent?.distractors?.map(one => one.optionId));

// Each wrong answer that has a rationale, with the words of that rationale.
function rationalesOf(raw: RawQuestion): { slot: string; answer: string; rationale: string }[] {
    const entries = raw.intent?.distractors ?? [];
    return WRONG_ANSWERS.flatMap(slot => entries.filter(one => one.optionId === slot).map(one => ({
        slot, answer: raw[slot], rationale: JSON.stringify([one.misconception, one.whyPlausible, one.whyIncorrect].map(text => text.trim().replaceAll(/\s+/g, ' '))),
    })));
}

/**
The wrong answers whose rationale has the words that it had for a different answer.
An `id` that is the key of the old question declares a cosmetic edit (ADR 0006), so a
corrected answer keeps its rationale. An answer that moved to another slot is not a
correction, so the `id` does not permit it. QUIZ-1275.
*/
function slotsWithOldRationale(raw: RawQuestion, old: RawQuestion): string[] {
    const isCosmetic = raw.id === keyOf(old);
    const oldAnswers = new Set([old.a, old.b, old.c, old.e]);
    const oldRationales = rationalesOf(old);
    const stale = rationalesOf(raw).filter(({ answer, rationale }) => {
        const sameWords = oldRationales.filter(one => one.rationale === rationale);
        const isOfOldAnswer = sameWords.length > 0 && sameWords.every(one => one.answer !== answer);
        return isOfOldAnswer && (!isCosmetic || oldAnswers.has(answer));
    });
    return stale.map(one => one.slot);
}

/**
Rule QQ028. Each wrong answer of a new or changed question has a rationale, and that
rationale is not the one of an old answer. A question with the same words keeps each
rationale that it had in the base. QUIZ-1212. The old question is the one at the same
position, because an author appends or writes over a question and never inserts one.
`moved` holds the old questions of the other files, so they have no position here.
*/
export function changedWithoutRationale(current: BankFile, base: RawQuestion[], moved: RawQuestion[] = []): string[] {
    const slotsInBase = new Map([...base, ...moved].map(raw => [wordsOf(raw), slotsWithRationale(raw)]));
    const problems: string[] = [];
    for (const [index, { where, raw }] of placed([current]).entries()) {
        const needed = slotsInBase.get(wordsOf(raw)) ?? new Set<string>(WRONG_ANSWERS);
        const present = slotsWithRationale(raw);
        const missing = WRONG_ANSWERS.filter(slot => needed.has(slot) && !present.has(slot));
        if (missing.length > 0) {problems.push(`QQ028 ${where}: no rationale for the wrong answer ${missing.join(', ')}. Write it, or replace an answer that has none`);}
        const old = base[index];
        const stale = old && !slotsInBase.has(wordsOf(raw)) ? slotsWithOldRationale(raw, old) : [];
        if (stale.length > 0) {problems.push(`QQ028 ${where}: the wrong answer ${stale.join(', ')} changed and its rationale did not. Write the rationale again, or pin the old key in an id if the edit is cosmetic`);}
    }
    return problems;
}

const DEPTH_FIELDS = ['needsSoftwareKnowledge', 'reasoning'] as const;
const depthFieldsOf = (raw: RawQuestion): string[] => DEPTH_FIELDS.filter(name => raw.intent?.[name] !== undefined);

/**
Rule QQ037, part 2. A new or changed question says if it needs software knowledge, and which
reasoning it needs. A question with the same words keeps each of the two that it had in the base. QUIZ-1340.
*/
export function changedWithoutDepth(current: BankFile, base: RawQuestion[]): string[] {
    const fieldsInBase = new Map(base.map(raw => [wordsOf(raw), depthFieldsOf(raw)]));
    const problems: string[] = [];
    for (const { where, raw } of placed([current])) {
        const needed = fieldsInBase.get(wordsOf(raw)) ?? DEPTH_FIELDS;
        const present = depthFieldsOf(raw);
        const missing = needed.filter(name => !present.includes(name));
        if (missing.length > 0) {problems.push(`QQ037 ${where}: the intent does not state ${missing.join(' and ')}`);}
    }
    return problems;
}
