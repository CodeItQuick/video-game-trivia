// Says if a review approved the present content of a question. QUIZ-1241.
//
// An approval has no store of its own. The review folders of docs/question-quality/reviews hold the
// words, the claims, the question key and the version of the brief of each review, so this module
// compares them with the present question. An edit then ends an approval, and nobody deletes a file.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { SCOPE_PROMPT_VERSION, evidenceOf, scopeQuestion } from '../../../.claude/skills/reviewing-question-clarity/scripts/evidence-scope.mjs';
import { PROMPT_VERSION } from '../../../.claude/skills/reviewing-question-clarity/scripts/review-schema.mjs';
import { verdictFolder } from '../../../.claude/skills/reviewing-question-clarity/scripts/verdict-reviews.mjs';
import { explanationKeyOf } from '../checks/explanation-check.ts';
import { wordsOf } from '../read-bank.mjs';

export const STATUSES = ['approved', 'revision', 'replacement', 'person', 'pending'];
const OF_VERDICT = { reword: 'revision', replace: 'replacement', escalate: 'person' };

const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
const readIf = file => existsSync(file) ? readJson(file) : undefined;

/**
The verdicts of a folder, with the points of each dimension. The skill reads only the reviews of the present brief, so a review of an
older brief counts with the verdicts that the skill stored at that time.
*/
async function verdictsOf(folder, results) {
    if (results.promptVersion !== PROMPT_VERSION) {
        const stored = readIf(path.join(folder, 'verdicts.json'));
        return stored?.promptVersion === results.promptVersion ? stored.verdicts : [];
    }
    const { problems, record, scores } = await verdictFolder(folder);
    const dimensionsOf = position => scores.scores.find(one => one.position === position).dimensions;
    return problems.length > 0 ? [] : record.verdicts.map(one => ({ ...one, dimensions: dimensionsOf(one.position) }));
}

/**
Each reviewed question of a folder, with the words that the reviewer read.
*/
async function reviewsOf(folder) {
    const blind = readJson(path.join(folder, 'blind.json'));
    const key = readJson(path.join(folder, 'key.json'));
    const results = readIf(path.join(folder, 'results.json'));
    const verdicts = results ? await verdictsOf(folder, results) : [];
    const scope = readIf(path.join(folder, 'scope/scope.json'));
    const scopeResults = readIf(path.join(folder, 'scope/scope-results.json'));
    return blind.questions.map(question => {
        const isSame = one => one.position === question.position;
        const { slots } = key.questions.find(one => isSame(one));
        const answers = Object.fromEntries(question.answers.map(({ label, text }) => [slots[label], text]));
        const isScoped = scopeResults?.promptVersion === SCOPE_PROMPT_VERSION && scopeResults.results.some(one => isSame(one));
        return {
            folder,
            bank: blind.bank,
            file: blind.file,
            position: question.position,
            questionKey: question.questionKey,
            words: wordsOf({ setup: question.setup, question: question.question, ...answers }),
            isFinished: results?.results.some(one => isSame(one)) ?? false,
            // A folder that is not finished has no version. The queue puts the version in its name.
            promptVersion: results?.promptVersion,
            date: results?.date ?? '',
            verdict: verdicts.find(one => isSame(one)),
            scoped: isScoped ? scope?.questions.find(one => isSame(one)) : undefined,
        };
    });
}

/**
Each review under a folder, with the oldest first.
*/
export async function readReviews(root) {
    if (!existsSync(root)) {return [];}
    const names = readdirSync(root, { recursive: true, encoding: 'utf8' });
    const folders = names.filter(name => path.basename(name) === 'blind.json').map(name => path.join(root, path.dirname(name)));
    const complete = folders.filter(folder => existsSync(path.join(folder, 'key.json')));
    const all = await Promise.all(complete.map(folder => reviewsOf(folder)));
    return all.flat().toSorted((one, two) => one.date.localeCompare(two.date));
}

const withoutPosition = question => ({ ...question, position: undefined });

function isScopePresent({ scoped }, raw, claims) {
    return scoped !== undefined && isDeepStrictEqual(withoutPosition(scoped), withoutPosition(scopeQuestion(0, raw, claims)));
}

/**
Why no evidence scope review counts for the present claims and their boundaries, or undefined.
*/
function missingScope(review, raw, claims) {
    if (claims.length === 0 || isScopePresent(review, raw, claims)) {return;}
    return review.scoped ? 'the claims changed after the evidence scope review' : 'the evidence scope review did not run';
}

/**
The next review that a kept question still needs, or undefined: of its objective or its present explanation.
*/
function missingReview(review, raw, explanations) {
    if (raw.intent?.learningObjective && review.verdict.notReviewed.includes('objective')) {return 'the comparison of the objectives did not run';}
    if (raw.explanation?.trim() && !explanations.has(explanationKeyOf(raw))) {return 'no review read the present explanation';}
}

function finished(review, raw, claims, explanations) {
    const { verdict } = review;
    if (!verdict) {return { status: 'pending', why: 'its reviews give no verdict. Run verdict-reviews.mjs' };}
    if (verdict.missing) {return { status: 'pending', why: `it needs ${verdict.missing}` };}
    // The score takes all points of the evidence when that review is absent, so a low score alone proves
    // no defect of the question. A critical defect does.
    const scopeProblem = missingScope(review, raw, claims);
    if (scopeProblem && (verdict.verdict === 'keep' || !verdict.critical?.length)) {return { status: 'pending', why: scopeProblem };}
    if (verdict.verdict !== 'keep') {return { status: OF_VERDICT[verdict.verdict], why: verdict.why };}
    const missing = missingReview(review, raw, explanations);
    if (missing) {return { status: 'pending', why: missing };}
    const explanation = raw.explanation?.trim() ? explanations.get(explanationKeyOf(raw)) : 'approved';
    return explanation === 'approved'
        ? { status: 'approved', why: verdict.why }
        : { status: 'revision', why: `the explanation review gave '${explanation}'` };
}

/**
Joins questions to their reviews. `claimsOf` gives the ledger rows of an area, and `explanations` the
status of each explanation by its key. A question with no finished review of its present words is
pending, and `unfinished` names the folder of a review that started.
*/
export function statusesOf(questions, { reviews, claimsOf, explanations }) {
    const byWords = Map.groupBy(reviews, one => one.words);
    const places = new Set(reviews.map(one => `${one.bank}/${one.file}#${one.position}`));
    return questions.map(question => {
        const { bank, file, index, raw } = question;
        const place = `${bank}/${path.basename(file)}#${index}`;
        const { claims } = evidenceOf(raw, place, claimsOf);
        const own = byWords.get(wordsOf(raw)) ?? [];
        const last = own.findLast(one => one.isFinished);
        const common = { question, hasEvidence: claims.length > 0, unfinished: own.findLast(one => !one.isFinished)?.folder };
        if (last) {
            return { ...common, ...finished(last, raw, claims, explanations), isReviewed: true, promptVersion: last.promptVersion, folder: last.folder, questionKey: last.questionKey, dimensions: last.verdict?.dimensions };
        }
        const why = places.has(place) ? 'its words changed after the review' : 'no blind review of it is finished';
        return { ...common, status: 'pending', why, isReviewed: false };
    });
}
