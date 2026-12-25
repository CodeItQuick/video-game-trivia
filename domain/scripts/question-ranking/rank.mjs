// Ranks questions by how much each one needs a fix. QUIZ-1249. QUIZ-1346 added the reading effort and the depth.
//
// The level comes first, and a player report, the first role test, the displays, the number of
// findings and the number of words order the questions of one level. The categories are those of
// docs/question-quality/precedence.md.
//
// `disguised` is a question that is hard to read and needs little technical knowledge. It comes after a factual or a
// critical defect, because a wrong key teaches a player something false, and a long text only takes time.
// `shallow` is a question with a low depth and no high effort. It breaks no rule alone, because the target
// for the depth is a share of the bank.
export const LEVELS = ['factual', 'critical', 'disguised', 'defect', 'shallow', 'cosmetic'];
// The groups with no known defect. `unproven` has no known depth or no approval, so nobody can say that it is good.
export const GROUPS = [...LEVELS, 'unproven', 'keep'];

// The key itself is wrong. Each other critical kind of verdict-reviews.mjs is `critical`.
const FACTUAL = new Set(['key-is-wrong', 'evidence-contradicts-key']);
const COSMETIC = new Set(['brevity', 'consistent-style']);

const BLOCKING = 'blocking';
const ADVISORY = 'advisory';

/**
The level of an issue of a rule, or undefined for a Review, which asks a reader and breaks no rule.
*/
function levelOfIssue({ severity, category }) {
    if (severity === 'Review') {return;}
    if (severity === 'Error' && category === 'one-defensible-answer') {return 'critical';}
    return COSMETIC.has(category) ? 'cosmetic' : 'defect';
}

/**
The finding of a high reading effort, of a low technical depth, or of the two together.
*/
function effortFindings({ effort, depth }) {
    const isLow = depth.level === 'low';
    if (!isLow && !effort.isHigh) {return [];}
    const text = [
        ...(effort.isHigh ? [`the reading effort is high: ${effort.reasons.join('. ')}`] : []),
        ...(isLow ? [`the technical depth is low: ${depth.reasons.join('. ')}`] : []),
    ].join('. And ');
    if (isLow && effort.isHigh) {return [{ level: 'disguised', severity: ADVISORY, text }];}
    return [{ level: isLow ? 'shallow' : 'cosmetic', severity: ADVISORY, text }];
}

/**
Each finding with its level and its severity. An Error of a rule and a confirmed critical defect block. A length, a reading
grade and the depth never block.
*/
function findingsOf({ issues, review, reports, effort, depth }) {
    const ofRules = issues
        .map(one => ({ level: levelOfIssue(one), severity: one.severity === 'Error' ? BLOCKING : ADVISORY, text: `${one.rule} ${one.message}` }))
        .filter(one => one.level);
    const critical = (review.critical ?? []).map(kind => ({ level: FACTUAL.has(kind) ? 'factual' : 'critical', severity: BLOCKING, text: `the review confirmed ${kind}` }));
    const isOpen = review.isUnconfirmed || ['revision', 'replacement', 'person'].includes(review.status);
    return [
        ...critical,
        ...ofRules,
        ...(isOpen && critical.length === 0 ? [{ level: 'defect', severity: ADVISORY, text: `the review: ${review.why}` }] : []),
        ...(reports > 0 ? [{ level: 'defect', severity: ADVISORY, text: `${reports} player report(s)` }] : []),
        ...effortFindings({ effort, depth }),
    ];
}

/**
The level of a question. A question to keep has no finding, a known depth that is not low, and an approval of its present words.
*/
function levelOf(findings, { review, depth }) {
    const worst = LEVELS.find(level => findings.some(one => one.level === level));
    if (worst) {return worst;}
    return depth.level === 'enough' && review.status === 'approved' ? 'keep' : 'unproven';
}

/**
One question with its level and its findings. `issues` holds the open issues of the rules with their category, `review`
holds the row of review-questions.mjs, and `record` holds the metrics of record.mjs.
*/
export function judged({ place, file, questionKey, lessons, issues, review, record, isFirst, reports = 0, displays = 0 }) {
    const findings = findingsOf({ issues, review, reports, ...record });
    return {
        place, file, questionKey, lessons, level: levelOf(findings, { review, ...record }), findings, isFirst, reports, displays, ...record,
        review: { status: review.status, why: review.why, promptVersion: review.promptVersion },
    };
}

function firstDifference(...differences) {
    return differences.find(one => one !== 0) ?? 0;
}

/**
The questions, with the one that needs a fix most first. Those with no known defect come last.
*/
export function ranked(questions) {
    return questions.toSorted((one, two) => firstDifference(
        GROUPS.indexOf(one.level) - GROUPS.indexOf(two.level),
        two.reports - one.reports,
        Number(two.isFirst) - Number(one.isFirst),
        two.displays - one.displays,
        two.findings.length - one.findings.length,
        two.measured.totalWords - one.measured.totalWords,
    ));
}

/**
Each bank file with the count of each level, and the file that needs the work most first.
*/
export function rankedFiles(questions) {
    const files = [...Map.groupBy(questions, one => one.file)].map(([file, own]) => {
        const count = level => own.filter(one => one.level === level).length;
        const sum = name => own.reduce((total, one) => total + one[name], 0);
        const levels = Object.fromEntries(GROUPS.map(level => [level, count(level)]));
        return { file, questions: own.length, isFirst: own[0].isFirst, ...levels, reports: sum('reports'), displays: sum('displays') };
    });
    return files.toSorted((one, two) => firstDifference(
        two.factual - one.factual,
        two.critical - one.critical,
        two.disguised - one.disguised,
        two.reports - one.reports,
        Number(two.isFirst) - Number(one.isFirst),
        two.defect - one.defect,
        two.displays - one.displays,
        two.shallow - one.shallow,
        two.cosmetic - one.cosmetic,
    ));
}

/**
The number of questions for each pair of reading effort and technical depth.
*/
export function effortByDepth(questions) {
    const count = (isHigh, level) => questions.filter(one => one.effort.isHigh === isHigh && one.depth.level === level).length;
    return Object.fromEntries([['high', true], ['not high', false]].map(([name, isHigh]) => [name, { low: count(isHigh, 'low'), enough: count(isHigh, 'enough'), unknown: count(isHigh, 'unknown') }]));
}
