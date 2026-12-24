// Ranks questions by how much each one needs a fix. QUIZ-1249.
//
// The level comes first, and a player report, the first role test, the displays and the number of
// defects order the questions of one level. The categories are those of
// docs/question-quality/precedence.md.
export const LEVELS = ['factual', 'critical', 'defect', 'cosmetic'];

// The key itself is wrong. Each other critical kind of verdict-reviews.mjs is `critical`.
const FACTUAL = new Set(['key-is-wrong', 'evidence-contradicts-key']);
const COSMETIC = new Set(['brevity', 'consistent-style']);

/**
The level of an issue of a rule, or undefined for a Review, which asks a reader and breaks no rule.
*/
function levelOfIssue({ severity, category }) {
    if (severity === 'Review') {return;}
    if (severity === 'Error' && category === 'one-defensible-answer') {return 'critical';}
    return COSMETIC.has(category) ? 'cosmetic' : 'defect';
}

function defectsOf({ issues, review, reports }) {
    const ofRules = issues.map(one => ({ level: levelOfIssue(one), text: `${one.rule} ${one.message}` })).filter(one => one.level);
    const critical = (review.critical ?? []).map(kind => ({ level: FACTUAL.has(kind) ? 'factual' : 'critical', text: `the review confirmed ${kind}` }));
    const isOpen = review.isUnconfirmed || ['revision', 'replacement', 'person'].includes(review.status);
    return [
        ...critical,
        ...ofRules,
        ...(isOpen && critical.length === 0 ? [{ level: 'defect', text: `the review: ${review.why}` }] : []),
        ...(reports > 0 ? [{ level: 'defect', text: `${reports} player report(s)` }] : []),
    ];
}

const worst = defects => LEVELS.find(level => defects.some(one => one.level === level)) ?? 'keep';
// `keep` is not in LEVELS, and it comes last.
const orderOf = level => level === 'keep' ? LEVELS.length : LEVELS.indexOf(level);

/**
One question with its level and its reasons. `issues` holds the open issues of the rules with their
category, and `review` holds the row of review-questions.mjs.
*/
export function judged({ place, file, issues, review, isFirst, reports = 0, displays = 0 }) {
    const defects = defectsOf({ issues, review, reports });
    return { place, file, level: worst(defects), isFirst, reports, displays, reasons: defects.map(one => one.text) };
}

function firstDifference(...differences) {
    return differences.find(one => one !== 0) ?? 0;
}

/**
The questions that need a fix, with the worst first. A question to keep is not in the list.
*/
export function ranked(questions) {
    return questions.filter(one => one.level !== 'keep').toSorted((one, two) => firstDifference(
        orderOf(one.level) - orderOf(two.level),
        two.reports - one.reports,
        Number(two.isFirst) - Number(one.isFirst),
        two.displays - one.displays,
        two.reasons.length - one.reasons.length,
    ));
}

/**
Each bank file with its ranked questions, and the file that needs the work most first.
*/
export function rankedFiles(questions) {
    const files = [...Map.groupBy(questions, one => one.file)].map(([file, own]) => {
        const count = level => own.filter(one => one.level === level).length;
        const sum = name => own.reduce((total, one) => total + one[name], 0);
        const levels = Object.fromEntries([...LEVELS, 'keep'].map(level => [level, count(level)]));
        return { file, questions: own.length, isFirst: own[0].isFirst, ...levels, reports: sum('reports'), displays: sum('displays'), ranked: ranked(own) };
    });
    return files.toSorted((one, two) => firstDifference(
        two.factual - one.factual,
        two.critical - one.critical,
        two.reports - one.reports,
        Number(two.isFirst) - Number(one.isFirst),
        two.defect - one.defect,
        two.displays - one.displays,
        two.cosmetic - one.cosmetic,
    ));
}
