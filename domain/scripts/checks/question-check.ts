import { Question } from '../../src/question.js';
import { textKey } from '../../src/question-key.js';
import { ASSESSMENT_TYPES } from '../../src/question-intent.js';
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
The schema of an intent, past what the type checks. QUIZ-1207. `claimIds` holds
the claims of the ledger of the area.
*/
export function intentProblems(files: BankFile[], claimIds: ReadonlySet<string>): string[] {
    const problems = placed(files).flatMap(one => problemsOfIntent(one, claimIds));
    return problems;
}

function problemsOfIntent({ where, raw }: Placed, claimIds: ReadonlySet<string>): string[] {
    const intent = raw.intent;
    if (!intent) {return [];}
    const lists = [...intent.requiredKnowledge, ...intent.essentialContext];
    const unknownClaims = intent.evidenceClaimIds.filter(claimId => !claimIds.has(claimId));
    const checks: [boolean, string][] = [
        [isBlank(intent.learningObjective), 'the intent has no learningObjective'],
        [!ASSESSMENT_TYPES.includes(intent.assessmentType), `the assessmentType '${intent.assessmentType}' is not one of ${ASSESSMENT_TYPES.join(', ')}`],
        [isBlank(intent.intendedAudience), 'the intent has no intendedAudience'],
        [lists.some(entry => isBlank(entry)), 'the intent has an empty entry in a list'],
        ...unknownClaims.map((claimId): [boolean, string] => [true, `the claim '${claimId}' is not in the ledger of the area`]),
    ];
    const problems = checks.filter(([failed]) => failed).map(([, text]) => `${where}: ${text}`);
    return problems;
}

const wordsOf = (raw: RawQuestion): string => JSON.stringify([raw.setup ?? '', raw.question, raw.a, raw.b, raw.c, raw.e]);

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
