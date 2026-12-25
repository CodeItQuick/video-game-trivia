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
import { RUBRIC, verdictFolder } from '../../../.claude/skills/reviewing-question-clarity/scripts/verdict-reviews.mjs';
import { explanationKeyOf } from '../checks/explanation-check.ts';
import { wordsOf } from '../read-bank.mjs';

export const STATUSES = ['approved', 'revision', 'replacement', 'person', 'pending'];
const OF_VERDICT = { reword: 'revision', replace: 'replacement', escalate: 'person' };

// The critical defects that a review of the evidence or of the explanation finds. Such a defect is about
// the text that the review read, so it goes away with that text.
const OF_SCOPE = new Set(['evidence-contradicts-key', 'research-misstated']);
const OF_EXPLANATION = new Set(['explanation-contradicts-key', 'premise-not-disclosed']);
// The fields that the comparison of the objectives reads and that ADR 0006 calls material.
const OBJECTIVE = ['learningObjective', 'assessmentType'];

const readJson = file => JSON.parse(readFileSync(file, 'utf8'));
const readIf = file => existsSync(file) ? readJson(file) : undefined;

/**
The verdicts of a folder, with the points of each dimension. The skill reads only the reviews of the present
brief, so a review of an older brief counts with the verdicts that the skill stored at that time, and those
hold no points.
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
Says if an older brief started a folder. The queue puts the version in the name of the folder, and a
review of an older version does not pass the present schema.
*/
function isOlder(folder) {
    const version = /-(brief-\d+)-[\da-f]{8}$/.exec(path.basename(folder))?.[1];
    return version !== undefined && `reviewer-${version}` !== PROMPT_VERSION;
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
    const explained = readIf(path.join(folder, 'explanation-results.json'))?.results ?? [];
    const record = readIf(path.join(folder, 'verdicts.json'));
    // A stored verdict of an older rubric does not approve a review of the present brief. QUIZ-1325.
    const isStale = results?.promptVersion === PROMPT_VERSION && record?.rubricVersion !== RUBRIC.version;
    const stored = isStale ? [] : record?.verdicts ?? [];
    return blind.questions.map(question => {
        const isSame = one => one.position === question.position;
        const { slots, intent } = key.questions.find(one => isSame(one));
        const answers = Object.fromEntries(question.answers.map(({ label, text }) => [slots[label], text]));
        const isScoped = scopeResults?.promptVersion === SCOPE_PROMPT_VERSION && scopeResults.results.some(one => isSame(one));
        return {
            folder,
            bank: blind.bank,
            file: blind.file,
            position: question.position,
            questionKey: question.questionKey,
            words: wordsOf({ setup: question.setup, question: question.question, ...answers }),
            intent,
            explanationKey: explained.findLast(one => one.questionKey === question.questionKey)?.explanationKey,
            isStored: stored.some(one => isSame(one)),
            isFinished: results?.results.some(one => isSame(one)) ?? false,
            isOlder: isOlder(folder),
            promptVersion: results?.promptVersion,
            rubricVersion: results?.promptVersion === PROMPT_VERSION ? RUBRIC.version : record?.rubricVersion,
            date: results?.date ?? '',
            verdict: verdicts.find(one => isSame(one)),
            scoped: isScoped ? scope?.questions.find(one => isSame(one)) : undefined,
            hasFailedScope: isScoped && scopeResults.results.find(one => isSame(one)).passes === false,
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
A claim that left its ledger, or lost its sources, supports nothing.
*/
function missingScope(review, raw, { claims, problems }) {
    if (problems.length > 0) {return problems.join('. ');}
    if ((claims.length === 0 && !review.scoped) || isScopePresent(review, raw, claims)) {return;}
    return review.scoped ? 'the claims changed after the evidence scope review' : 'the evidence scope review did not run';
}

/**
The next review that a kept question still needs, or undefined: of its objective or its present explanation.
*/
function missingReview(review, raw, explanations) {
    if (raw.intent?.learningObjective && review.verdict.notReviewed.includes('objective')) {return 'the comparison of the objectives did not run';}
    if (OBJECTIVE.some(name => review.intent?.[name] !== raw.intent?.[name])) {return 'the objective or the type changed after the review';}
    if (raw.explanation?.trim() && !explanations.has(explanationKeyOf(raw))) {return 'no review read the present explanation';}
    // The next version of the brief cannot give this verdict again, so an approval needs the stored one.
    if (!review.isStored) {return `its verdict is not stored. Run verdict-reviews.mjs on ${review.folder}`;}
}

/**
Says if the evidence scope review can change the verdict. The verdict of an older brief stays as it was stored, so
it does not know a later evidence review. A present verdict always reads that review.
*/
function isBehindScope({ verdict, scoped, hasFailedScope }) {
    return verdict.verdict === 'keep' ? hasFailedScope : scoped !== undefined && verdict.notReviewed.includes('evidence');
}

/**
The status of a question with the verdict keep. An approval of an older version names that version.
*/
function keptStatus(review, raw, explanations) {
    const missing = missingReview(review, raw, explanations);
    if (missing) {return { status: 'pending', why: missing };}
    const explanation = raw.explanation?.trim() ? explanations.get(explanationKeyOf(raw)) : 'approved';
    if (explanation !== 'approved') {return { status: 'revision', why: `the explanation review gave '${explanation}'` };}
    const { verdict, promptVersion, rubricVersion = 'an unknown rubric' } = review;
    const older = promptVersion === PROMPT_VERSION ? '' : ` ${promptVersion} and ${rubricVersion} approved it, and they are not the present versions.`;
    return { status: 'approved', why: `${verdict.why}${older}` };
}

function finished(review, raw, evidence, explanations) {
    const { verdict } = review;
    if (!verdict) {return { status: 'pending', why: review.promptVersion === PROMPT_VERSION ? 'its reviews give no verdict. Run verdict-reviews.mjs' : `no verdict of ${review.promptVersion} is stored. Review it again with --again` };}
    if (verdict.missing) {return { status: 'pending', why: `it needs ${verdict.missing}`, isUnconfirmed: true };}
    // The score takes all points of the evidence when that review is absent, so a low score alone proves
    // no defect of the question. A critical defect does.
    const scopeProblem = missingScope(review, raw, evidence);
    const isExplanationSame = review.explanationKey === explanationKeyOf(raw);
    const critical = verdict.critical ?? [];
    const isGone = ({ kind }) => (scopeProblem !== undefined && OF_SCOPE.has(kind)) || (!isExplanationSame && OF_EXPLANATION.has(kind));
    if (critical.every(one => isGone(one))) {
        if (scopeProblem) {return { status: 'pending', why: scopeProblem };}
        if (critical.length > 0) {return { status: 'pending', why: 'the explanation changed after the review that found its defect' };}
    }
    if (critical.length === 0 && isBehindScope(review)) {return { status: 'pending', why: `the evidence scope review is newer than the stored verdict of ${review.promptVersion}. Review it again with --again` };}
    if (verdict.verdict !== 'keep') {return { status: OF_VERDICT[verdict.verdict], why: verdict.why, critical: critical.filter(one => !isGone(one)).map(one => one.kind) };}
    return keptStatus(review, raw, explanations);
}

/**
Joins questions to their reviews. `claimsOf` gives the ledger rows of an area, and `explanations` the
status of each explanation by its key. A question with no finished review of its present words is
pending, and `unfinished` gives the folder of a review that started, with the position there.
*/
export function statusesOf(questions, { reviews, claimsOf, explanations }) {
    const byWords = Map.groupBy(reviews, one => one.words);
    const places = new Set(reviews.filter(one => one.isFinished).map(one => `${one.bank}/${one.file}#${one.position}`));
    return questions.map(question => {
        const { bank, file, index, raw } = question;
        const place = `${bank}/${path.basename(file)}#${index}`;
        const evidence = evidenceOf(raw, place, claimsOf);
        const own = byWords.get(wordsOf(raw)) ?? [];
        const last = own.findLast(one => one.isFinished);
        const started = own.findLast(one => !one.isFinished && !one.isOlder);
        const common = { question, hasEvidence: evidence.claims.length > 0, unfinished: started && { folder: started.folder, position: started.position } };
        if (last) {
            return { ...common, ...finished(last, raw, evidence, explanations), isReviewed: true, promptVersion: last.promptVersion, rubricVersion: last.rubricVersion, folder: last.folder, questionKey: last.questionKey, dimensions: last.verdict?.dimensions };
        }
        const why = places.has(place) ? 'its words changed after the review' : 'no blind review of it is finished';
        return { ...common, status: 'pending', why, isReviewed: false };
    });
}
